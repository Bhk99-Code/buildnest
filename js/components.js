// ========================================
// BuildNest — Shared Components
// ========================================

const Components = {
    statCard(icon, value, label, change, type = 'blue') {
        return `
            <div class="stat-card ${type}">
                <div class="stat-icon">${icon}</div>
                <div class="stat-value">${value}</div>
                <div class="stat-label">${label}</div>
                ${change ? `<div class="stat-change ${change > 0 ? 'up' : 'down'}">${change > 0 ? '↑' : '↓'} ${Math.abs(change)}% from last month</div>` : ''}
            </div>`;
    },

    projectCard(project) {
        const statusColors = { active: 'badge-primary', completed: 'badge-success', pending: 'badge-warning' };
        return `
            <div class="project-card" onclick="ProjectsPage.showDetail('${project.id}')">
                <div class="project-card-header">
                    <div>
                        <div class="project-card-title">${project.title}</div>
                        <div class="project-card-location">📍 ${project.location}</div>
                    </div>
                    <span class="badge ${statusColors[project.status] || 'badge-info'}">${project.status}</span>
                </div>
                <div class="project-meta">
                    <div class="project-meta-item"><span class="project-meta-icon">📐</span> ${project.plotSize}</div>
                    <div class="project-meta-item"><span class="project-meta-icon">🏢</span> ${project.floors} Floor${project.floors > 1 ? 's' : ''}</div>
                    <div class="project-meta-item"><span class="project-meta-icon">📅</span> ${project.timeline}</div>
                </div>
                ${project.progress !== undefined ? `
                <div class="progress-bar"><div class="progress-fill ${project.progress === 100 ? 'green' : ''}" style="width:${project.progress}%"></div></div>
                <div class="text-xs text-muted mt-sm">${project.progress}% Complete — ${project.stage}</div>
                ` : ''}
                <div class="project-card-footer">
                    <span class="project-budget">${project.budget}</span>
                    <span class="badge badge-info">${project.type}</span>
                </div>
            </div>`;
    },

    contractorCard(contractor) {
        return `
            <div class="project-card">
                <div class="flex" style="gap:var(--space-md);align-items:center;margin-bottom:var(--space-md)">
                    <div class="user-avatar" style="width:48px;height:48px;font-size:1rem">${contractor.avatar}</div>
                    <div>
                        <div class="fw-600">${contractor.name}</div>
                        <div class="text-xs text-muted">${contractor.company}</div>
                    </div>
                    ${contractor.verified ? '<span class="badge badge-success" style="margin-left:auto">✓ Verified</span>' : ''}
                </div>
                <div class="project-meta">
                    <div class="project-meta-item">⭐ ${contractor.rating} (${contractor.reviews})</div>
                    <div class="project-meta-item">🏗️ ${contractor.projects} projects</div>
                    <div class="project-meta-item">📍 ${contractor.location}</div>
                </div>
                <div class="flex gap-sm mt-md">
                    <span class="badge badge-primary">${contractor.speciality}</span>
                    <span class="badge badge-info">${contractor.experience}</span>
                </div>
                <div class="project-card-footer">
                    <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); showProfileModal('${contractor.name}')">View Profile</button>
                    <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); document.getElementById('chat-panel')?.classList.add('open'); renderChatContacts(); showToast('Opening chat with ${contractor.name}...', 'info')">Send Message</button>
                </div>
            </div>`;
    },

    productCard(product) {
        return `
            <div class="product-card">
                <div class="product-image">${product.icon}</div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-category">${product.category} · ${product.vendor}</div>
                    <div class="product-price">${product.price}</div>
                    <div class="text-xs text-muted mt-sm">${product.stock} ${product.unit}s in stock</div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-sm btn-full">Add to Cart</button>
                </div>
            </div>`;
    },

    supervisorCard(supervisor) {
        return `
            <div class="supervisor-card">
                <div class="supervisor-avatar">${supervisor.avatar}</div>
                <div class="supervisor-name">${supervisor.name}</div>
                <div class="supervisor-location">📍 ${supervisor.location}</div>
                <div class="supervisor-exp">${supervisor.experience} · ${supervisor.speciality}</div>
                <div style="margin: var(--space-sm) 0">
                    <span class="star-rating">${'⭐'.repeat(Math.floor(supervisor.rating))}</span>
                    <span class="text-xs text-muted">${supervisor.rating} (${supervisor.reviews})</span>
                </div>
                <div class="text-xs text-muted mb-md">${supervisor.inspections} inspections completed</div>
                <span class="badge ${supervisor.available ? 'badge-success' : 'badge-danger'} mb-md">${supervisor.available ? 'Available' : 'Busy'}</span>
                <button class="btn btn-primary btn-sm btn-full mt-md" ${!supervisor.available ? 'disabled' : ''}>
                    ${supervisor.available ? 'Book Now' : 'Unavailable'}
                </button>
            </div>`;
    },

    reviewCard(review) {
        return `
            <div class="review-card">
                <div class="review-header">
                    <div class="review-user">
                        <div class="review-avatar">${review.reviewerAvatar}</div>
                        <div>
                            <div class="review-name">${review.reviewer}</div>
                            <div class="review-date">${review.date} · ${review.project}</div>
                        </div>
                    </div>
                    <div class="star-rating">${'⭐'.repeat(review.rating)}</div>
                </div>
                <p class="review-text">${review.text}</p>
            </div>`;
    },

    milestoneCard(milestone, index) {
        const statusClass = milestone.status === 'completed' ? 'done' : milestone.status === 'active' ? 'active' : 'pending';
        return `
            <div class="milestone-card">
                <div class="milestone-number ${statusClass}">${milestone.status === 'completed' ? '✓' : index + 1}</div>
                <div class="milestone-info">
                    <div class="milestone-title">${milestone.title}</div>
                    <div class="milestone-amount">${milestone.amount} (${milestone.percentage}%)</div>
                </div>
                <span class="badge badge-${milestone.status === 'completed' ? 'success' : milestone.status === 'active' ? 'primary' : 'warning'}">${milestone.status}</span>
                ${milestone.status === 'active' ? '<button class="btn btn-success btn-sm">Release</button>' : ''}
            </div>`;
    },

    dprCard(report) {
        return `
            <div class="dpr-card">
                <div class="flex-between">
                    <div class="dpr-date">📅 ${report.date}</div>
                    <span class="badge badge-success">Submitted</span>
                </div>
                <p class="mt-sm text-sm">${report.workDone}</p>
                <div class="dpr-summary">
                    <div class="dpr-stat"><div class="dpr-stat-value">${report.laborCount}</div><div class="dpr-stat-label">Workers</div></div>
                    <div class="dpr-stat"><div class="dpr-stat-value">${report.photos}</div><div class="dpr-stat-label">Photos</div></div>
                    <div class="dpr-stat"><div class="dpr-stat-value">${report.issues === 'None' ? '0' : '1'}</div><div class="dpr-stat-label">Issues</div></div>
                </div>
                <div class="text-xs text-muted mt-sm"><strong>Materials:</strong> ${report.materialUsed}</div>
                ${report.issues !== 'None' ? `<div class="text-xs text-warning mt-sm">⚠️ ${report.issues}</div>` : ''}
                <div class="dpr-photos">
                    ${Array(report.photos).fill(0).map(() => '<div class="dpr-photo">📷</div>').join('')}
                </div>
            </div>`;
    },

    barChart(data, labels, height = 200) {
        const max = Math.max(...data);
        return `
            <div class="chart-placeholder" style="height:${height}px">
                ${data.map((val, i) => `
                    <div class="chart-bar" style="height:${(val/max)*100}%" data-value="${val}">
                        <div class="chart-bar-label">${labels?.[i] || ''}</div>
                    </div>
                `).join('')}
            </div>`;
    },

    emptyState(icon, title, desc) {
        return `
            <div class="empty-state">
                <div class="empty-icon">${icon}</div>
                <h3>${title}</h3>
                <p>${desc}</p>
            </div>`;
    },

    filterBar(filters) {
        return `
            <div class="filter-bar">
                ${filters.map(f => {
                    if (f.type === 'search') return `<input type="text" placeholder="${f.placeholder || 'Search...'}" style="flex:1">`;
                    if (f.type === 'select') return `<select>${f.options.map(o => `<option>${o}</option>`).join('')}</select>`;
                    return '';
                }).join('')}
                <button class="btn btn-primary btn-sm">Apply</button>
            </div>`;
    }
};
