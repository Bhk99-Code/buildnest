// ========================================
// BuildNest — Live Project Tracking
// ========================================

const TrackingPage = {
    render() {
        const project = MOCK.projects[0];
        const stages = [
            { name: 'Planning', status: 'completed' },
            { name: 'Approvals', status: 'completed' },
            { name: 'Foundation', status: 'completed' },
            { name: 'Plinth', status: 'current' },
            { name: 'Superstructure', status: '' },
            { name: 'MEP', status: '' },
            { name: 'Finishing', status: '' },
            { name: 'Handover', status: '' }
        ];

        return `
            <div class="page-header">
                <div>
                    <h1>📍 Live Project Tracking</h1>
                    <p>Real-time monitoring of your construction project</p>
                </div>
                <div class="page-actions">
                    <select style="padding:8px 12px;background:var(--bg-tertiary);border:1px solid var(--border);border-radius:var(--radius-md);color:var(--text-primary);font-size:0.85rem" class="mr-sm">
                        ${MOCK.projects.filter(p=>p.status==='active').map(p => `<option>${p.title}</option>`).join('')}
                    </select>
                </div>
            </div>

            <!-- Progress Overview -->
            <div class="card mb-xl">
                <div class="flex-between mb-lg">
                    <h3>Overall Progress</h3>
                    <span class="badge badge-primary" style="font-size:0.88rem;padding:6px 16px">${project.progress}% Complete</span>
                </div>
                <div class="progress-bar" style="height:10px"><div class="progress-fill" style="width:${project.progress}%"></div></div>

                <!-- Stage Tracking -->
                <div class="tracking-stages">
                    ${stages.map(s => `
                        <div class="tracking-stage ${s.status}">
                            <div class="stage-dot"></div>
                            <div class="stage-label">${s.name}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="grid-2">
                <!-- Live Map -->
                <div class="card">
                    <h3 class="mb-md">🗺️ Site Location</h3>
                    <div class="map-container" style="height:280px">
                        <div class="map-pin"></div>
                        <div style="position:absolute;bottom:12px;left:12px;z-index:1;background:var(--bg-secondary);padding:6px 12px;border-radius:var(--radius-md);font-size:0.78rem">
                            📍 ${project.location}
                        </div>
                        <div style="position:absolute;top:12px;right:12px;z-index:1;background:var(--bg-secondary);padding:6px 12px;border-radius:var(--radius-md);font-size:0.78rem">
                            🟢 Active
                        </div>
                    </div>
                    <div class="mt-md grid-2" style="gap:var(--space-sm)">
                        <div class="info-item"><div class="info-label">Last Visit</div><div class="info-value">Today, 9:30 AM</div></div>
                        <div class="info-item"><div class="info-label">Total Visits</div><div class="info-value">156</div></div>
                    </div>
                </div>

                <!-- Delay Alerts -->
                <div>
                    <div class="card mb-lg">
                        <h3 class="mb-md">⚠️ Alerts</h3>
                        <div class="activity-list">
                            <div class="activity-item"><div class="activity-icon amber">⚠️</div><div class="activity-content"><div class="activity-text"><strong>2 days delay</strong> in plinth beam casting</div><div class="activity-time">Due to rain on Mar 22-23</div></div></div>
                            <div class="activity-item"><div class="activity-icon rose">🚨</div><div class="activity-content"><div class="activity-text"><strong>Material shortage</strong> — Steel delivery pending</div><div class="activity-time">Expected delivery: Mar 26</div></div></div>
                            <div class="activity-item"><div class="activity-icon green">✅</div><div class="activity-content"><div class="activity-text"><strong>Foundation inspection</strong> passed</div><div class="activity-time">Approved by Suresh Reddy</div></div></div>
                        </div>
                    </div>
                    <div class="card">
                        <h3 class="mb-md">📊 Weekly Progress</h3>
                        <div class="chart-container">
                            ${Components.barChart([8, 12, 15, 5, 14, 18, 10], ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], 140)}
                        </div>
                        <div class="text-xs text-muted text-center mt-md">Workers on site per day</div>
                    </div>
                </div>
            </div>

            <!-- Visual Timeline -->
            <div class="card mt-xl">
                <h3 class="mb-lg">📅 Visual Timeline</h3>
                <div class="timeline">
                    <div class="timeline-item"><div class="timeline-dot completed"></div><div class="timeline-date">Dec 15, 2025</div><div class="timeline-title">Project Initiated</div><div class="timeline-desc">Contract signed, initial deposit received</div></div>
                    <div class="timeline-item"><div class="timeline-dot completed"></div><div class="timeline-date">Jan 10, 2026</div><div class="timeline-title">Excavation Completed</div><div class="timeline-desc">Site clearing and excavation for foundation</div></div>
                    <div class="timeline-item"><div class="timeline-dot completed"></div><div class="timeline-date">Feb 5, 2026</div><div class="timeline-title">Foundation Completed</div><div class="timeline-desc">PCC, footing, and column upto plinth level</div></div>
                    <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-date">Mar 25, 2026 (Current)</div><div class="timeline-title">Plinth Beam In Progress</div><div class="timeline-desc">Plinth beam casting, backfilling ongoing</div></div>
                    <div class="timeline-item"><div class="timeline-dot pending"></div><div class="timeline-date">May 2026 (Expected)</div><div class="timeline-title">Ground Floor Slab</div><div class="timeline-desc">Column, beam, and slab for ground floor</div></div>
                    <div class="timeline-item"><div class="timeline-dot pending"></div><div class="timeline-date">Feb 2027 (Expected)</div><div class="timeline-title">Project Handover</div><div class="timeline-desc">Final inspection and handover</div></div>
                </div>
            </div>`;
    },

    init() {
        setTimeout(() => {
            document.querySelectorAll('.chart-bar').forEach((bar, i) => {
                const h = bar.style.height;
                bar.style.height = '0%';
                setTimeout(() => { bar.style.height = h; }, 100 + i * 60);
            });
        }, 200);
    }
};
