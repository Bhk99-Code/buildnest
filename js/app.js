// ========================================
// BuildNest — App Initialization
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  // Init Auth
  Auth.init();

  // Sidebar toggle (mobile)
  document.getElementById("sidebar-toggle")?.addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  // Close sidebar on navigation (mobile)
  document.addEventListener("click", (e) => {
    const sidebar = document.getElementById("sidebar");
    const toggle = document.getElementById("sidebar-toggle");
    if (
      sidebar?.classList.contains("open") &&
      !sidebar.contains(e.target) &&
      !toggle?.contains(e.target)
    ) {
      sidebar.classList.remove("open");
    }
  });

  // Notification panel toggle
  document.getElementById("notif-btn")?.addEventListener("click", () => {
    const panel = document.getElementById("notification-panel");
    const chatPanel = document.getElementById("chat-panel");
    chatPanel.classList.remove("open");
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) renderNotifications();
  });

  // Mark all read
  document.getElementById("mark-all-read")?.addEventListener("click", () => {
    MOCK.notifications.forEach((n) => (n.read = true));
    document.querySelector(".notif-badge").textContent = "0";
    renderNotifications();
    showToast("All notifications marked as read", "success");
  });

  // Chat panel toggle
  document.getElementById("chat-toggle-btn")?.addEventListener("click", () => {
    const panel = document.getElementById("chat-panel");
    const notifPanel = document.getElementById("notification-panel");
    notifPanel.classList.remove("open");
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) renderChatContacts();
  });

  document.getElementById("chat-close")?.addEventListener("click", () => {
    document.getElementById("chat-panel").classList.remove("open");
  });

  // Chat send
  document
    .getElementById("chat-send")
    ?.addEventListener("click", sendChatMessage);
  document.getElementById("chat-input")?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendChatMessage();
  });

  // Close panels when clicking outside
  document.addEventListener("click", (e) => {
    const notifPanel = document.getElementById("notification-panel");
    const chatPanel = document.getElementById("chat-panel");
    const notifBtn = document.getElementById("notif-btn");
    const chatBtn = document.getElementById("chat-toggle-btn");

    if (
      notifPanel?.classList.contains("open") &&
      !notifPanel.contains(e.target) &&
      !notifBtn?.contains(e.target)
    ) {
      notifPanel.classList.remove("open");
    }
    if (
      chatPanel?.classList.contains("open") &&
      !chatPanel.contains(e.target) &&
      !chatBtn?.contains(e.target)
    ) {
      chatPanel.classList.remove("open");
    }
  });

  // Global search
  document
    .getElementById("global-search")
    ?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const q = e.target.value.trim();
        if (q) {
          showToast(`Searching for "${q}"...`, "info");
          e.target.value = "";
        }
      }
    });

  // Demo: Quick login buttons
  addDemoLoginHelper();

  // ========================================
  // GLOBAL BUTTON ACTION HANDLER
  // (Event Delegation — catches ALL buttons)
  // ========================================
  document.addEventListener("click", globalButtonHandler);
});

// ========================================
// Global Button Handler — Makes Every Button Work
// ========================================
function globalButtonHandler(e) {
  const btn = e.target.closest("button, .btn");
  if (!btn) return;

  // Skip buttons that already have working onclick or are part of forms/auth/sidebar
  if (
    btn.getAttribute("onclick") ||
    btn.closest("#auth-screen") ||
    btn.closest(".sidebar-footer") ||
    btn.closest(".sidebar-nav")
  )
    return;

  const text = btn.textContent.trim().replace(/[\s\n]+/g, " ");
  const parent = btn.closest(
    ".card, .project-card, .bid-card, .quotation-card, .activity-item, tr, .verification-item, .plan-card, .dispute-card",
  );

  // ----- TAB BUTTONS -----
  if (btn.classList.contains("tab-btn")) {
    const tabs = btn.closest(".tabs");
    if (tabs) {
      tabs
        .querySelectorAll(".tab-btn")
        .forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      showToast(
        `Switched to ${text.replace(/\(\d+\)/, "").trim()} view`,
        "info",
      );
      return;
    }
  }

  // ----- FILTER BAR: Apply -----
  if (text === "Apply" && btn.closest(".filter-bar")) {
    const filterBar = btn.closest(".filter-bar");
    const searchInput = filterBar.querySelector('input[type="text"]');
    const query = searchInput?.value?.trim() || "";
    showToast(
      query ? `Filters applied for "${query}"` : "Filters applied successfully",
      "success",
    );
    return;
  }

  // ----- CONTRACTOR / ARCHITECT CARDS -----
  if (text.includes("View Profile") || text.includes("View Portfolio")) {
    const name =
      parent?.querySelector(".fw-600, .fw-700, strong")?.textContent ||
      "Professional";
    showProfileModal(name);
    return;
  }

  if (
    text.includes("Send Message") ||
    text.includes("Message Client") ||
    text.includes("Message") ||
    text.includes("💬")
  ) {
    // Open chat panel
    const chatPanel = document.getElementById("chat-panel");
    const notifPanel = document.getElementById("notification-panel");
    notifPanel?.classList.remove("open");
    chatPanel?.classList.add("open");
    renderChatContacts();
    showToast("Chat panel opened", "info");
    return;
  }

  if (text.includes("Request Design")) {
    showToast(
      "✅ Design request sent! The architect will contact you within 24 hours.",
      "success",
    );
    return;
  }

  // ----- PRODUCT / SHOP BUTTONS -----
  if (text.includes("Add to Cart")) {
    const productName =
      parent?.querySelector(".product-name")?.textContent || "Item";
    showToast(`🛒 ${productName} added to cart!`, "success");
    btn.textContent = "✓ Added";
    btn.style.background = "var(--success)";
    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.style.background = "";
    }, 2000);
    return;
  }

  if (text === "Order" || text.includes("Order Now")) {
    const productName =
      parent?.querySelector("td:first-child")?.textContent || "Product";
    showToast(
      `📦 Order placed for ${productName}! Vendor will confirm shortly.`,
      "success",
    );
    btn.textContent = "✓ Ordered";
    btn.disabled = true;
    return;
  }

  // ----- VENDOR PRODUCT MANAGEMENT -----
  if (text === "Edit") {
    const itemName =
      parent?.querySelector("strong, .fw-600, h4")?.textContent || "Item";
    showToast(`📝 Editing "${itemName}"...`, "info");
    return;
  }

  if (text === "Delete") {
    const itemName = parent?.querySelector("strong")?.textContent || "Item";
    if (confirm(`Are you sure you want to delete "${itemName}"?`)) {
      parent?.closest("tr")?.remove();
      showToast(`🗑️ "${itemName}" deleted successfully`, "success");
    }
    return;
  }

  if (text === "Disable") {
    btn.textContent = "Enable";
    btn.classList.remove("btn-ghost");
    btn.classList.add("btn-warning");
    showToast("Service disabled", "info");
    return;
  }
  if (text === "Enable") {
    btn.textContent = "Disable";
    btn.classList.remove("btn-warning");
    btn.classList.add("btn-ghost");
    showToast("Service enabled", "success");
    return;
  }

  // ----- VENDOR: Add Product -----
  if (text.includes("Add Product")) {
    showFormModal(
      "Add New Product",
      [
        {
          label: "Product Name",
          type: "text",
          placeholder: "e.g., Ultratech OPC 53",
        },
        {
          label: "Category",
          type: "select",
          options: ["Cement", "Steel", "Bricks", "Sand", "Paint", "Tiles"],
        },
        { label: "Price", type: "text", placeholder: "e.g., ₹380/bag" },
        { label: "Stock Quantity", type: "number", placeholder: "e.g., 500" },
        { label: "Unit", type: "text", placeholder: "e.g., 50kg bag" },
      ],
      () => showToast("✅ Product added successfully!", "success"),
    );
    return;
  }

  // ----- ARCHITECT: Add Service / Add Work -----
  if (text.includes("Add Service")) {
    showFormModal(
      "Add New Service",
      [
        {
          label: "Service Name",
          type: "text",
          placeholder: "e.g., Floor Plans",
        },
        {
          label: "Description",
          type: "textarea",
          placeholder: "Describe your service...",
        },
        {
          label: "Price Range",
          type: "text",
          placeholder: "e.g., ₹15,000 - ₹50,000",
        },
      ],
      () => showToast("✅ Service added successfully!", "success"),
    );
    return;
  }

  if (text.includes("Add Work")) {
    showFormModal(
      "Add Portfolio Work",
      [
        {
          label: "Project Name",
          type: "text",
          placeholder: "e.g., Modern Villa Design",
        },
        {
          label: "Description",
          type: "textarea",
          placeholder: "Describe the project...",
        },
        { label: "Upload Images", type: "file" },
      ],
      () => showToast("✅ Portfolio item added!", "success"),
    );
    return;
  }

  // ----- UPLOAD FILES -----
  if (text.includes("Upload Files") || text.includes("📎 Upload")) {
    showToast("📁 File browser opened. Select files to upload.", "info");
    return;
  }

  // ----- REVISION HISTORY -----
  if (text.includes("Revision History")) {
    showToast("📋 Loading revision history...", "info");
    return;
  }

  // ----- QUOTATION ACTIONS -----
  if (text.includes("Accept") && (text.includes("✓") || text.includes("✅"))) {
    const contractor =
      parent?.querySelector(".fw-600, .fw-700")?.textContent || "Contractor";
    showToast(
      `✅ Quotation from ${contractor} accepted! Agreement will be generated.`,
      "success",
    );
    btn.textContent = "✓ Accepted";
    btn.disabled = true;
    btn.classList.replace("btn-success", "btn-ghost");
    // Hide reject button
    const rejectBtn = parent?.querySelector(".btn-danger");
    if (rejectBtn) rejectBtn.style.display = "none";
    return;
  }

  if (text.includes("Reject") && text.includes("✕")) {
    if (confirm("Are you sure you want to reject this quotation?")) {
      const contractor =
        parent?.querySelector(".fw-600")?.textContent || "Contractor";
      showToast(`❌ Quotation from ${contractor} rejected.`, "info");
      parent?.closest(".quotation-card, .card")?.remove();
    }
    return;
  }

  if (text.includes("Submit Quote") || text.includes("Submit Quotation")) {
    showToast(
      "📋 Quotation submitted successfully! The client will be notified.",
      "success",
    );
    return;
  }

  if (text.includes("New Quotation")) {
    showToast("📋 Creating new quotation...", "info");
    return;
  }

  // ----- SUPERVISOR / BOOKING -----
  if (text.includes("Book Now")) {
    const name =
      parent?.querySelector(".supervisor-name")?.textContent || "Supervisor";
    showToast(
      `✅ Booking request sent to ${name}! You'll receive confirmation within 24 hours.`,
      "success",
    );
    btn.textContent = "✓ Requested";
    btn.disabled = true;
    return;
  }

  // ----- INSPECTION -----
  if (text.includes("New Inspection")) {
    showFormModal(
      "New Inspection Report",
      [
        {
          label: "Project",
          type: "select",
          options: MOCK.projects
            .filter((p) => p.status === "active")
            .map((p) => p.title),
        },
        {
          label: "Inspection Type",
          type: "select",
          options: [
            "Foundation",
            "Steel Check",
            "Concrete Test",
            "Plumbing",
            "Electrical",
            "Finishing",
          ],
        },
        {
          label: "Findings",
          type: "textarea",
          placeholder: "Describe inspection findings...",
        },
        {
          label: "Status",
          type: "select",
          options: ["Passed", "Action Required", "Failed"],
        },
      ],
      () => showToast("✅ Inspection report submitted!", "success"),
    );
    return;
  }

  // ----- PAYMENT ACTIONS -----
  if (text.includes("Deposit to Escrow") || text.includes("🔒 Deposit")) {
    showToast(
      "🔒 Payment deposited to escrow successfully! Funds will be held until milestone verification.",
      "success",
    );
    return;
  }

  if (text === "Release") {
    showToast("💸 Payment released to contractor successfully!", "success");
    btn.textContent = "✓ Released";
    btn.disabled = true;
    btn.classList.replace("btn-success", "btn-ghost");
    return;
  }

  // ----- AGREEMENT ACTIONS -----
  if (text.includes("Generate Agreement")) {
    showToast(
      "📄 Agreement generated successfully! You can preview it now.",
      "success",
    );
    setTimeout(() => AgreementPage.showPreview(), 500);
    return;
  }

  if (text.includes("Sign Agreement") || text.includes("✍️ Sign")) {
    showToast(
      "✍️ Agreement signed digitally! Both parties have been notified.",
      "success",
    );
    btn.textContent = "✓ Signed";
    btn.disabled = true;
    return;
  }

  if (
    text.includes("Download PDF") ||
    text.includes("Download") ||
    text.includes("📋 Download")
  ) {
    showToast("📥 Document downloading...", "info");
    setTimeout(() => showToast("✅ Download complete!", "success"), 1500);
    return;
  }

  if (text.includes("Send to Party") || text.includes("📧 Send")) {
    showToast("📧 Document sent to all parties via email!", "success");
    return;
  }

  // ----- REVIEW ACTIONS -----
  if (text.includes("Submit Review")) {
    const textarea = btn.closest(".card")?.querySelector("textarea");
    const reviewText = textarea?.value?.trim();
    if (!reviewText) {
      showToast("⚠️ Please write a review before submitting.", "error");
      return;
    }
    showToast(
      "⭐ Review submitted successfully! Thank you for your feedback.",
      "success",
    );
    textarea.value = "";
    return;
  }

  // ----- SUBSCRIPTION BUTTONS -----
  if (
    text.includes("Choose Basic") ||
    text.includes("Get Premium") ||
    text.includes("🚀 Get Premium")
  ) {
    const planName = parent?.querySelector(".plan-name")?.textContent || "Plan";
    showToast(
      `💎 ${planName} plan selected! Redirecting to payment...`,
      "success",
    );
    btn.textContent = "✓ Selected";
    btn.disabled = true;
    return;
  }

  if (text.includes("Contact Sales")) {
    showToast("📞 Our sales team will contact you within 24 hours!", "success");
    return;
  }

  // ----- ADMIN ACTIONS -----
  if (text === "✓" || text.includes("Approve") || text.includes("✓ Approve")) {
    const name =
      parent?.querySelector("strong, .verification-name, .activity-text strong")
        ?.textContent || "User";
    showToast(`✅ ${name} approved successfully!`, "success");
    const row = parent?.closest(".activity-item, .card");
    if (row) {
      row.style.transition = "all 0.3s ease";
      row.style.opacity = "0.5";
      setTimeout(() => row.remove(), 500);
    }
    return;
  }

  if (text === "✕" || text.includes("Reject") || text.includes("✕ Reject")) {
    const name =
      parent?.querySelector("strong, .verification-name, .activity-text strong")
        ?.textContent || "User";
    if (confirm(`Are you sure you want to reject ${name}?`)) {
      showToast(`❌ ${name} rejected.`, "info");
      const row = parent?.closest(".activity-item, .card");
      if (row) {
        row.style.transition = "all 0.3s ease";
        row.style.opacity = "0.5";
        setTimeout(() => row.remove(), 500);
      }
    }
    return;
  }

  if (text.includes("Verify")) {
    const name = parent?.querySelector("strong")?.textContent || "User";
    showToast(`✅ ${name} verified successfully!`, "success");
    btn.textContent = "✓ Verified";
    btn.disabled = true;
    btn.classList.replace("btn-success", "btn-ghost");
    return;
  }

  if (text.includes("View Document")) {
    showToast("📄 Opening document for review...", "info");
    return;
  }

  // ----- DISPUTE ACTIONS -----
  if (text.includes("Investigate")) {
    showToast(
      "🔍 Investigation started. Assigned to dispute resolution team.",
      "success",
    );
    btn.textContent = "⏳ Investigating";
    btn.disabled = true;
    return;
  }

  if (text.includes("Contact Parties")) {
    showToast(
      "📧 Notification sent to both parties. Meeting scheduled.",
      "success",
    );
    return;
  }

  if (text.includes("Mark Resolved")) {
    showToast("✅ Dispute marked as resolved!", "success");
    const card = btn.closest(".card");
    if (card) {
      const badge = card.querySelector(".badge-danger, .badge-warning");
      if (badge) {
        badge.textContent = "Resolved";
        badge.className = "badge badge-success";
      }
      btn.closest(".flex")?.remove();
    }
    return;
  }

  // ----- VIEW BUTTONS (generic) -----
  if (text === "View") {
    const detailName =
      parent?.querySelector("strong, .fw-600, td:first-child")?.textContent ||
      "Item";
    showToast(`👁️ Viewing details for "${detailName}"`, "info");
    return;
  }

  // ----- SAVE / DRAFT -----
  if (text.includes("Save as Draft") || text.includes("Save Draft")) {
    showToast("💾 Saved as draft!", "success");
    return;
  }

  // ----- THIS YEAR / THIS MONTH toggle -----
  if (text === "This Year" || text === "This Month") {
    btn.textContent = text === "This Year" ? "This Month" : "This Year";
    showToast(`Switched to ${btn.textContent} view`, "info");
    return;
  }

  // ----- MANAGE subscription -----
  if (text === "Manage") {
    Router.navigate("subscription");
    return;
  }

  // ----- SIGNATURE PAD -----
  if (
    btn.classList.contains("signature-pad") ||
    e.target.classList?.contains("signature-pad")
  ) {
    return; // handled below
  }
}

// ========================================
// Signature Pad Click Handler
// ========================================
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("signature-pad")) {
    e.target.innerHTML =
      '<div style="font-family:cursive;font-size:1.3rem;color:var(--primary-light)">✍️ Signed Digitally</div><div class="text-xs text-muted">' +
      new Date().toLocaleString() +
      "</div>";
    e.target.style.borderColor = "var(--success)";
    e.target.style.background = "rgba(16,185,129,0.05)";
    showToast("✍️ Digital signature captured!", "success");
  }
});

// ========================================
// Star Rating Click Handler
// ========================================
document.addEventListener("click", (e) => {
  if (e.target.closest('.star-rating[style*="cursor"]')) {
    const container = e.target.closest(".star-rating");
    const stars = container.textContent.length;
    // Calculate click position to determine rating
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const rating = Math.ceil((x / rect.width) * 5);
    container.innerHTML =
      "⭐".repeat(Math.max(1, Math.min(5, rating))) +
      "☆".repeat(5 - Math.max(1, Math.min(5, rating)));
    showToast(
      `Rating set to ${Math.max(1, Math.min(5, rating))} stars`,
      "info",
    );
  }
});

// ========================================
// Profile Modal
// ========================================
function showProfileModal(name) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
        <div class="modal-content animate-in" style="max-width:500px">
            <div class="flex-between mb-lg">
                <h3>Professional Profile</h3>
                <button class="btn btn-ghost btn-sm modal-close">✕</button>
            </div>
            <div class="text-center mb-lg">
                <div class="user-avatar" style="width:72px;height:72px;font-size:1.5rem;margin:0 auto var(--space-md)">${initials}</div>
                <h3>${name}</h3>
                <div class="text-sm text-muted">Verified Professional · Mumbai</div>
                <div class="mt-sm">⭐⭐⭐⭐⭐ <span class="text-sm text-muted">4.8 (47 reviews)</span></div>
            </div>
            <div class="grid-2 mb-lg">
                <div class="stat-mini"><span class="stat-mini-icon">🏗️</span><div><div class="stat-mini-value">34</div><div class="stat-mini-label">Projects</div></div></div>
                <div class="stat-mini"><span class="stat-mini-icon">📅</span><div><div class="stat-mini-value">12 yrs</div><div class="stat-mini-label">Experience</div></div></div>
            </div>
            <div class="flex gap-sm">
                <button class="btn btn-primary btn-full" onclick="this.closest('.modal-overlay').remove(); showToast('📩 Message sent to ${name}!', 'success')">💬 Send Message</button>
                <button class="btn btn-outline btn-full" onclick="this.closest('.modal-overlay').remove(); showToast('📋 Quote request sent to ${name}!', 'success')">📋 Request Quote</button>
            </div>
        </div>`;
  document.body.appendChild(modal);
  modal.querySelector(".modal-close").onclick = () => modal.remove();
  // Defer backdrop click listener to prevent the originating click from immediately closing the modal
  setTimeout(() => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.remove();
    });
  }, 10);
}

// ========================================
// Form Modal (reusable for Add Product, Add Service, etc.)
// ========================================
function showFormModal(title, fields, onSubmit) {
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
        <div class="modal-content animate-in" style="max-width:500px">
            <div class="flex-between mb-lg">
                <h3>${title}</h3>
                <button class="btn btn-ghost btn-sm modal-close">✕</button>
            </div>
            ${fields
              .map(
                (f) => `
                <div class="form-group">
                    <label>${f.label}</label>
                    ${
                      f.type === "select"
                        ? `<select>${f.options.map((o) => `<option>${o}</option>`).join("")}</select>`
                        : f.type === "textarea"
                          ? `<textarea rows="3" placeholder="${f.placeholder || ""}"></textarea>`
                          : f.type === "file"
                            ? `<div class="file-upload-zone" style="padding:var(--space-lg)"><div class="upload-icon">📁</div><p>Drag & drop or <span class="link">browse</span></p></div>`
                            : `<input type="${f.type}" placeholder="${f.placeholder || ""}">`
                    }
                </div>
            `,
              )
              .join("")}
            <div class="flex gap-sm mt-lg">
                <button class="btn btn-primary btn-full modal-submit">✅ Save</button>
                <button class="btn btn-outline btn-full modal-close">Cancel</button>
            </div>
        </div>`;
  document.body.appendChild(modal);
  modal
    .querySelectorAll(".modal-close")
    .forEach((b) => (b.onclick = () => modal.remove()));
  modal.querySelector(".modal-submit").onclick = () => {
    modal.remove();
    if (onSubmit) onSubmit();
  };
  // Defer backdrop click listener to prevent the originating click from immediately closing the modal
  setTimeout(() => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.remove();
    });
  }, 10);
}

// ========================================
// Core Functions
// ========================================
function renderNotifications() {
  const list = document.getElementById("notif-list");
  if (!list) return;
  const icons = {
    lead: "🔍",
    payment: "💰",
    dpr: "📝",
    update: "📋",
    alert: "⚠️",
  };
  list.innerHTML = MOCK.notifications
    .map(
      (n) => `
        <div class="notif-item ${n.read ? "" : "unread"}" style="cursor:pointer" onclick="handleNotifClick('${n.id}', '${n.link || ""}')">
            ${!n.read ? '<div class="notif-dot"></div>' : '<div style="width:8px"></div>'}
            <div class="notif-content">
                <div class="notif-text">${icons[n.type] || "📌"} ${n.text}</div>
                <div class="notif-time">${n.time}</div>
            </div>
            <div style="margin-left:auto;opacity:0.4;font-size:0.75rem">→</div>
        </div>
    `,
    )
    .join("");
}

// Handle notification click — navigate to linked page
function handleNotifClick(notifId, link) {
  // Mark notification as read
  const notif = MOCK.notifications.find((n) => n.id === notifId);
  if (notif) notif.read = true;

  // Update badge count
  const unreadCount = MOCK.notifications.filter((n) => !n.read).length;
  const badge = document.querySelector(".notif-badge");
  if (badge) badge.textContent = unreadCount;

  // Close notification panel
  document.getElementById("notification-panel")?.classList.remove("open");

  // Navigate to linked page
  if (link) {
    Router.navigate(link);
    showToast(
      `📌 Navigated to ${link.charAt(0).toUpperCase() + link.slice(1)}`,
      "info",
    );
  }
}
function renderChatContacts() {
  const contacts = document.getElementById("chat-contacts");
  const chatWindow = document.getElementById("chat-window");
  if (!contacts) return;
  contacts.style.display = "";
  chatWindow.style.display = "none";

  contacts.innerHTML = MOCK.chatContacts
    .map(
      (c) => `
        <div class="chat-contact" onclick="openChat('${c.id}')">
            <div class="avatar">${c.avatar}</div>
            <div class="chat-contact-info">
                <div class="chat-contact-name">${c.name}</div>
                <div class="chat-contact-preview">${c.lastMsg}</div>
            </div>
            <div class="text-right">
                <div class="text-xs text-muted">${c.time}</div>
                ${c.unread ? `<span class="notif-badge" style="position:static;display:inline-flex;margin-top:4px;width:18px;height:18px">${c.unread}</span>` : ""}
            </div>
        </div>
    `,
    )
    .join("");
}

function openChat(contactId) {
  const contacts = document.getElementById("chat-contacts");
  const chatWindow = document.getElementById("chat-window");
  const messages = document.getElementById("chat-messages");

  contacts.style.display = "none";
  chatWindow.style.display = "flex";

  messages.innerHTML = MOCK.chatMessages
    .map(
      (m) => `
        <div class="chat-msg ${m.sender === "me" ? "sent" : "received"}">
            ${m.text}
            <div class="text-xs ${m.sender === "me" ? "" : "text-muted"}" style="margin-top:4px;opacity:0.7">${m.time}</div>
        </div>
    `,
    )
    .join("");

  messages.scrollTop = messages.scrollHeight;
}
function openChat(contactId) {
  const contacts = document.getElementById("chat-contacts");
  const chatWindow = document.getElementById("chat-window");
  const messages = document.getElementById("chat-messages");

  contacts.style.display = "none";
  chatWindow.style.display = "flex";

  messages.innerHTML = MOCK.chatMessages
    .map(
      (m) => `
        <div class="chat-msg ${m.sender === "me" ? "sent" : "received"}">
            ${m.text}
            <div class="text-xs ${m.sender === "me" ? "" : "text-muted"}" style="margin-top:4px;opacity:0.7">${m.time}</div>
        </div>
    `,
    )
    .join("");

  messages.scrollTop = messages.scrollHeight;
}

function sendChatMessage() {
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");
  if (!input?.value.trim()) return;

  const msg = document.createElement("div");
  msg.className = "chat-msg sent";
  msg.innerHTML = `${input.value}<div class="text-xs" style="margin-top:4px;opacity:0.7">${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>`;
  messages.appendChild(msg);

  input.value = "";
  messages.scrollTop = messages.scrollHeight;

  // Simulate reply
  setTimeout(() => {
    const reply = document.createElement("div");
    reply.className = "chat-msg received animate-in";
    reply.innerHTML = `Got it, I'll update you shortly! 👍<div class="text-xs text-muted" style="margin-top:4px;opacity:0.7">${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>`;
    messages.appendChild(reply);
    messages.scrollTop = messages.scrollHeight;
  }, 1500);
}

function addDemoLoginHelper() {
  const authCard = document.querySelector("#login-view");
  if (!authCard) return;

  const helper = document.createElement("div");
  helper.style.cssText =
    "margin-top:var(--space-lg);padding-top:var(--space-lg);border-top:1px solid var(--border)";
  helper.innerHTML = `
        <p class="text-xs text-muted text-center mb-md">Quick Demo Login:</p>
        <div class="flex flex-wrap gap-sm" style="justify-content:center">
            ${[
              "client",
              "contractor",
              "vendor",
              "architect",
              "supervisor",
              "admin",
            ]
              .map(
                (role) => `
                <button class="btn btn-sm btn-secondary" onclick="Auth.login('${role}')" style="text-transform:capitalize">${role === "admin" ? "🛡️" : role === "client" ? "🏠" : role === "contractor" ? "🔨" : role === "vendor" ? "🏪" : role === "architect" ? "📐" : "👷"} ${role}</button>
            `,
              )
              .join("")}
        </div>
    `;
  authCard.appendChild(helper);
}

// ========================================
// Toast Notification System
// ========================================
function showToast(message, type = "info", duration = 3500) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  const icons = { success: "✅", error: "❌", info: "ℹ️" };
  toast.innerHTML = `<span>${icons[type] || "ℹ️"}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "toastIn 0.3s ease reverse";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ========================================
// Splash Screen
// ========================================
window.addEventListener("load", () => {
  const splash = document.getElementById("splash-screen");
  if (splash) {
    setTimeout(() => {
      splash.classList.add("hide");
      setTimeout(() => splash.remove(), 500);
    }, 800);
  }
});

// ========================================
// Global Keyboard Shortcuts
// ========================================
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("notification-panel")?.classList.remove("open");
    document.getElementById("chat-panel")?.classList.remove("open");
    document.getElementById("sidebar")?.classList.remove("open");
    document.querySelector(".modal-overlay")?.remove();
  }
});

// ========================================
// Service Worker Registration (PWA-ready)
// ========================================
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}
