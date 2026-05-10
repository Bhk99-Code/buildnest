// ========================================
// BuildNest — Agreement Generation System
// ========================================

const AgreementPage = {
    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>📝 Agreements</h1>
                    <p>Generate and manage construction agreements</p>
                </div>
                <button class="btn btn-primary" onclick="AgreementPage.showGenerator()">➕ New Agreement</button>
            </div>
            <div class="tabs mb-lg">
                <button class="tab-btn active">Active (2)</button>
                <button class="tab-btn">Draft (1)</button>
                <button class="tab-btn">Completed (5)</button>
            </div>
            <div id="agreement-content">
                ${this.renderList()}
            </div>`;
    },

    renderList() {
        const agreements = [
            { id: 'AGR-001', project: '3BHK Luxury Villa', party: 'Amit Patel', date: '2026-01-15', value: '₹78,50,000', status: 'Active', signed: true },
            { id: 'AGR-002', project: 'Farmhouse Construction', party: 'Deepak Nair', date: '2025-10-20', value: '₹1,35,00,000', status: 'Active', signed: true },
            { id: 'AGR-003', project: '2BHK Apartment Interior', party: 'Pending', date: '2026-03-15', value: 'TBD', status: 'Draft', signed: false }
        ];

        return `
            <div class="card" style="overflow-x:auto">
                <table class="data-table">
                    <thead><tr><th>Agreement</th><th>Project</th><th>Party</th><th>Value</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                        ${agreements.map(a => `
                            <tr>
                                <td class="fw-600">${a.id}</td>
                                <td>${a.project}</td>
                                <td>${a.party}</td>
                                <td class="fw-600">${a.value}</td>
                                <td>${a.date}</td>
                                <td><span class="badge badge-${a.status === 'Active' ? 'success' : 'warning'}">${a.status}</span></td>
                                <td>
                                    <div class="flex gap-sm">
                                        <button class="btn btn-ghost btn-sm" onclick="AgreementPage.showPreview()">View</button>
                                        <button class="btn btn-ghost btn-sm">📋 Download</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
    },

    showGenerator() {
        document.getElementById('agreement-content').innerHTML = `
            <div class="card animate-in">
                <h3 class="mb-lg">Generate New Agreement</h3>
                <div class="form-row">
                    <div class="form-group"><label>Select Project</label><select>${MOCK.projects.map(p => `<option>${p.title}</option>`).join('')}</select></div>
                    <div class="form-group"><label>Contractor / Party</label><select>${MOCK.contractors.map(c => `<option>${c.name} — ${c.company}</option>`).join('')}</select></div>
                </div>
                <div class="form-group"><label>Agreement Template</label><select><option>Standard Construction Agreement</option><option>Renovation Agreement</option><option>Interior Design Agreement</option><option>Custom Agreement</option></select></div>
                <div class="form-group"><label>Scope of Work</label><textarea rows="4" placeholder="Describe the scope of work...">Complete construction of 3BHK Luxury Villa including foundation, superstructure, finishing, electrical, plumbing, and painting work as per approved drawings and specifications.</textarea></div>
                <div class="form-row">
                    <div class="form-group"><label>Agreement Value (₹)</label><input type="text" value="78,50,000"></div>
                    <div class="form-group"><label>Timeline</label><input type="text" value="12 months"></div>
                </div>
                <div class="form-group"><label>Payment Terms</label><textarea rows="3" placeholder="Describe payment schedule...">Payment will be released in milestones as per the following schedule: Foundation (15%), Ground Floor (25%), First Floor (20%), Roof (10%), MEP (15%), Finishing (15%).</textarea></div>
                <div class="form-row">
                    <div class="form-group"><label>Start Date</label><input type="date" value="2026-04-01"></div>
                    <div class="form-group"><label>End Date</label><input type="date" value="2027-03-31"></div>
                </div>
                <div class="flex gap-md mt-lg" style="justify-content:flex-end">
                    <button class="btn btn-secondary" onclick="AgreementPage.showPreview()">Preview</button>
                    <button class="btn btn-primary">📄 Generate Agreement</button>
                </div>
            </div>`;
    },

    showPreview() {
        document.getElementById('agreement-content').innerHTML = `
            <div class="animate-in">
                <button class="btn btn-ghost btn-sm mb-lg" onclick="Router.navigate('agreements')">← Back</button>
                <div class="agreement-preview">
                    <h2>CONSTRUCTION AGREEMENT</h2>
                    <p class="text-center text-muted mb-lg">Agreement No: AGR-001 | Date: January 15, 2026</p>
                    
                    <div class="agreement-section">
                        <h4>1. Parties</h4>
                        <div class="agreement-field"><span class="label">Client (First Party):</span><span class="value">Rajesh Kumar</span></div>
                        <div class="agreement-field"><span class="label">Contractor (Second Party):</span><span class="value">Amit Patel, Patel Constructions</span></div>
                    </div>

                    <div class="agreement-section">
                        <h4>2. Project Details</h4>
                        <div class="agreement-field"><span class="label">Project:</span><span class="value">3BHK Luxury Villa</span></div>
                        <div class="agreement-field"><span class="label">Location:</span><span class="value">Andheri West, Mumbai</span></div>
                        <div class="agreement-field"><span class="label">Plot Size:</span><span class="value">2400 sq ft</span></div>
                        <div class="agreement-field"><span class="label">Floors:</span><span class="value">3</span></div>
                    </div>

                    <div class="agreement-section">
                        <h4>3. Scope of Work</h4>
                        <p>Complete construction of 3BHK Luxury Villa including foundation, superstructure, finishing, electrical, plumbing, and painting work as per approved drawings and specifications.</p>
                    </div>

                    <div class="agreement-section">
                        <h4>4. Agreement Value</h4>
                        <div class="agreement-field"><span class="label">Total Value:</span><span class="value">₹78,50,000</span></div>
                        <div class="agreement-field"><span class="label">Timeline:</span><span class="value">12 months</span></div>
                    </div>

                    <div class="agreement-section">
                        <h4>5. Payment Schedule</h4>
                        <div class="agreement-field"><span class="label">Foundation (15%):</span><span class="value">₹11,77,500</span></div>
                        <div class="agreement-field"><span class="label">Ground Floor (25%):</span><span class="value">₹19,62,500</span></div>
                        <div class="agreement-field"><span class="label">First Floor (20%):</span><span class="value">₹15,70,000</span></div>
                        <div class="agreement-field"><span class="label">Roof (10%):</span><span class="value">₹7,85,000</span></div>
                        <div class="agreement-field"><span class="label">MEP (15%):</span><span class="value">₹11,77,500</span></div>
                        <div class="agreement-field"><span class="label">Finishing (15%):</span><span class="value">₹11,77,500</span></div>
                    </div>

                    <div class="agreement-section">
                        <h4>6. Responsibilities</h4>
                        <p><strong>Client:</strong> Timely payments, approvals, and access to site.</p>
                        <p><strong>Contractor:</strong> Quality workmanship, adherence to timeline, material procurement, and daily progress reporting.</p>
                    </div>

                    <div class="agreement-section">
                        <h4>7. Digital Signatures</h4>
                        <div class="grid-2">
                            <div>
                                <p class="text-sm fw-600">Client Signature</p>
                                <div class="signature-pad">Click to sign ✍️</div>
                            </div>
                            <div>
                                <p class="text-sm fw-600">Contractor Signature</p>
                                <div class="signature-pad">Click to sign ✍️</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex gap-md mt-xl" style="justify-content:center">
                    <button class="btn btn-primary">✍️ Sign Agreement</button>
                    <button class="btn btn-outline">📋 Download PDF</button>
                    <button class="btn btn-secondary">📧 Send to Party</button>
                </div>
            </div>`;
    }
};
