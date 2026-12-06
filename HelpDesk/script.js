// ==========================================
// HELPDESK - SERVICE REQUEST MANAGEMENT
// ==========================================

const STORAGE_KEY = "helpdesk_demo_tickets_v1";

const sampleTickets = [
  {
    id: "HD-1048",
    requester: "Amanda Putri",
    email: "amanda@example.com",
    department: "Human Resources",
    subject: "Unable to access company email",
    category: "Account & Access",
    priority: "High",
    status: "Open",
    description: "Unable to access the company email account.",
    date: "2026-12-04",
  },
  {
    id: "HD-1047",
    requester: "Rizky Pratama",
    email: "rizky@example.com",
    department: "Finance",
    subject: "Request for new office equipment",
    category: "Hardware",
    priority: "Medium",
    status: "In Progress",
    description: "Requesting a new keyboard and mouse.",
    date: "2026-12-03",
  },
  {
    id: "HD-1046",
    requester: "Nadia Safitri",
    email: "nadia@example.com",
    department: "Operations",
    subject: "Printer not responding",
    category: "Hardware",
    priority: "High",
    status: "Resolved",
    description: "The office printer was not responding.",
    date: "2026-12-02",
  },
  {
    id: "HD-1045",
    requester: "Dimas Saputra",
    email: "dimas@example.com",
    department: "Academic",
    subject: "Software installation request",
    category: "Software",
    priority: "Low",
    status: "Open",
    description: "Request to install office software.",
    date: "2026-12-01",
  },
  {
    id: "HD-1044",
    requester: "Salsa Amelia",
    email: "salsa@example.com",
    department: "Information Technology",
    subject: "Internet connection issue",
    category: "Network",
    priority: "Urgent",
    status: "In Progress",
    description: "Internet connection is unstable.",
    date: "2026-11-30",
  },
  {
    id: "HD-1043",
    requester: "Fajar Nugraha",
    email: "fajar@example.com",
    department: "General",
    subject: "Request access to shared folder",
    category: "Account & Access",
    priority: "Medium",
    status: "Resolved",
    description: "Need access to the shared department folder.",
    date: "2026-11-29",
  },
];

let tickets = loadTickets();
let selectedTicketId = null;

// ==========================================
// STORAGE
// ==========================================

function loadTickets() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...sampleTickets];
  } catch (error) {
    console.error(error);
    return [...sampleTickets];
  }
}

function saveTickets() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

// ==========================================
// HELPER
// ==========================================

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

function formatDate(date) {
  if (!date) return "-";

  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function priorityClass(priority) {
  return priority.toLowerCase();
}

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const today = document.getElementById("todayLabel");

  if (today) {
    today.textContent = new Date().toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  setupNavigation();
  setupCreateForm();
  setupFilters();
  setupModal();
  setupExport();

  const sidebarCreateBtn = document.getElementById("sidebarCreateBtn");

  sidebarCreateBtn?.addEventListener("click", () => {
    navigate("new-ticket");
  });

  const notificationBtn = document.getElementById("notificationBtn");

  notificationBtn?.addEventListener("click", () => {
    showToast("You are all caught up!");
  });

  renderAll();
});

// ==========================================
// NAVIGATION
// ==========================================

function setupNavigation() {
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.addEventListener("click", () => {
      navigate(button.dataset.page);
    });
  });

  document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      navigate(button.dataset.go);
    });
  });

  const mobileMenu = document.getElementById("mobileMenu");
  const sidebar = document.getElementById("sidebar");

  mobileMenu?.addEventListener("click", () => {
    sidebar?.classList.toggle("show");
  });
}

function navigate(page) {
  document.querySelectorAll(".page").forEach((section) => {
    section.classList.remove("active");
  });

  const target = document.getElementById("page-" + page);

  if (!target) return;

  target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  const titles = {
    dashboard: "Dashboard",
    tickets: "All Tickets",
    "new-ticket": "Create Request",
    reports: "Reports",
  };

  const breadcrumb = document.getElementById("breadcrumbTitle");

  if (breadcrumb) {
    breadcrumb.textContent = titles[page] || "Dashboard";
  }

  document.getElementById("sidebar")?.classList.remove("show");

  if (page === "dashboard") renderDashboard();
  if (page === "tickets") renderTickets();
  if (page === "reports") renderReports();
}

// ==========================================
// RENDER ALL
// ==========================================

function renderAll() {
  renderDashboard();
  renderTickets();
  renderReports();
  updateNavigationCount();
}

// ==========================================
// DASHBOARD
// ==========================================

function renderDashboard() {
  renderStatistics();
  renderRecentTickets();
  renderBarChart();
  renderPriorityList();
}

function renderStatistics() {
  const total = tickets.length;

  const open = tickets.filter((t) => t.status === "Open").length;

  const progress = tickets.filter((t) => t.status === "In Progress").length;

  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  setText("statTotal", total);
  setText("statOpen", open);
  setText("statProgress", progress);
  setText("statResolved", resolved);
}

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

function updateNavigationCount() {
  setText("navTicketCount", tickets.length);
}

// ==========================================
// RECENT TICKETS
// ==========================================

function renderRecentTickets() {
  const tbody = document.getElementById("recentTable");

  if (!tbody) return;

  const recent = [...tickets]
    .sort((a, b) => b.id.localeCompare(a.id))
    .slice(0, 5);

  if (!recent.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-state">No tickets available.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = recent
    .map(
      (ticket) => `
    <tr>
      <td>
        <strong>${escapeHTML(ticket.id)}</strong>
        <small>${escapeHTML(ticket.subject)}</small>
      </td>
      <td>${escapeHTML(ticket.requester)}</td>
      <td>${escapeHTML(ticket.category)}</td>
      <td>
        <span class="priority-badge ${priorityClass(ticket.priority)}">
          ${escapeHTML(ticket.priority)}
        </span>
      </td>
      <td>
        <span class="status-badge ${statusClass(ticket.status)}">
          ${escapeHTML(ticket.status)}
        </span>
      </td>
      <td>${formatDate(ticket.date)}</td>
    </tr>
  `,
    )
    .join("");
}

// ==========================================
// BAR CHART
// ==========================================

function renderBarChart() {
  const chart = document.getElementById("barChart");

  if (!chart) return;

  const open = tickets.filter((t) => t.status === "Open").length;
  const progress = tickets.filter((t) => t.status === "In Progress").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  const maximum = Math.max(open, progress, resolved, 1);

  const bars = [
    { label: "Open", value: open, color: "bar-orange" },
    { label: "Progress", value: progress, color: "bar-red" },
    { label: "Resolved", value: resolved, color: "bar-green" },
  ];

  chart.innerHTML = bars
    .map(
      (bar) => `
    <div class="bar-group">
      <div class="bar-value">${bar.value}</div>
      <div class="bar-column ${bar.color}"
           style="height:${Math.max(8, (bar.value / maximum) * 100)}%">
      </div>
      <span>${bar.label}</span>
    </div>
  `,
    )
    .join("");
}

// ==========================================
// PRIORITY LIST
// ==========================================

function renderPriorityList() {
  const container = document.getElementById("priorityList");

  if (!container) return;

  const priorities = ["Urgent", "High", "Medium", "Low"];

  container.innerHTML = priorities
    .map((priority) => {
      const count = tickets.filter((t) => t.priority === priority).length;

      return `
      <div class="priority-item">
        <div class="priority-name">
          <span class="priority-dot ${priorityClass(priority)}"></span>
          ${priority}
        </div>
        <strong>${count}</strong>
      </div>
    `;
    })
    .join("");
}

// ==========================================
// ALL TICKETS
// ==========================================

function renderTickets() {
  const tbody = document.getElementById("ticketsTable");

  if (!tbody) return;

  const search = (document.getElementById("searchInput")?.value || "")
    .toLowerCase()
    .trim();

  const status = document.getElementById("statusFilter")?.value || "all";
  const priority = document.getElementById("priorityFilter")?.value || "all";

  const filtered = tickets.filter((ticket) => {
    const text = [
      ticket.id,
      ticket.requester,
      ticket.subject,
      ticket.category,
      ticket.department,
    ]
      .join(" ")
      .toLowerCase();

    const matchSearch = text.includes(search);
    const matchStatus = status === "all" || ticket.status === status;
    const matchPriority = priority === "all" || ticket.priority === priority;

    return matchSearch && matchStatus && matchPriority;
  });

  setText("resultCount", `${filtered.length} tickets`);

  if (!filtered.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-state">No matching tickets found.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (ticket) => `
    <tr>
      <td><strong>${escapeHTML(ticket.id)}</strong></td>
      <td>${escapeHTML(ticket.requester)}</td>
      <td>${escapeHTML(ticket.subject)}</td>
      <td>${escapeHTML(ticket.category)}</td>
      <td>
        <span class="priority-badge ${priorityClass(ticket.priority)}">
          ${escapeHTML(ticket.priority)}
        </span>
      </td>
      <td>
        <span class="status-badge ${statusClass(ticket.status)}">
          ${escapeHTML(ticket.status)}
        </span>
      </td>
      <td>${formatDate(ticket.date)}</td>
      <td>
        <button class="view-button" data-view="${escapeHTML(ticket.id)}">
          View
        </button>
      </td>
    </tr>
  `,
    )
    .join("");

  tbody.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      openTicket(button.dataset.view);
    });
  });
}

function setupFilters() {
  document
    .getElementById("searchInput")
    ?.addEventListener("input", renderTickets);

  document
    .getElementById("statusFilter")
    ?.addEventListener("change", renderTickets);

  document
    .getElementById("priorityFilter")
    ?.addEventListener("change", renderTickets);
}

// ==========================================
// CREATE NEW TICKET
// ==========================================

function setupCreateForm() {
  const form = document.getElementById("ticketForm");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const latestNumber = tickets.reduce((max, ticket) => {
      const number = Number(ticket.id.replace("HD-", ""));
      return Math.max(max, number);
    }, 1042);

    const newTicket = {
      id: "HD-" + (latestNumber + 1),
      requester: formData.get("requester").trim(),
      email: formData.get("email").trim(),
      department: formData.get("department"),
      subject: formData.get("subject").trim(),
      category: formData.get("category"),
      priority: formData.get("priority"),
      description: formData.get("description").trim(),
      status: "Open",
      date: new Date().toISOString().slice(0, 10),
    };

    tickets.unshift(newTicket);

    saveTickets();
    renderAll();

    form.reset();

    showToast(`Ticket ${newTicket.id} created successfully!`);

    navigate("tickets");
  });
}

// ==========================================
// TICKET DETAIL MODAL
// ==========================================

function setupModal() {
  const modal = document.getElementById("ticketModal");

  document.getElementById("closeModal")?.addEventListener("click", closeModal);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document
    .getElementById("saveStatus")
    ?.addEventListener("click", updateStatus);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function openTicket(ticketId) {
  const ticket = tickets.find((t) => t.id === ticketId);

  if (!ticket) return;

  selectedTicketId = ticketId;

  setText("modalTitle", ticket.subject);

  const content = document.getElementById("modalContent");

  if (content) {
    content.innerHTML = `
      <div class="ticket-detail-grid">
        <div class="detail-item">
          <small>Ticket ID</small>
          <strong>${escapeHTML(ticket.id)}</strong>
        </div>

        <div class="detail-item">
          <small>Requester</small>
          <strong>${escapeHTML(ticket.requester)}</strong>
        </div>

        <div class="detail-item">
          <small>Email</small>
          <strong>${escapeHTML(ticket.email)}</strong>
        </div>

        <div class="detail-item">
          <small>Department</small>
          <strong>${escapeHTML(ticket.department)}</strong>
        </div>

        <div class="detail-item">
          <small>Category</small>
          <strong>${escapeHTML(ticket.category)}</strong>
        </div>

        <div class="detail-item">
          <small>Priority</small>
          <strong>${escapeHTML(ticket.priority)}</strong>
        </div>

        <div class="detail-item">
          <small>Date Submitted</small>
          <strong>${formatDate(ticket.date)}</strong>
        </div>

        <div class="detail-item full">
          <small>Description</small>
          <p>${escapeHTML(ticket.description)}</p>
        </div>
      </div>
    `;
  }

  const statusSelect = document.getElementById("modalStatus");

  if (statusSelect) {
    statusSelect.value = ticket.status;
  }

  document.getElementById("ticketModal")?.classList.add("show");
}

function closeModal() {
  document.getElementById("ticketModal")?.classList.remove("show");
  selectedTicketId = null;
}

function updateStatus() {
  if (!selectedTicketId) return;

  const ticket = tickets.find((t) => t.id === selectedTicketId);
  const newStatus = document.getElementById("modalStatus")?.value;

  if (!ticket || !newStatus) return;

  ticket.status = newStatus;

  saveTickets();
  renderAll();
  closeModal();

  showToast("Ticket status updated successfully!");
}

// ==========================================
// REPORTS
// ==========================================

function renderReports() {
  const total = tickets.length;

  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  const urgent = tickets.filter((t) => t.priority === "Urgent").length;

  const pending = tickets.filter((t) => t.status !== "Resolved").length;

  const rate = total ? Math.round((resolved / total) * 100) : 0;

  setText("reportTotal", total);
  setText("completionRate", rate + "%");
  setText("urgentCount", urgent);
  setText("pendingCount", pending);

  renderStatusDistribution();
  renderCategoryBreakdown();
}

function renderStatusDistribution() {
  const container = document.getElementById("statusDistribution");

  if (!container) return;

  const statuses = [
    { name: "Open", color: "report-orange" },
    { name: "In Progress", color: "report-red" },
    { name: "Resolved", color: "report-green" },
  ];

  const total = Math.max(tickets.length, 1);

  container.innerHTML = statuses
    .map((item) => {
      const count = tickets.filter((t) => t.status === item.name).length;

      const percentage = Math.round((count / total) * 100);

      return `
      <div class="distribution-item">
        <div class="distribution-heading">
          <span>${item.name}</span>
          <strong>${count} (${percentage}%)</strong>
        </div>
        <div class="distribution-track">
          <div class="${item.color}"
               style="width:${percentage}%"></div>
        </div>
      </div>
    `;
    })
    .join("");
}

function renderCategoryBreakdown() {
  const container = document.getElementById("categoryBreakdown");

  if (!container) return;

  const categories = {};

  tickets.forEach((ticket) => {
    categories[ticket.category] = (categories[ticket.category] || 0) + 1;
  });

  const entries = Object.entries(categories);

  if (!entries.length) {
    container.innerHTML = "<p>No category data available.</p>";
    return;
  }

  container.innerHTML = entries
    .map(
      ([category, count]) => `
    <div class="category-item">
      <span>${escapeHTML(category)}</span>
      <strong>${count}</strong>
    </div>
  `,
    )
    .join("");
}

// ==========================================
// EXPORT CSV
// ==========================================

function setupExport() {
  document.getElementById("exportBtn")?.addEventListener("click", exportCSV);
}

function exportCSV() {
  if (!tickets.length) {
    showToast("No ticket data available.");
    return;
  }

  const headers = [
    "Ticket ID",
    "Requester",
    "Email",
    "Department",
    "Subject",
    "Category",
    "Priority",
    "Status",
    "Description",
    "Date",
  ];

  const rows = tickets.map((ticket) => [
    ticket.id,
    ticket.requester,
    ticket.email,
    ticket.department,
    ticket.subject,
    ticket.category,
    ticket.priority,
    ticket.status,
    ticket.description,
    ticket.date,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "HelpDesk_Report.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);

  showToast("CSV report downloaded!");
}
