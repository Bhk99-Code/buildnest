// ========================================
// BuildNest — Projects Page
// ========================================

const ProjectsPage = {
    renderList() {
        return `
            <div class="page-header">
                <div>
                    <h1>My Projects</h1>
                    <p>Manage and track all your construction projects</p>
                </div>
                <div class="page-actions">
                    <button class="btn btn-primary" onclick="Router.navigate('create-project')">➕ New Project</button>
                </div>
            </div>
            ${Components.filterBar([
                { type: 'search', placeholder: 'Search projects...' },
                { type: 'select', options: ['All Types', 'Residential', 'Commercial', 'Renovation'] },
                { type: 'select', options: ['All Status', 'Active', 'Pending', 'Completed'] }
            ])}
            <div class="grid-auto stagger">
                ${MOCK.projects.map(p => Components.projectCard(p)).join('')}
            </div>`;
    },

    renderCreate() {
        return `
            <div class="page-header">
                <div>
                    <h1>Create New Project</h1>
                    <p>Fill in the details to post your construction project</p>
                </div>
            </div>
            <div class="create-project-form card">
                <div class="section-title">📋 Basic Information</div>
                <div class="form-group"><label>Project Title</label><input type="text" placeholder="e.g., 3BHK Luxury Villa"></div>
                <div class="form-row">
                    <div class="form-group"><label>Project Type</label><select><option>Residential</option><option>Commercial</option><option>Renovation</option><option>Industrial</option></select></div>
                    <div class="form-group"><label>Plot Size (sq ft)</label><input type="number" placeholder="e.g., 2400"></div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label>Number of Floors</label><input type="number" placeholder="e.g., 3" min="1" max="50"></div>
                    <div class="form-group"><label>Timeline</label><input type="text" placeholder="e.g., 14 months"></div>
                </div>

                <div class="section-title mt-xl">💰 Budget & Location</div>
                <div class="form-row">
                    <div class="form-group"><label>Minimum Budget (₹)</label><input type="number" placeholder="e.g., 5000000"></div>
                    <div class="form-group"><label>Maximum Budget (₹)</label><input type="number" placeholder="e.g., 10000000"></div>
                </div>
                <div class="form-group"><label>Location</label><input type="text" placeholder="e.g., Andheri West, Mumbai"></div>
                <div class="map-container mb-lg">
                    <div class="map-pin"></div>
                    <div style="position:absolute;bottom:16px;left:16px;z-index:1" class="text-xs text-muted">📍 Click to set location on map</div>
                </div>

                <div class="section-title mt-xl">📝 Details</div>
                <div class="form-group"><label>Description</label><textarea rows="4" placeholder="Describe your project requirements, preferred quality, special features..."></textarea></div>

                <div class="section-title mt-xl">📎 Attachments</div>
                <div class="file-upload-zone" id="project-upload">
                    <div class="upload-icon">📁</div>
                    <p>Drag & drop or <span class="link">browse</span> files</p>
                    <small>Upload drawings, photos, plans (PDF, JPG, PNG, DWG)</small>
                </div>

                <div class="flex gap-md mt-xl" style="justify-content:flex-end">
                    <button class="btn btn-secondary">Save as Draft</button>
                    <button class="btn btn-primary" onclick="alert('Project created successfully! Contractors in your area will be notified.')">🚀 Publish Project</button>
                </div>
            </div>`;
    },

    showDetail(projectId) {
        const project = MOCK.projects.find(p => p.id === projectId) || MOCK.projects[0];
        const container = document.getElementById('page-container');
        container.innerHTML = '<div class="animate-in">' + this.renderDetail(project) + '</div>';
    },

    renderDetail(project) {
        return `
            <div class="page-header">
                <div>
                    <button class="btn btn-ghost btn-sm mb-sm" onclick="Router.navigate('projects')">← Back to Projects</button>
                    <h1>${project.title}</h1>
                    <p>📍 ${project.location} · Created ${project.created}</p>
                </div>
                <div class="page-actions">
                    <span class="badge badge-${project.status === 'active' ? 'primary' : project.status === 'completed' ? 'success' : 'warning'}" style="font-size:0.82rem;padding:6px 16px">${project.status.toUpperCase()}</span>
                </div>
            </div>

            <div class="project-detail-header">
                <div class="project-detail-info">
                    <div class="tabs">
                        <button class="tab-btn active" onclick="ProjectsPage.switchTab(this, 'overview')">Overview</button>
                        <button class="tab-btn" onclick="ProjectsPage.switchTab(this, 'timeline')">Timeline</button>
                        <button class="tab-btn" onclick="ProjectsPage.switchTab(this, 'dpr')">DPR</button>
                        <button class="tab-btn" onclick="ProjectsPage.switchTab(this, 'payments')">Payments</button>
                    </div>

                    <div id="tab-overview">
                        <div class="card mb-lg">
                            <h4 class="mb-md">Project Details</h4>
                            <p class="mb-lg">${project.description}</p>
                            <div class="project-info-grid">
                                <div class="info-item"><div class="info-label">Type</div><div class="info-value">${project.type}</div></div>
                                <div class="info-item"><div class="info-label">Plot Size</div><div class="info-value">${project.plotSize}</div></div>
                                <div class="info-item"><div class="info-label">Floors</div><div class="info-value">${project.floors}</div></div>
                                <div class="info-item"><div class="info-label">Budget</div><div class="info-value">${project.budget}</div></div>
                                <div class="info-item"><div class="info-label">Timeline</div><div class="info-value">${project.timeline}</div></div>
                                <div class="info-item"><div class="info-label">Stage</div><div class="info-value">${project.stage}</div></div>
                            </div>
                        </div>
                        <div class="card">
                            <h4 class="mb-md">Progress</h4>
                            <div class="flex-between mb-sm">
                                <span class="text-sm">${project.stage}</span>
                                <span class="fw-700">${project.progress}%</span>
                            </div>
                            <div class="progress-bar"><div class="progress-fill" style="width:${project.progress}%"></div></div>
                        </div>
                    </div>

                    <div id="tab-timeline" style="display:none">
                        <div class="card">
                            <h4 class="mb-lg">Project Timeline</h4>
                            <div class="timeline">
                                <div class="timeline-item"><div class="timeline-dot completed"></div><div class="timeline-date">Dec 2025</div><div class="timeline-title">Project Started</div><div class="timeline-desc">Initial planning and approvals</div></div>
                                <div class="timeline-item"><div class="timeline-dot completed"></div><div class="timeline-date">Jan 2026</div><div class="timeline-title">Foundation Work</div><div class="timeline-desc">Excavation and PCC completed</div></div>
                                <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-date">Mar 2026</div><div class="timeline-title">Ground Floor Structure</div><div class="timeline-desc">Column, beam, and slab casting in progress</div></div>
                                <div class="timeline-item"><div class="timeline-dot pending"></div><div class="timeline-date">Jun 2026</div><div class="timeline-title">First Floor Structure</div><div class="timeline-desc">Upcoming</div></div>
                                <div class="timeline-item"><div class="timeline-dot pending"></div><div class="timeline-date">Sep 2026</div><div class="timeline-title">Finishing Work</div><div class="timeline-desc">Upcoming</div></div>
                                <div class="timeline-item"><div class="timeline-dot pending"></div><div class="timeline-date">Feb 2027</div><div class="timeline-title">Handover</div><div class="timeline-desc">Upcoming</div></div>
                            </div>
                        </div>
                    </div>

                    <div id="tab-dpr" style="display:none">
                        <h4 class="mb-lg">Daily Progress Reports</h4>
                        ${MOCK.dprReports.map(r => Components.dprCard(r)).join('')}
                    </div>

                    <div id="tab-payments" style="display:none">
                        <h4 class="mb-lg">Payment Milestones</h4>
                        ${MOCK.milestones.map((m, i) => Components.milestoneCard(m, i)).join('')}
                    </div>
                </div>

                <div class="project-detail-sidebar">
                    <div class="card mb-lg">
                        <h4 class="mb-md">Location</h4>
                        <div class="map-container" style="height:180px"><div class="map-pin"></div></div>
                        <div class="text-sm mt-sm">📍 ${project.location}</div>
                    </div>
                    <div class="card mb-lg">
                        <h4 class="mb-md">Contractor</h4>
                        <div class="flex gap-md" style="align-items:center">
                            <div class="user-avatar">AP</div>
                            <div><div class="fw-600">Amit Patel</div><div class="text-xs text-muted">Patel Constructions</div></div>
                        </div>
                        <div class="mt-md">
                            <span class="text-sm">⭐ 4.8 (47 reviews)</span>
                        </div>
                    </div>
                    <div class="card">
                        <h4 class="mb-md">Actions</h4>
                        <button class="btn btn-primary btn-full mb-sm" onclick="Router.navigate('tracking')">📍 Live Tracking</button>
                        <button class="btn btn-outline btn-full mb-sm" onclick="Router.navigate('agreements')">📝 View Agreement</button>
                        <button class="btn btn-outline btn-full" onclick="Router.navigate('payments')">💳 Payments</button>
                    </div>
                </div>
            </div>`;
    },

    switchTab(btn, tabId) {
        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        ['overview', 'timeline', 'dpr', 'payments'].forEach(id => {
            const el = document.getElementById('tab-' + id);
            if (el) el.style.display = id === tabId ? '' : 'none';
        });
    }
};
