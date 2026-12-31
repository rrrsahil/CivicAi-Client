/* =========================================================
   CIVICAI — ADMIN PORTAL LOGIC
   ========================================================= */

(function () {
  "use strict";

  const sidebar = document.getElementById("adminSidebar");
  const menuBtn = document.getElementById("adminMenuBtn");
  const backdrop = document.getElementById("adminBackdrop");

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
  }

  if (menuBtn && sidebar && backdrop) {
    menuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      backdrop.classList.toggle("open");
    });
    backdrop.addEventListener("click", closeSidebar);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSidebar();
    });
  }

  const adminLogout = document.getElementById("adminLogoutBtn");
  if (adminLogout) {
    adminLogout.addEventListener("click", () => {
      localStorage.removeItem("civicai_active_admin");
      window.location.href = "../login.html";
    });
  }

  const tbody = document.getElementById("adminComplaintsBody");
  const searchInput = document.getElementById("adminSearchInput");
  const statusFilter = document.getElementById("adminStatusFilter");

  let complaints = window.CivicAIData ? window.CivicAIData.getComplaints() : [];

  function statusPill(status) {
    if (status === "Resolved") return "pill-resolved";
    if (status === "In Progress") return "pill-progress";
    return "pill-pending";
  }

  function updateKpis() {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };
    set("kpiTotal", complaints.length);
    set("kpiPending", complaints.filter((c) => c.status === "Pending").length);
    set("kpiProgress", complaints.filter((c) => c.status === "In Progress").length);
    set("kpiResolved", complaints.filter((c) => c.status === "Resolved").length);
  }

  function renderTable() {
    if (!tbody) return;
    const q = (searchInput?.value || "").trim().toLowerCase();
    const st = statusFilter?.value || "All";

    const filtered = complaints.filter((c) => {
      const matchStatus = st === "All" || c.status === st;
      const matchQ =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.citizen.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });

    tbody.innerHTML = "";

    if (!filtered.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:28px;">No complaints match your filter.</td></tr>';
      return;
    }

    filtered.forEach((item) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>#${item.id}</strong></td>
        <td>${item.title}</td>
        <td>${item.citizen}</td>
        <td>${item.department}</td>
        <td><span class="pill ${statusPill(item.status)}">${item.status}</span></td>
        <td>
          <select class="form-control" style="min-height:34px;padding:4px 10px;width:auto;" aria-label="Update status for ${item.id}">
            <option value="Pending" ${item.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="In Progress" ${item.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Resolved" ${item.status === "Resolved" ? "selected" : ""}>Resolved</option>
          </select>
        </td>
      `;

      tr.querySelector("select").addEventListener("change", (e) => {
        item.status = e.target.value;
        window.CivicAIData.saveComplaints(complaints);
        updateKpis();
        renderTable();
        window.civicaiToast(`#${item.id} updated to ${item.status}`);
      });

      tbody.appendChild(tr);
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderTable);
  if (statusFilter) statusFilter.addEventListener("change", renderTable);

  updateKpis();
  renderTable();
})();
