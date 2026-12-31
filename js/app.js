/* =========================================================
   CIVICAI — SHARED APP & DATA STORE
   ========================================================= */

(function () {
  "use strict";

  const COMPLAINTS_KEY = "civicai_complaints_v2";
  const USER_KEY = "civicai_current_user";
  const PROFILE_KEY = "civicai_profile_v2";

  const DEFAULT_COMPLAINTS = [
    {
      id: "C-8492",
      title: "Severe Pothole on Main St.",
      category: "Roads & Infrastructure",
      department: "Public Works",
      location: "Main Street, Sector 4, Vadodara",
      citizen: "Rakesh Sharma",
      priority: "High",
      status: "In Progress",
      date: "Oct 24, 2026",
      description: "Large pothole near the central intersection causing traffic delays and vehicle damage.",
    },
    {
      id: "C-8511",
      title: "Streetlight Outage Near Sector 9",
      category: "Street Lighting",
      department: "Electricity Department",
      location: "Sector 9 Park Road, Vadodara",
      citizen: "Ananya Verma",
      priority: "Medium",
      status: "Pending",
      date: "Oct 23, 2026",
      description: "Four consecutive streetlamps have been unlit for three nights.",
    },
    {
      id: "C-8102",
      title: "Missed Waste Collection Route",
      category: "Sanitation & Waste",
      department: "Sanitation",
      location: "Green Park Avenue, Block B",
      citizen: "Vikram Patel",
      priority: "Low",
      status: "Resolved",
      date: "Oct 21, 2026",
      description: "Morning municipal waste pickup did not arrive on the scheduled route.",
    },
    {
      id: "C-8540",
      title: "Water Pipeline Leakage on 4th Ave",
      category: "Water Supply",
      department: "Water Supply",
      location: "4th Avenue, Near Civic Center",
      citizen: "Priya Nair",
      priority: "High",
      status: "Pending",
      date: "Oct 24, 2026",
      description: "Clean water leaking continuously from a roadside main valve.",
    },
  ];

  window.CivicAIData = {
    getComplaints() {
      try {
        const raw = localStorage.getItem(COMPLAINTS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) return parsed;
        }
      } catch (_) {
        /* Fallback to defaults */
      }
      return DEFAULT_COMPLAINTS.map((c) => ({ ...c }));
    },
    saveComplaints(list) {
      try {
        localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(list));
      } catch (_) {
        /* Ignore storage quota errors */
      }
    },
    addComplaint(entry) {
      const list = this.getComplaints();
      list.unshift(entry);
      this.saveComplaints(list);
      return entry;
    },
    getCurrentUser() {
      try {
        const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
        if (raw) return JSON.parse(raw);
      } catch (_) {
        /* Ignore parse errors */
      }
      return null;
    },
    getProfile() {
      const user = this.getCurrentUser();
      const defaults = {
        fullName: user?.fullName || "Rakesh Sharma",
        email: user?.email || "citizen@civicai.gov",
        phone: "+91 98765 43210",
        city: "Vadodara, Gujarat",
        pin: "390001",
      };
      try {
        const raw = localStorage.getItem(PROFILE_KEY);
        if (raw) return { ...defaults, ...JSON.parse(raw) };
      } catch (_) {
        /* Ignore parse errors */
      }
      return defaults;
    },
    saveProfile(profile) {
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      } catch (_) {
        /* Ignore storage quota errors */
      }
    },
  };

  window.civicaiToast = function (message, type = "success") {
    const existing = document.getElementById("civicaiToast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "civicaiToast";
    toast.className = `toast ${type}`;
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    const icon = type === "error" ? "fa-circle-exclamation" : "fa-circle-check";
    toast.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span></span>`;
    toast.querySelector("span").textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  };

  /* Mobile Navigation Drawer */
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* User Header Profile Hydration & Dropdown */
  const profile = window.CivicAIData.getProfile();
  const initials = profile.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("") || "RS";

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("navUserName", profile.fullName);
  setText("navUserLocation", profile.city);
  setText("navUserAvatar", initials);
  setText("dropdownUserName", profile.fullName);
  setText("dropdownUserEmail", profile.email);

  const profileTrigger = document.getElementById("profileTrigger");
  const profileDropdown = document.getElementById("profileDropdown");

  if (profileTrigger && profileDropdown) {
    profileTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = profileDropdown.classList.toggle("open");
      profileTrigger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#profileMenu")) {
        profileDropdown.classList.remove("open");
        profileTrigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(USER_KEY);
      const inSubfolder = window.location.pathname.includes("/user/") || window.location.pathname.includes("/admin/");
      window.location.href = inSubfolder ? "../login.html" : "login.html";
    });
  }
})();
