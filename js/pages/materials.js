// ========================================
// BuildNest — Material Tracking System
// ========================================

const MaterialsPage = {
    render() {
        const mats = MOCK.materials;
        return `
            <div class="page-header">
                <div>
                    <h1>📦 Material Tracking</h1>
                    <p>Monitor material consumption and inventory</p>
                </div>
            </div>
            <div class="material-grid stagger">
                ${Object.entries(mats).map(([key, m]) => `
                    <div class="material-card">
                        <div class="flex-between">
                            <div>
                                <div class="material-icon">${m.icon}</div>
                                <div class="material-name">${key.charAt(0).toUpperCase() + key.slice(1)}</div>
                            </div>
                            <span class="badge badge-${m.remaining/m.total < 0.3 ? 'danger' : 'success'}">${Math.round(m.remaining/m.total*100)}% left</span>
                        </div>
                        <div class="material-stats mt-md">
                            <div><div class="material-stat-value">${m.total.toLocaleString()}</div><div class="material-stat-label">Total (${m.unit})</div></div>
                            <div><div class="material-stat-value">${m.used.toLocaleString()}</div><div class="material-stat-label">Used</div></div>
                        </div>
                        <div class="mt-md">
                            <div class="progress-bar"><div class="progress-fill ${m.remaining/m.total < 0.3 ? 'warm' : 'green'}" style="width:${(m.used/m.total)*100}%"></div></div>
                            <div class="text-xs text-muted mt-sm">${m.remaining.toLocaleString()} ${m.unit} remaining</div>
                        </div>
                        <div class="mt-md">
                            <div class="text-xs text-muted mb-sm">Daily Consumption (last 8 days)</div>
                            <div class="chart-placeholder" style="height:60px;padding:0">
                                ${m.trend.map(v => {
                                    const max = Math.max(...m.trend);
                                    return `<div class="chart-bar" style="height:${(v/max)*100}%;background:var(--gradient-accent)"></div>`;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <!-- Consumption Logs Table -->
            <div class="card mt-xl" style="overflow-x:auto">
                <h3 class="mb-lg">📋 Consumption Logs</h3>
                <table class="data-table">
                    <thead>
                        <tr><th>Date</th><th>Material</th><th>Quantity</th><th>Project</th><th>Logged By</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>2026-03-24</td><td>🏗️ Cement</td><td>40 bags</td><td>3BHK Luxury Villa</td><td>Amit Patel</td></tr>
                        <tr><td>2026-03-24</td><td>🔩 Steel</td><td>2 tons</td><td>3BHK Luxury Villa</td><td>Amit Patel</td></tr>
                        <tr><td>2026-03-24</td><td>⏳ Sand</td><td>5 tons</td><td>3BHK Luxury Villa</td><td>Amit Patel</td></tr>
                        <tr><td>2026-03-23</td><td>🔩 Steel</td><td>3 tons</td><td>3BHK Luxury Villa</td><td>Amit Patel</td></tr>
                        <tr><td>2026-03-23</td><td>🧱 Bricks</td><td>1500 pcs</td><td>Warehouse Construction</td><td>Mohammed Khan</td></tr>
                        <tr><td>2026-03-22</td><td>🏗️ Cement</td><td>25 bags</td><td>3BHK Luxury Villa</td><td>Amit Patel</td></tr>
                    </tbody>
                </table>
            </div>`;
    },

    init() {
        setTimeout(() => {
            document.querySelectorAll('.material-card .chart-bar').forEach((bar, i) => {
                const h = bar.style.height;
                bar.style.height = '0%';
                setTimeout(() => { bar.style.height = h; }, i * 40);
            });
        }, 200);
    }
};
