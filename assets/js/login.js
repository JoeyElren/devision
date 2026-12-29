/* ==========================================================================
   Devision — GitHub-only login
   --------------------------------------------------------------------------
   纯静态站点（GitHub Pages）无法完成标准 OAuth 的 code→token 交换：
   /login/device/code 与 /login/oauth/access_token 均不返回 CORS 头，
   浏览器端会被跨域拦截。当前采用只读个人访问令牌（PAT）直连
   api.github.com（该域允许跨域）完成身份校验。

   令牌仅保存在当前浏览器会话（sessionStorage），不经过任何自建服务器。
   将来接入后端后，把 OAUTH_BACKEND 指向你的 OAuth 服务地址即可切换到
   标准 GitHub OAuth，前端页面无需改动。
   ========================================================================== */

(function () {
  "use strict";

  // 预留：标准 OAuth 后端地址，例如 "https://api.devision.example/auth/github"
  // 为 null 时使用令牌直连模式。
  const OAUTH_BACKEND = null;

  const SESSION_KEY = "devision_session";
  const GITHUB_API = "https://api.github.com/user";

  const t = function (key) {
    return (window.DEVISION && window.DEVISION.t) ? window.DEVISION.t(key) : key;
  };

  const form = document.getElementById("login-form");
  const tokenInput = document.getElementById("gh-token");
  const togglePw = document.getElementById("toggle-pw");
  const alertBox = document.getElementById("alert");
  const profileBox = document.getElementById("profile-box");
  const profileAvatar = document.getElementById("p-avatar");
  const profileName = document.getElementById("p-name");
  const profileLogin = document.getElementById("p-login");
  const logoutBtn = document.getElementById("logout-btn");
  const afterLogin = document.getElementById("after-login");
  const submitBtn = document.getElementById("submit-btn");
  const submitLabel = document.getElementById("submit-label");

  function showAlert(type, msg) {
    alertBox.className = "alert " + type;
    alertBox.textContent = msg;
  }

  function clearAlert() {
    alertBox.className = "alert";
    alertBox.textContent = "";
  }

  function renderProfile(session) {
    form.style.display = "none";
    if (afterLogin) afterLogin.style.display = "block";
    profileBox.style.display = "flex";
    profileAvatar.src = session.avatar_url;
    profileName.textContent = session.name || session.login;
    profileLogin.textContent = "@" + session.login;
  }

  function restoreSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return false;
      const session = JSON.parse(raw);
      if (session && session.login) {
        renderProfile(session);
        return true;
      }
    } catch (e) {
      sessionStorage.removeItem(SESSION_KEY);
    }
    return false;
  }

  async function validateWithToken(token) {
    const res = await fetch(GITHUB_API, {
      headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" },
    });
    if (res.status === 401) {
      throw new Error(t("login.errInvalid"));
    }
    if (!res.ok) {
      throw new Error(t("login.errService").replace("%s", res.status));
    }
    return res.json();
  }

  async function loginWithBackend(token) {
    // 预留接口：后端校验成功后返回与 GitHub 一致的用户信息。
    const res = await fetch(OAUTH_BACKEND, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: token }),
    });
    if (!res.ok) throw new Error(t("login.errGeneric"));
    return res.json();
  }

  function refreshLabels() {
    if (togglePw) {
      const hidden = tokenInput && tokenInput.type === "password";
      togglePw.textContent = t(hidden ? "login.show" : "login.hide");
    }
    if (submitLabel && submitBtn && !submitBtn.disabled) {
      submitLabel.textContent = t("login.submit");
    }
  }

  if (togglePw) {
    togglePw.addEventListener("click", () => {
      const hidden = tokenInput.type === "password";
      tokenInput.type = hidden ? "text" : "password";
      togglePw.textContent = t(hidden ? "login.hide" : "login.show");
    });
  }

  if (form) {
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      clearAlert();
      const token = (tokenInput.value || "").trim();
      if (!token) {
        showAlert("error", t("login.errEmpty"));
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = t("login.validating");

      try {
        const user = OAUTH_BACKEND
          ? await loginWithBackend(token)
          : await validateWithToken(token);

        const session = {
          login: user.login,
          name: user.name || user.login,
          avatar_url: user.avatar_url,
          token: token, // 仅存于 sessionStorage，会话关闭即清除
          logged_in_at: new Date().toISOString(),
        };
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
        renderProfile(session);
        showAlert("ok", t("login.welcome"));
      } catch (err) {
        showAlert("error", err.message || t("login.errGeneric"));
      } finally {
        submitBtn.disabled = false;
        refreshLabels();
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem(SESSION_KEY);
      location.reload();
    });
  }

  document.addEventListener("devision:langchange", refreshLabels);

  restoreSession();
  refreshLabels();
})();
