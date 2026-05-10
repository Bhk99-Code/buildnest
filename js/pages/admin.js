// ========================================
// BuildNest — Admin Panel
// ========================================

const AdminPage = {
    render() {
        const stats = MOCK.adminStats;
        return `
            <div class="page-header">
                <div>
                    <h1>🛡️ Admin Dashboard</h1>
                    <p>Platform overview and management</p>
                </div>
            </div>
            <div class="stats-grid stagger">
                ${Components.statCard('👥', stats.totalUsers.toLocaleString(), 'Total Users', 15, 'blue')}
                ${Components.statCard('🏗️', stats.activeProjects.toLocaleString(), 'Active Projects', 12, 'emerald')}
                ${Components.statCard('✅', stats.pendingVerifications, 'Pending Verifications', -8, 'amber')}
                ${Components.statCard('💰', stats.totalRevenue, 'Total Revenue', 22, 'rose')}
            </div>
            <div class="dashboard-grid">
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Platform Analytics</h3><button class="btn btn-outline btn-sm">This Month</button></div>
                        <div class="chart-container">
                            <div class="text-sm text-muted mb-md">User Registrations</div>
                            ${Components.barChart([120, 185, 210, 245, 280, 310, 340, 380, 420, 460, 490, 520], ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])}
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Recent Registrations</h3><button class="btn btn-outline btn-sm" onclick="Router.navigate('admin-users')">View All</button></div>
                        <div class="activity-list">
                            <div class="activity-item"><div class="activity-icon blue">👤</div><div class="activity-content"><div class="activity-text"><strong>Vikram Malhotra</strong> — Contractor</div><div class="activity-time">5 min ago · Mumbai</div></div><div class="flex gap-sm"><button class="btn btn-success btn-sm">✓</button><button class="btn btn-danger btn-sm">✕</button></div></div>
                            <div class="activity-item"><div class="activity-icon green">👤</div><div class="activity-content"><div class="activity-text"><strong>Kavita Rao</strong> — Architect</div><div class="activity-time">15 min ago · Bangalore</div></div><div class="flex gap-sm"><button class="btn btn-success btn-sm">✓</button><button class="btn btn-danger btn-sm">✕</button></div></div>
                            <div class="activity-item"><div class="activity-icon amber">👤</div><div class="activity-content"><div class="activity-text"><strong>Ravi Gupta</strong> — Vendor</div><div class="activity-time">1 hour ago · Delhi</div></div><div class="flex gap-sm"><button class="btn btn-success btn-sm">✓</button><button class="btn btn-danger btn-sm">✕</button></div></div>
                        </div>
                    </div>
                </div>
                <div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>Quick Actions</h3></div>
                        <div class="quick-actions">
                            <div class="quick-action" onclick="Router.navigate('admin-verification')"><div class="quick-action-icon">✅</div><div class="quick-action-label">Verify Users</div></div>
                            <div class="quick-action" onclick="Router.navigate('admin-disputes')"><div class="quick-action-icon">⚠️</div><div class="quick-action-label">Disputes (${stats.disputes})</div></div>
                            <div class="quick-action" onclick="Router.navigate('admin-payments')"><div class="quick-action-icon">💳</div><div class="quick-action-label">Payments</div></div>
                            <div class="quick-action" onclick="Router.navigate('admin-analytics')"><div class="quick-action-icon">📈</div><div class="quick-action-label">Analytics</div></div>
                        </div>
                    </div>
                    <div class="dashboard-section">
                        <div class="section-header"><h3>User Breakdown</h3></div>
                        <div class="card">
                            ${[
                                { role: 'Clients', count: 5420, color: 'var(--accent-blue)' },
                                { role: 'Contractors', count: 3850, color: 'var(--accent-emerald)' },
                                { role: 'Vendors', count: 1890, color: 'var(--accent-amber)' },
                                { role: 'Architects', count: 820, color: 'var(--accent-violet)' },
                                { role: 'Supervisors', count: 478, color: 'var(--accent-cyan)' }
                            ].map(r => `
                                <div class="flex-between mb-md">
                                    <span class="text-sm">${r.role}</span>
                                    <span class="fw-600">${r.count.toLocaleString()}</span>
                                </div>
                                <div class="progress-bar mb-md"><div class="progress-fill" style="width:${r.count/5420 * 100}%;background:${r.color}"></div></div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>`;
    },

    renderUsers() {
        const users = [
            { name: 'Rajesh Kumar', role: 'Client', city: 'Mumbai', joined: '2025-12-15', status: 'Active', verified: true },
            { name: 'Amit Patel', role: 'Contractor', city: 'Mumbai', joined: '2025-11-20', status: 'Active', verified: true },
            { name: 'Priya Sharma', role: 'Vendor', city: 'Delhi', joined: '2026-01-05', status: 'Active', verified: true },
            { name: 'Vikram Singh', role: 'Architect', city: 'Bangalore', joined: '2025-10-10', status: 'Active', verified: true },
            { name: 'Sunil Yadav', role: 'Contractor', city: 'Mumbai', joined: '2026-02-20', status: 'Pending', verified: false },
            { name: 'Neha Joshi', role: 'Client', city: 'Thane', joined: '2026-03-10', status: 'Active', verified: true },
            { name: 'Vikram Malhotra', role: 'Contractor', city: 'Mumbai', joined: '2026-03-25', status: 'Pending', verified: false }
        ];

        return `
            <div class="page-header">
                <div><h1>👥 User Management</h1><p>Manage all platform users</p></div>
            </div>
            ${Components.filterBar([
                { type: 'search', placeholder: 'Search users...' },
                { type: 'select', options: ['All Roles', 'Client', 'Contractor', 'Vendor', 'Architect', 'Supervisor'] },
                { type: 'select', options: ['All Status', 'Active', 'Pending', 'Suspended'] }
            ])}
            <div class="card" style="overflow-x:auto">
                <table class="data-table">
                    <thead><tr><th>User</th><th>Role</th><th>City</th><th>Joined</th><th>Verified</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                        ${users.map(u => `
                            <tr>
                                <td><div class="flex gap-sm" style="align-items:center"><div class="user-avatar" style="width:32px;height:32px;font-size:0.7rem">${u.name.split(' ').map(n=>n[0]).join('')}</div><strong>${u.name}</strong></div></td>
                                <td><span class="badge badge-info">${u.role}</span></td>
                                <td>${u.city}</td>
                                <td>${u.joined}</td>
                                <td>${u.verified ? '<span class="badge badge-success">Yes</span>' : '<span class="badge badge-warning">No</span>'}</td>
                                <td><span class="badge badge-${u.status === 'Active' ? 'success' : 'warning'}">${u.status}</span></td>
                                <td><div class="flex gap-sm"><button class="btn btn-ghost btn-sm">View</button>${!u.verified ? '<button class="btn btn-success btn-sm">Verify</button>' : ''}</div></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
    },

    renderProjects() {
        return `
            <div class="page-header">
                <div><h1>🏗️ Project Monitoring</h1><p>Monitor all platform projects</p></div>
            </div>
            ${Components.filterBar([
                { type: 'search', placeholder: 'Search projects...' },
                { type: 'select', options: ['All Status', 'Active', 'Pending', 'Completed', 'Disputed'] },
                { type: 'select', options: ['All Cities', 'Mumbai', 'Delhi', 'Bangalore', 'Pune'] }
            ])}
            <div class="card" style="overflow-x:auto">
                <table class="data-table">
                    <thead><tr><th>Project</th><th>Client</th><th>Contractor</th><th>Budget</th><th>Progress</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                        ${MOCK.projects.map(p => `
                            <tr>
                                <td><strong>${p.title}</strong><div class="text-xs text-muted">${p.location}</div></td>
                                <td>${p.client}</td>
                                <td>Amit Patel</td>
                                <td class="fw-600">${p.budget}</td>
                                <td><div class="progress-bar" style="width:80px"><div class="progress-fill" style="width:${p.progress}%"></div></div><span class="text-xs">${p.progress}%</span></td>
                                <td><span class="badge badge-${p.status === 'active' ? 'primary' : p.status === 'completed' ? 'success' : 'warning'}">${p.status}</span></td>
                                <td><button class="btn btn-ghost btn-sm">View</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
    },

    renderVerification() {
        const pending = [
            { name: 'Vikram Malhotra', role: 'Contractor', city: 'Mumbai', doc: 'Aadhaar Card', submitted: '2026-03-25' },
            { name: 'Kavita Rao', role: 'Architect', city: 'Bangalore', doc: 'PAN Card', submitted: '2026-03-25' },
            { name: 'Ravi Gupta', role: 'Vendor', city: 'Delhi', doc: 'GST Certificate', submitted: '2026-03-24' },
            { name: 'Sunita Devi', role: 'Supervisor', city: 'Pune', doc: 'Aadhaar Card', submitted: '2026-03-24' }
        ];

        return `
            <div class="page-header">
                <div><h1>✅ User Verification</h1><p>${pending.length} users pending verification</p></div>
            </div>
            ${pending.map(u => `
                <div class="card mb-md">
                    <div class="verification-item" style="border:none;padding:0">
                        <div class="verification-avatar">${u.name.split(' ').map(n=>n[0]).join('')}</div>
                        <div class="verification-info">
                            <div class="verification-name">${u.name}</div>
                            <div class="verification-role">${u.role} · ${u.city} · Submitted: ${u.submitted}</div>
                            <div class="mt-sm"><span class="badge badge-info">📄 ${u.doc}</span></div>
                        </div>
                        <div class="verification-actions">
                            <button class="btn btn-ghost btn-sm">View Document</button>
                            <button class="btn btn-success btn-sm">✓ Approve</button>
                            <button class="btn btn-danger btn-sm">✕ Reject</button>
                        </div>
                    </div>
                </div>
            `).join('')}`;
    },

    renderPayments() {
        return `
            <div class="page-header">
                <div><h1>💳 Payment Monitoring</h1><p>Track all platform transactions</p></div>
            </div>
            <div class="stats-grid stagger mb-xl">
                ${Components.statCard('💰', '₹8.2 Cr', 'Total Volume', 22, 'blue')}
                ${Components.statCard('🔒', '₹1.8 Cr', 'In Escrow', 5, 'amber')}
                ${Components.statCard('✅', '₹6.1 Cr', 'Released', 18, 'emerald')}
                ${Components.statCard('💎', '₹24.5L', 'Platform Fee', 30, 'rose')}
            </div>
            <div class="card" style="overflow-x:auto">
                <table class="data-table">
                    <thead><tr><th>Transaction</th><th>From</th><th>To</th><th>Amount</th><th>Project</th><th>Date</th><th>Status</th></tr></thead>
                    <tbody>
                        <tr><td>TXN-00458</td><td>Rajesh Kumar</td><td>Amit Patel</td><td class="fw-600">₹12,75,000</td><td>3BHK Villa</td><td>2026-03-20</td><td><span class="badge badge-success">Released</span></td></tr>
                        <tr><td>TXN-00457</td><td>Rajesh Kumar</td><td>Escrow</td><td class="fw-600">₹21,25,000</td><td>3BHK Villa</td><td>2026-03-18</td><td><span class="badge badge-warning">Held</span></td></tr>
                        <tr><td>TXN-00456</td><td>Mehta Ent.</td><td>Khan Builders</td><td class="fw-600">₹45,00,000</td><td>Office Space</td><td>2026-03-15</td><td><span class="badge badge-success">Released</span></td></tr>
                        <tr><td>TXN-00455</td><td>Rahul Desai</td><td>Deepak Nair</td><td class="fw-600">₹20,25,000</td><td>Farmhouse</td><td>2026-03-10</td><td><span class="badge badge-success">Released</span></td></tr>
                    </tbody>
                </table>
            </div>`;
    },

    renderDisputes() {
        const disputes = [
            { id: 'DIS-001', project: '2BHK Renovation', client: 'Sanjay Verma', contractor: 'Sunil Yadav', issue: 'Quality of plastering work below standard', date: '2026-03-20', status: 'Open', priority: 'High' },
            { id: 'DIS-002', project: 'Shop Interior', client: 'Rina Patel', contractor: 'Amit Patel', issue: 'Timeline exceeded by 3 weeks', date: '2026-03-15', status: 'Under Review', priority: 'Medium' },
            { id: 'DIS-003', project: 'Warehouse Floor', client: 'Gupta Industries', contractor: 'Khan Builders', issue: 'Material quality dispute', date: '2026-03-10', status: 'Resolved', priority: 'Low' }
        ];

        return `
            <div class="page-header">
                <div><h1>⚠️ Dispute Resolution</h1><p>${disputes.filter(d=>d.status !== 'Resolved').length} active disputes</p></div>
            </div>
            ${disputes.map(d => `
                <div class="card mb-md">
                    <div class="flex-between mb-md">
                        <div>
                            <span class="text-xs text-muted">${d.id} · ${d.date}</span>
                            <h4 class="mt-sm">${d.project}</h4>
                            <div class="text-sm text-muted">${d.client} vs ${d.contractor}</div>
                        </div>
                        <div class="text-right">
                            <span class="badge badge-${d.priority === 'High' ? 'danger' : d.priority === 'Medium' ? 'warning' : 'info'} mb-sm">${d.priority}</span>
                            <span class="badge badge-${d.status === 'Resolved' ? 'success' : d.status === 'Open' ? 'danger' : 'warning'}">${d.status}</span>
                        </div>
                    </div>
                    <p class="text-sm mb-md">${d.issue}</p>
                    ${d.status !== 'Resolved' ? `
                    <div class="flex gap-sm">
                        <button class="btn btn-primary btn-sm">Investigate</button>
                        <button class="btn btn-outline btn-sm">Contact Parties</button>
                        <button class="btn btn-success btn-sm">Mark Resolved</button>
                    </div>` : ''}
                </div>
            `).join('')}`;
    },

    renderAnalytics() {
        return `
            <div class="page-header">
                <div><h1>📈 Platform Analytics</h1><p>Detailed platform performance metrics</p></div>
            </div>
            <div class="stats-grid stagger mb-xl">
                ${Components.statCard('👥', '12,458', 'Total Users', 15, 'blue')}
                ${Components.statCard('🏗️', '3,421', 'Total Projects', 12, 'emerald')}
                ${Components.statCard('💰', '₹8.2 Cr', 'GMV', 22, 'amber')}
                ${Components.statCard('⭐', '4.6', 'Avg Satisfaction', 3, 'rose')}
            </div>
            <div class="grid-2">
                <div class="chart-container">
                    <h4 class="mb-md">User Growth</h4>
                    ${Components.barChart([800, 1200, 1800, 2400, 3200, 4100, 5200, 6400, 7800, 9200, 10800, 12458], ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])}
                </div>
                <div class="chart-container">
                    <h4 class="mb-md">Revenue Growth (₹ Lakhs)</h4>
                    ${Components.barChart([45, 62, 78, 95, 120, 145, 180, 210, 250, 290, 340, 380], ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])}
                </div>
            </div>
            <div class="grid-2 mt-xl">
                <div class="card">
                    <h4 class="mb-md">Top Cities</h4>
                    ${[
                        { city: 'Mumbai', projects: 1245, pct: 100 },
                        { city: 'Delhi', projects: 890, pct: 71 },
                        { city: 'Bangalore', projects: 654, pct: 52 },
                        { city: 'Pune', projects: 432, pct: 34 },
                        { city: 'Hyderabad', projects: 200, pct: 16 }
                    ].map(c => `
                        <div class="flex-between mb-sm"><span class="text-sm">${c.city}</span><span class="fw-600">${c.projects}</span></div>
                        <div class="progress-bar mb-md"><div class="progress-fill" style="width:${c.pct}%"></div></div>
                    `).join('')}
                </div>
                <div class="card">
                    <h4 class="mb-md">Project Categories</h4>
                    ${[
                        { type: 'Residential', count: 2180, color: 'var(--accent-blue)', pct: 100 },
                        { type: 'Commercial', count: 680, color: 'var(--accent-emerald)', pct: 31 },
                        { type: 'Renovation', count: 420, color: 'var(--accent-amber)', pct: 19 },
                        { type: 'Industrial', count: 141, color: 'var(--accent-rose)', pct: 6 }
                    ].map(c => `
                        <div class="flex-between mb-sm"><span class="text-sm">${c.type}</span><span class="fw-600">${c.count}</span></div>
                        <div class="progress-bar mb-md"><div class="progress-fill" style="width:${c.pct}%;background:${c.color}"></div></div>
                    `).join('')}
                </div>
            </div>`;
    }
};
