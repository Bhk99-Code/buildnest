// ========================================
// BuildNest — DPR (Daily Progress Report) System
// ========================================

const DPRPage = {
    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>📝 Daily Progress Reports</h1>
                    <p>Track and submit daily construction progress</p>
                </div>
                <button class="btn btn-primary" onclick="DPRPage.showForm()">➕ New Report</button>
            </div>
            <div id="dpr-content">
                <div class="tabs mb-lg">
                    <button class="tab-btn active">All Reports</button>
                    <button class="tab-btn">This Week</button>
                    <button class="tab-btn">This Month</button>
                </div>
                <div class="stagger">
                    ${MOCK.dprReports.map(r => Components.dprCard(r)).join('')}
                </div>
            </div>`;
    },

    showForm() {
        document.getElementById('dpr-content').innerHTML = `
            <div class="card animate-in">
                <h3 class="mb-lg">Submit Daily Progress Report</h3>
                <div class="form-row">
                    <div class="form-group"><label>Date</label><input type="date" value="2026-03-25"></div>
                    <div class="form-group"><label>Project</label><select>${MOCK.projects.filter(p=>p.status==='active').map(p => `<option>${p.title}</option>`).join('')}</select></div>
                </div>
                <div class="form-group"><label>Work Completed Today</label><textarea rows="4" placeholder="Describe the work completed today in detail..."></textarea></div>
                <div class="form-row">
                    <div class="form-group"><label>Labor Count</label><input type="number" placeholder="e.g., 18" min="0"></div>
                    <div class="form-group"><label>Working Hours</label><input type="number" placeholder="e.g., 8" min="1" max="24"></div>
                </div>

                <div style="margin:var(--space-lg) 0;border-top:1px solid var(--border);padding-top:var(--space-lg)">
                    <h4 class="mb-md">Materials Used</h4>
                    <div class="form-row">
                        <div class="form-group"><label>Cement (bags)</label><input type="number" placeholder="0"></div>
                        <div class="form-group"><label>Steel (tons)</label><input type="number" placeholder="0" step="0.1"></div>
                    </div>
                    <div class="form-row">
                        <div class="form-group"><label>Bricks (pieces)</label><input type="number" placeholder="0"></div>
                        <div class="form-group"><label>Sand (tons)</label><input type="number" placeholder="0" step="0.1"></div>
                    </div>
                    <div class="form-group"><label>Other Materials</label><input type="text" placeholder="e.g., Plywood 50 sheets, Binding wire 20kg"></div>
                </div>

                <div class="form-group">
                    <label>Issues / Concerns</label>
                    <textarea rows="2" placeholder="Any issues, delays, or concerns..."></textarea>
                </div>

                <div class="form-group">
                    <label>Photos</label>
                    <div class="file-upload-zone">
                        <div class="upload-icon">📷</div>
                        <p>Upload site photos — <span class="link">browse</span></p>
                        <small>JPG, PNG (Max 10MB each, up to 10 photos)</small>
                    </div>
                </div>

                <div class="flex gap-md mt-lg" style="justify-content:flex-end">
                    <button class="btn btn-secondary" onclick="Router.navigate('dpr')">Cancel</button>
                    <button class="btn btn-primary" onclick="alert('DPR submitted successfully!'); Router.navigate('dpr')">📤 Submit Report</button>
                </div>
            </div>`;
    }
};
