// ========================================
// BuildNest — Dashboard Page
// ========================================

const DashboardPage = {
    render(role) {
        if (role === 'contractor') return this.renderContractor();
        if (role === 'vendor') return this.renderVendor();
        if (role === 'architect') return this.renderArchitect();
        if (role === 'supervisor') return this.renderSupervisor();
        return this.renderClient();
    },

    renderClient() {
        const user = MOCK.currentUser;
        const activeProjects = MOCK.projects.filter(p => p.status === 'active');
        return `
            <div class="dashboard-welcome">
                <h2>Welcome back, ${user?.name || 'User'} 👋</h2>
                <p>Here's an overview of your construction projects and activities.</p>
            </div>
            <div class="stats-grid stagger">
                ${Components.statCard('🏗️', activeProjects.length, 'Active Projects', 12, 'blue')}
                ${Components.statCard('💰', '₹1.2 Cr', 'Total Investment', 8, 'emerald')}
                ${Components.statCard('📋', MOCK.quotations.length, 'Quotations', 25, 'amber')}
                ${Components.statCard('📝', MOCK.dprReports.length, 'DPR Updates', 15, 'rose')}
            </div>
            <div class="dashboard-grid">
                <div>
                    <div class="dashboard-section">
                        <div class="section-header">
                            <h3>Active Projects</h3>
                            <button class="btn btn-outline btn-sm" onclick="Router.navigate('projects')">View All</button>
                        </div>
                        <div class="grid-auto stagger">
                            ${activeProjects.slice(0, 3).map(p => Components.projectCard(p)).join('')}
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Recent Activity</h3></div>
                        <div class="activity-list">
                            <div class="activity-item"><div class="activity-icon green">💰</div><div class="activity-content"><div class="activity-text">Payment of <strong>₹12,75,000</strong> released for Foundation milestone</div><div class="activity-time">1 hour ago</div></div></div>
                            <div class="activity-item"><div class="activity-icon blue">📝</div><div class="activity-content"><div class="activity-text">DPR uploaded for <strong>3BHK Luxury Villa</strong></div><div class="activity-time">2 hours ago</div></div></div>
                            <div class="activity-item"><div class="activity-icon amber">📋</div><div class="activity-content"><div class="activity-text">New quotation from <strong>Mohammed Khan</strong></div><div class="activity-time">3 hours ago</div></div></div>
                            <div class="activity-item"><div class="activity-icon rose">⚠️</div><div class="activity-content"><div class="activity-text">Timeline delay alert for <strong>Commercial Office</strong></div><div class="activity-time">5 hours ago</div></div></div>
                        </div>
                    </div>
                </div>
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Quick Actions</h3></div>
                        <div class="quick-actions">
                            <div class="quick-action" onclick="Router.navigate('create-project')"><div class="quick-action-icon">➕</div><div class="quick-action-label">New Project</div></div>
                            <div class="quick-action" onclick="Router.navigate('find-contractor')"><div class="quick-action-icon">🔨</div><div class="quick-action-label">Find Contractor</div></div>
                            <div class="quick-action" onclick="Router.navigate('estimation')"><div class="quick-action-icon">🧮</div><div class="quick-action-label">Cost Estimate</div></div>
                            <div class="quick-action" onclick="Router.navigate('vendor-shop')"><div class="quick-action-icon">🏪</div><div class="quick-action-label">Buy Materials</div></div>
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Payment Summary</h3></div>
                        <div class="card">
                            <div class="flex-between mb-md">
                                <span class="text-muted text-sm">Total Paid</span>
                                <span class="fw-700">₹38,25,000</span>
                            </div>
                            <div class="flex-between mb-md">
                                <span class="text-muted text-sm">In Escrow</span>
                                <span class="fw-700 text-warning">₹21,25,000</span>
                            </div>
                            <div class="flex-between mb-md">
                                <span class="text-muted text-sm">Remaining</span>
                                <span class="fw-700 text-danger">₹25,50,000</span>
                            </div>
                            <div class="progress-bar mt-md"><div class="progress-fill" style="width:45%"></div></div>
                            <div class="text-xs text-muted mt-sm">45% of total budget utilized</div>
                        </div>
                    </div>
                </div>
            </div>`;
    },

    renderContractor() {
        return `
            <div class="dashboard-welcome">
                <h2>Welcome back, ${MOCK.currentUser?.name} 🔨</h2>
                <p>Manage your projects, track leads, and grow your business.</p>
            </div>
            <div class="stats-grid stagger">
                ${Components.statCard('🔍', '12', 'New Leads', 18, 'blue')}
                ${Components.statCard('🏗️', '5', 'Active Projects', 5, 'emerald')}
                ${Components.statCard('💰', '₹45.8L', 'Monthly Revenue', 12, 'amber')}
                ${Components.statCard('⭐', '4.8', 'Avg Rating', 2, 'rose')}
            </div>
            <div class="dashboard-grid">
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Revenue Overview</h3><button class="btn btn-outline btn-sm">This Year</button></div>
                        <div class="chart-container">
                            ${Components.barChart([32, 45, 38, 52, 48, 55, 60, 58, 65, 70, 68, 75], ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])}
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Recent Leads</h3><button class="btn btn-outline btn-sm" onclick="Router.navigate('browse-projects')">Browse All</button></div>
                        <div class="activity-list">
                            ${MOCK.projects.filter(p => p.status !== 'completed').slice(0, 4).map(p => `
                                <div class="activity-item" style="cursor:pointer" onclick="Router.navigate('browse-projects')">
                                    <div class="activity-icon blue">🏗️</div>
                                    <div class="activity-content">
                                        <div class="activity-text"><strong>${p.title}</strong> — ${p.location}</div>
                                        <div class="activity-time">${p.budget} · ${p.type}</div>
                                    </div>
                                    <span class="badge badge-info">${p.type}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Quick Actions</h3></div>
                        <div class="quick-actions">
                            <div class="quick-action" onclick="Router.navigate('browse-projects')"><div class="quick-action-icon">🔍</div><div class="quick-action-label">Browse Projects</div></div>
                            <div class="quick-action" onclick="Router.navigate('dpr')"><div class="quick-action-icon">📝</div><div class="quick-action-label">Submit DPR</div></div>
                            <div class="quick-action" onclick="Router.navigate('material-tracking')"><div class="quick-action-icon">📦</div><div class="quick-action-label">Track Materials</div></div>
                            <div class="quick-action" onclick="Router.navigate('subscription')"><div class="quick-action-icon">💎</div><div class="quick-action-label">Subscription</div></div>
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Subscription</h3></div>
                        <div class="card" style="border-color:var(--primary)">
                            <div class="badge badge-primary mb-sm">Premium Plan</div>
                            <div class="fw-700">₹2,499<span class="text-muted fw-600">/month</span></div>
                            <div class="text-xs text-muted mt-sm">Renews on April 15, 2026</div>
                            <button class="btn btn-outline btn-sm mt-md btn-full" onclick="Router.navigate('subscription')">Manage</button>
                        </div>
                    </div>
                </div>
            </div>`;
    },

    renderVendor() {
        return `
            <div class="dashboard-welcome">
                <h2>Welcome back, ${MOCK.currentUser?.name} 🏪</h2>
                <p>Manage your product catalogue and orders.</p>
            </div>
            <div class="stats-grid stagger">
                ${Components.statCard('📦', '24', 'Products Listed', 8, 'blue')}
                ${Components.statCard('🛒', '18', 'Active Orders', 15, 'emerald')}
                ${Components.statCard('💰', '₹12.5L', 'Monthly Revenue', 20, 'amber')}
                ${Components.statCard('⭐', '4.6', 'Avg Rating', 3, 'rose')}
            </div>
            <div class="dashboard-grid">
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Recent Orders</h3><button class="btn btn-outline btn-sm" onclick="Router.navigate('orders')">View All</button></div>
                        <div class="activity-list">
                            <div class="activity-item"><div class="activity-icon green">📦</div><div class="activity-content"><div class="activity-text"><strong>100 bags Ultratech Cement</strong> — Amit Patel</div><div class="activity-time">₹38,000 · Today</div></div><span class="badge badge-warning">Processing</span></div>
                            <div class="activity-item"><div class="activity-icon blue">📦</div><div class="activity-content"><div class="activity-text"><strong>5 tons TMT Steel</strong> — Khan Builders</div><div class="activity-time">₹3,10,000 · Yesterday</div></div><span class="badge badge-success">Shipped</span></div>
                            <div class="activity-item"><div class="activity-icon amber">📦</div><div class="activity-content"><div class="activity-text"><strong>2000 AAC Blocks</strong> — Nair & Sons</div><div class="activity-time">₹1,10,000 · 2 days ago</div></div><span class="badge badge-success">Delivered</span></div>
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Sales Overview</h3></div>
                        <div class="chart-container">
                            ${Components.barChart([85, 92, 78, 95, 88, 102, 98, 110, 105, 115, 108, 120], ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])}
                        </div>
                    </div>
                </div>
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Quick Actions</h3></div>
                        <div class="quick-actions">
                            <div class="quick-action" onclick="Router.navigate('products')"><div class="quick-action-icon">📦</div><div class="quick-action-label">My Products</div></div>
                            <div class="quick-action" onclick="Router.navigate('orders')"><div class="quick-action-icon">🛒</div><div class="quick-action-label">Orders</div></div>
                            <div class="quick-action" onclick="Router.navigate('price-comparison')"><div class="quick-action-icon">📊</div><div class="quick-action-label">Price Compare</div></div>
                            <div class="quick-action" onclick="Router.navigate('reviews')"><div class="quick-action-icon">⭐</div><div class="quick-action-label">Reviews</div></div>
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Low Stock Alert</h3></div>
                        <div class="card">
                            <div class="activity-item" style="padding:var(--space-sm) 0;border:none"><div class="activity-icon rose">⚠️</div><div class="activity-content"><div class="activity-text">JSW Steel Wire</div><div class="activity-time">Only 80 tons left</div></div></div>
                            <div class="activity-item" style="padding:var(--space-sm) 0;border:none"><div class="activity-icon amber">⚠️</div><div class="activity-content"><div class="activity-text">Asian Paints Apex</div><div class="activity-time">Only 150 buckets left</div></div></div>
                        </div>
                    </div>
                </div>
            </div>`;
    },

    renderArchitect() {
        return `
            <div class="dashboard-welcome">
                <h2>Welcome back, ${MOCK.currentUser?.name} 📐</h2>
                <p>Manage your design projects and portfolio.</p>
            </div>
            <div class="stats-grid stagger">
                ${Components.statCard('📐', '8', 'Active Designs', 10, 'blue')}
                ${Components.statCard('🖼️', '45', 'Portfolio Items', 5, 'emerald')}
                ${Components.statCard('💰', '₹6.2L', 'Monthly Earnings', 15, 'amber')}
                ${Components.statCard('⭐', '4.9', 'Avg Rating', 1, 'rose')}
            </div>
            <div class="dashboard-grid">
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Active Design Projects</h3></div>
                        <div class="activity-list">
                            <div class="activity-item"><div class="activity-icon blue">📐</div><div class="activity-content"><div class="activity-text"><strong>3BHK Villa Floor Plans</strong> — Rajesh Kumar</div><div class="activity-time">Revision 3 · Due in 5 days</div></div><span class="badge badge-primary">In Progress</span></div>
                            <div class="activity-item"><div class="activity-icon green">📐</div><div class="activity-content"><div class="activity-text"><strong>Commercial Office Elevation</strong> — Mehta Enterprises</div><div class="activity-time">Revision 1 · Due in 12 days</div></div><span class="badge badge-warning">Review</span></div>
                            <div class="activity-item"><div class="activity-icon amber">📐</div><div class="activity-content"><div class="activity-text"><strong>Farmhouse 3D Model</strong> — Rahul Desai</div><div class="activity-time">Initial · Due in 20 days</div></div><span class="badge badge-info">Started</span></div>
                        </div>
                    </div>
                </div>
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Quick Actions</h3></div>
                        <div class="quick-actions">
                            <div class="quick-action" onclick="Router.navigate('portfolio')"><div class="quick-action-icon">🖼️</div><div class="quick-action-label">Portfolio</div></div>
                            <div class="quick-action" onclick="Router.navigate('my-services')"><div class="quick-action-icon">✏️</div><div class="quick-action-label">My Services</div></div>
                            <div class="quick-action" onclick="Router.navigate('design-projects')"><div class="quick-action-icon">📐</div><div class="quick-action-label">Projects</div></div>
                            <div class="quick-action" onclick="Router.navigate('reviews')"><div class="quick-action-icon">⭐</div><div class="quick-action-label">Reviews</div></div>
                        </div>
                    </div>
                </div>
            </div>`;
    },

    renderSupervisor() {
        return `
            <div class="dashboard-welcome">
                <h2>Welcome back, ${MOCK.currentUser?.name} 👷</h2>
                <p>Monitor your assigned sites and submit daily reports.</p>
            </div>
            <div class="stats-grid stagger">
                ${Components.statCard('🏗️', '3', 'Assigned Sites', 0, 'blue')}
                ${Components.statCard('📝', '28', 'DPR Submitted', 8, 'emerald')}
                ${Components.statCard('🔍', '15', 'Inspections', 12, 'amber')}
                ${Components.statCard('💰', '₹1.8L', 'Monthly Earnings', 5, 'rose')}
            </div>
            <div class="dashboard-grid">
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Assigned Sites</h3></div>
                        ${MOCK.projects.filter(p => p.status === 'active').slice(0, 3).map(p => Components.projectCard(p)).join('')}
                    </div>
                </div>
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Quick Actions</h3></div>
                        <div class="quick-actions">
                            <div class="quick-action" onclick="Router.navigate('dpr')"><div class="quick-action-icon">📝</div><div class="quick-action-label">Submit DPR</div></div>
                            <div class="quick-action" onclick="Router.navigate('inspections')"><div class="quick-action-icon">🔍</div><div class="quick-action-label">Inspections</div></div>
                            <div class="quick-action" onclick="Router.navigate('material-tracking')"><div class="quick-action-icon">📦</div><div class="quick-action-label">Materials</div></div>
                            <div class="quick-action" onclick="Router.navigate('tracking')"><div class="quick-action-icon">📍</div><div class="quick-action-label">Site Map</div></div>
                        </div>
                    </div>
                </div>
            </div>`;
    },

    initCharts() {
        // Animate chart bars
        document.querySelectorAll('.chart-bar').forEach((bar, i) => {
            const h = bar.style.height;
            bar.style.height = '0%';
            setTimeout(() => { bar.style.height = h; }, 100 + i * 50);
        });
    }
};
