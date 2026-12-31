/* =========================================================
   CIVICAI — AUTHENTICATION (LOGIN, REGISTER, RECOVERY)
   ========================================================= */

(function () {
  "use strict";

  const USERS_KEY = "civicai_users";
  const CURRENT_USER_KEY = "civicai_current_user";
  const ADMIN_KEY = "civicai_active_admin";

  function getRegisteredUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function showFeedback(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.className = `form-feedback ${type}`;
  }

  /* LOGIN PAGE */
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    let selectedRole = "user";
    const tabUser = document.getElementById("roleTabUser");
    const tabAdmin = document.getElementById("roleTabAdmin");
    const demoHint = document.getElementById("demoHint");
    const fillDemoBtn = document.getElementById("fillDemoBtn");
    const feedback = document.getElementById("loginFeedback");

    function setRole(role) {
      selectedRole = role;
      const isUser = role === "user";
      if (tabUser && tabAdmin) {
        tabUser.classList.toggle("active", isUser);
        tabAdmin.classList.toggle("active", !isUser);
        tabUser.setAttribute("aria-selected", String(isUser));
        tabAdmin.setAttribute("aria-selected", String(!isUser));
      }
      if (demoHint) {
        demoHint.innerHTML = isUser
          ? "Demo: <strong>citizen@civicai.gov</strong> / <strong>Citizen@123</strong>"
          : "Demo: <strong>admin@civicai.gov</strong> / <strong>Admin@123</strong>";
      }
    }

    if (tabUser) tabUser.addEventListener("click", () => setRole("user"));
    if (tabAdmin) tabAdmin.addEventListener("click", () => setRole("admin"));
    if (fillDemoBtn) {
      fillDemoBtn.addEventListener("click", () => {
        document.getElementById("loginEmail").value =
          selectedRole === "admin" ? "admin@civicai.gov" : "citizen@civicai.gov";
        document.getElementById("loginPassword").value =
          selectedRole === "admin" ? "Admin@123" : "Citizen@123";
      });
    }

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;
      const remember = document.getElementById("rememberMe")?.checked;

      if (!email || !password) {
        showFeedback(feedback, "Please enter your email and password.", "error");
        return;
      }

      if (selectedRole === "admin") {
        if (email === "admin@civicai.gov" && password === "Admin@123") {
          localStorage.setItem(ADMIN_KEY, JSON.stringify({ email, role: "admin" }));
          showFeedback(feedback, "Admin login successful. Redirecting...", "success");
          setTimeout(() => {
            window.location.href = "admin/dashboard.html";
          }, 500);
        } else {
          showFeedback(feedback, "Invalid admin credentials. Use admin@civicai.gov / Admin@123.", "error");
        }
        return;
      }

      if (email === "citizen@civicai.gov" && password === "Citizen@123") {
        const demoUser = { id: "demo-1", fullName: "Rakesh Sharma", email };
        (remember ? localStorage : sessionStorage).setItem(CURRENT_USER_KEY, JSON.stringify(demoUser));
        showFeedback(feedback, "Login successful. Redirecting...", "success");
        setTimeout(() => {
          window.location.href = "user/dashboard.html";
        }, 500);
        return;
      }

      const found = getRegisteredUsers().find((u) => u.email?.toLowerCase() === email);
      if (!found) {
        showFeedback(feedback, "No account found with that email.", "error");
        return;
      }
      if (found.password !== password) {
        showFeedback(feedback, "Incorrect password. Please try again.", "error");
        return;
      }

      const currentUser = { id: found.id, fullName: found.fullName, email: found.email };
      (remember ? localStorage : sessionStorage).setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
      showFeedback(feedback, "Login successful. Redirecting...", "success");
      setTimeout(() => {
        window.location.href = "user/dashboard.html";
      }, 500);
    });
  }

  /* REGISTER PAGE */
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const feedback = document.getElementById("registerFeedback");
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim().toLowerCase();
      const password = document.getElementById("regPassword").value;
      const confirm = document.getElementById("regConfirm").value;

      if (!fullName || !email || !password) {
        showFeedback(feedback, "All fields are required.", "error");
        return;
      }
      if (password.length < 6) {
        showFeedback(feedback, "Password must be at least 6 characters.", "error");
        return;
      }
      if (password !== confirm) {
        showFeedback(feedback, "Passwords do not match.", "error");
        return;
      }

      const users = getRegisteredUsers();
      if (users.some((u) => u.email?.toLowerCase() === email)) {
        showFeedback(feedback, "An account with this email already exists.", "error");
        return;
      }

      users.push({ id: `user-${Date.now()}`, fullName, email, password });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      showFeedback(feedback, "Account created! Redirecting to login...", "success");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 700);
    });
  }

  /* FORGOT PASSWORD PAGE */
  const forgotForm = document.getElementById("forgotForm");
  if (forgotForm) {
    const feedback = document.getElementById("forgotFeedback");
    forgotForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("forgotEmail").value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFeedback(feedback, "Please enter a valid email address.", "error");
        return;
      }
      showFeedback(feedback, "If an account exists for that email, a reset link has been sent.", "success");
      forgotForm.reset();
    });
  }
})();
