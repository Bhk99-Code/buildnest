// ========================================
// BuildNest — Architect Services Module
// ========================================

const ArchitectPage = {
    renderFind() {
        return `
            <div class="page-header">
                <div>
                    <h1>Find Architects</h1>
                    <p>Browse professional architects and designers for your project</p>
                </div>
            </div>
            ${Components.filterBar([
                { type: 'search', placeholder: 'Search architects...' },
                { type: 'select', options: ['All Specialities', 'Modern Residential', 'Commercial', 'Sustainable Design', 'Interior Design'] },
                { type: 'select', options: ['All Locations', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai'] }
            ])}
            <div class="grid-auto stagger">
                ${MOCK.architects.map(a => `
                    <div class="project-card">
                        <div class="flex gap-md" style="align-items:center;margin-bottom:var(--space-md)">
                            <div class="user-avatar" style="width:56px;height:56px;font-size:1.1rem">${a.avatar}</div>
                            <div>
                                <div class="fw-600">${a.name}</div>
                                <div class="text-xs text-muted">${a.company}</div>
                                <div class="mt-sm"><span class="badge badge-primary">${a.speciality}</span></div>
                            </div>
                            ${a.verified ? '<span class="badge badge-success" style="margin-left:auto">✓ Verified</span>' : ''}
                        </div>
                        <div class="flex gap-sm mb-md">⭐ ${a.rating} (${a.reviews} reviews)</div>
                        <div class="text-sm text-muted mb-md">📍 ${a.location}</div>
                        <div class="mb-md">
                            <div class="text-xs text-muted mb-sm">Services:</div>
                            <div class="flex flex-wrap gap-sm">
                                ${a.portfolio.map(s => `<span class="badge badge-info">${s}</span>`).join('')}
                            </div>
                        </div>
                        <div class="project-card-footer">
                            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); showProfileModal('${a.name}')">View Portfolio</button>
                            <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); showToast('✅ Design request sent! The architect will contact you within 24 hours.', 'success')">Request Design</button>
                        </div>
                    </div>
                `).join('')}
            </div>`;
    },

    renderServices() {
        return `
            <div class="page-header">
                <div>
                    <h1>My Services</h1>
                    <p>Manage your design service offerings</p>
                </div>
                <button class="btn btn-primary">➕ Add Service</button>
            </div>
            <div class="grid-auto stagger">
                ${[
                    { name: 'Floor Plans', icon: '📐', desc: '2D floor plan design with dimensions and room layouts', price: '₹15,000 - ₹50,000', requests: 12 },
                    { name: 'Elevations', icon: '🏛️', desc: 'Front, rear, and side elevation designs', price: '₹20,000 - ₹60,000', requests: 8 },
                    { name: '3D Models', icon: '🎨', desc: 'Photorealistic 3D visualization of your project', price: '₹30,000 - ₹1,00,000', requests: 15 },
                    { name: 'Structural Drawings', icon: '📏', desc: 'Detailed structural design with RCC detailing', price: '₹25,000 - ₹75,000', requests: 6 },
                    { name: 'Interior Design', icon: '🛋️', desc: 'Complete interior design with material specification', price: '₹40,000 - ₹2,00,000', requests: 10 },
                    { name: 'Landscape Design', icon: '🌿', desc: 'Garden and outdoor space planning', price: '₹15,000 - ₹40,000', requests: 4 }
                ].map(s => `
                    <div class="card">
                        <div class="flex-between mb-md">
                            <div class="flex gap-md" style="align-items:center">
                                <span style="font-size:1.5rem">${s.icon}</span>
                                <h4>${s.name}</h4>
                            </div>
                            <span class="badge badge-primary">${s.requests} requests</span>
                        </div>
                        <p class="text-sm text-muted mb-md">${s.desc}</p>
                        <div class="fw-600 text-success mb-md">${s.price}</div>
                        <div class="flex gap-sm">
                            <button class="btn btn-outline btn-sm">Edit</button>
                            <button class="btn btn-ghost btn-sm">Disable</button>
                        </div>
                    </div>
                `).join('')}
            </div>`;
    },

    renderProjects() {
        return `
            <div class="page-header">
                <div>
                    <h1>Design Projects</h1>
                    <p>Active design projects and file sharing</p>
                </div>
            </div>
            <div class="tabs mb-lg">
                <button class="tab-btn active">Active (3)</button>
                <button class="tab-btn">In Review (2)</button>
                <button class="tab-btn">Completed (12)</button>
            </div>
            ${[
                { title: '3BHK Villa Floor Plans', client: 'Rajesh Kumar', type: 'Floor Plans', status: 'In Progress', revision: 3, dueIn: '5 days', progress: 65 },
                { title: 'Commercial Office Elevation', client: 'Mehta Enterprises', type: 'Elevations', status: 'Review', revision: 1, dueIn: '12 days', progress: 40 },
                { title: 'Farmhouse 3D Model', client: 'Rahul Desai', type: '3D Models', status: 'Started', revision: 0, dueIn: '20 days', progress: 15 }
            ].map(p => `
                <div class="card mb-md">
                    <div class="flex-between mb-md">
                        <div>
                            <h4>${p.title}</h4>
                            <div class="text-xs text-muted">Client: ${p.client} · Type: ${p.type}</div>
                        </div>
                        <span class="badge badge-${p.status === 'In Progress' ? 'primary' : p.status === 'Review' ? 'warning' : 'info'}">${p.status}</span>
                    </div>
                    <div class="flex-between mb-sm">
                        <span class="text-sm">Revision ${p.revision} · Due in ${p.dueIn}</span>
                        <span class="fw-600">${p.progress}%</span>
                    </div>
                    <div class="progress-bar mb-md"><div class="progress-fill" style="width:${p.progress}%"></div></div>
                    <div class="flex gap-sm">
                        <button class="btn btn-primary btn-sm">📎 Upload Files</button>
                        <button class="btn btn-outline btn-sm">📋 Revision History</button>
                        <button class="btn btn-ghost btn-sm">💬 Message Client</button>
                    </div>
                </div>
            `).join('')}`;
    },

    renderPortfolio() {
        return `
            <div class="page-header">
                <div>
                    <h1>My Portfolio</h1>
                    <p>Showcase your best design work</p>
                </div>
                <button class="btn btn-primary">➕ Add Work</button>
            </div>
            <div class="portfolio-grid stagger">
                ${['Modern Villa Design', 'Office Complex', 'Restaurant Interior', 'Farmhouse', 'Apartment Layout', 'Shopping Mall', 'School Building', 'Hospital Wing', 'Hotel Lobby'].map((name, i) => `
                    <div class="portfolio-item">
                        <div style="width:100%;height:100%;background:var(--gradient-${['primary','accent','warm'][i%3]});opacity:0.3"></div>
                        <div class="portfolio-overlay">
                            <div class="portfolio-label">${name}</div>
                        </div>
                    </div>
                `).join('')}
            </div>`;
    }
};
