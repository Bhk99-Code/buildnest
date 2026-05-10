// ========================================
// BuildNest — Contractor Marketplace
// ========================================

const ContractorPage = {
    renderBrowse() {
        return `
            <div class="page-header">
                <div>
                    <h1>Browse Projects</h1>
                    <p>Find and apply to construction projects in your area</p>
                </div>
            </div>
            <div class="browse-layout">
                <div class="filter-sidebar card">
                    <h4 class="mb-lg">Filters</h4>
                    <div class="filter-section">
                        <h4>Location</h4>
                        <input type="text" placeholder="Enter city..." style="width:100%;padding:8px 12px;background:var(--bg-tertiary);border:1px solid var(--border);border-radius:var(--radius-md);color:var(--text-primary);font-size:0.82rem">
                    </div>
                    <div class="filter-section">
                        <h4>Project Type</h4>
                        <div class="checkbox-group">
                            <label><input type="checkbox" checked> Residential</label>
                            <label><input type="checkbox" checked> Commercial</label>
                            <label><input type="checkbox" checked> Renovation</label>
                            <label><input type="checkbox"> Industrial</label>
                        </div>
                    </div>
                    <div class="filter-section">
                        <h4>Budget Range</h4>
                        <div class="range-slider">
                            <input type="range" min="100000" max="50000000" value="25000000">
                            <span class="range-value">₹2.5 Cr</span>
                        </div>
                    </div>
                    <div class="filter-section">
                        <h4>Timeline</h4>
                        <div class="checkbox-group">
                            <label><input type="checkbox" checked> Under 6 months</label>
                            <label><input type="checkbox" checked> 6-12 months</label>
                            <label><input type="checkbox" checked> 12-24 months</label>
                            <label><input type="checkbox"> 24+ months</label>
                        </div>
                    </div>
                    <button class="btn btn-primary btn-full mt-lg">Apply Filters</button>
                </div>
                <div>
                    <div class="flex-between mb-lg">
                        <span class="text-muted text-sm">${MOCK.projects.length} projects found</span>
                        <select style="padding:6px 12px;background:var(--bg-tertiary);border:1px solid var(--border);border-radius:var(--radius-md);color:var(--text-primary);font-size:0.82rem">
                            <option>Newest First</option>
                            <option>Budget: High to Low</option>
                            <option>Budget: Low to High</option>
                            <option>Nearest First</option>
                        </select>
                    </div>
                    <div class="grid-auto stagger">
                        ${MOCK.projects.filter(p => p.status !== 'completed').map(p => `
                            <div class="project-card">
                                <div class="project-card-header">
                                    <div>
                                        <div class="project-card-title">${p.title}</div>
                                        <div class="project-card-location">📍 ${p.location}</div>
                                    </div>
                                    <span class="badge badge-info">${p.type}</span>
                                </div>
                                <p class="text-sm text-muted mb-md">${p.description}</p>
                                <div class="project-meta">
                                    <div class="project-meta-item">📐 ${p.plotSize}</div>
                                    <div class="project-meta-item">🏢 ${p.floors} Floors</div>
                                    <div class="project-meta-item">📅 ${p.timeline}</div>
                                </div>
                                <div class="project-card-footer">
                                    <span class="project-budget">${p.budget}</span>
                                    <button class="btn btn-primary btn-sm" onclick="Router.navigate('quotations')">Submit Quote</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>`;
    },

    renderFind() {
        return `
            <div class="page-header">
                <div>
                    <h1>Find Contractors</h1>
                    <p>Browse verified contractors for your project</p>
                </div>
            </div>
            ${Components.filterBar([
                { type: 'search', placeholder: 'Search contractors...' },
                { type: 'select', options: ['All Specialities', 'Residential', 'Commercial', 'Renovation', 'Luxury', 'Industrial'] },
                { type: 'select', options: ['All Locations', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad'] },
                { type: 'select', options: ['Rating: High to Low', 'Experience: Most', 'Projects: Most'] }
            ])}
            <div class="grid-auto stagger">
                ${MOCK.contractors.map(c => Components.contractorCard(c)).join('')}
            </div>`;
    },

    renderQuotations() {
        return `
            <div class="page-header">
                <div>
                    <h1>Quotations</h1>
                    <p>Manage your submitted and received quotations</p>
                </div>
                <button class="btn btn-primary">➕ New Quotation</button>
            </div>
            <div class="tabs mb-lg">
                <button class="tab-btn active">Received (${MOCK.quotations.length})</button>
                <button class="tab-btn">Submitted (2)</button>
                <button class="tab-btn">Accepted (1)</button>
            </div>
            ${MOCK.quotations.map(q => `
                <div class="quotation-card mb-md">
                    <div class="q-header">
                        <div class="flex gap-md" style="align-items:center">
                            <div class="user-avatar" style="width:40px;height:40px">${q.contractor.split(' ').map(n=>n[0]).join('')}</div>
                            <div>
                                <div class="fw-600">${q.contractor}</div>
                                <div class="text-xs text-muted">${q.project}</div>
                            </div>
                        </div>
                        <span class="badge badge-${q.status === 'accepted' ? 'success' : 'warning'}">${q.status}</span>
                    </div>
                    <div class="grid-4 mt-md" style="grid-template-columns:repeat(4,1fr)">
                        <div><div class="text-xs text-muted">Total Cost</div><div class="fw-700 text-success">${q.amount}</div></div>
                        <div><div class="text-xs text-muted">Timeline</div><div class="fw-600">${q.timeline}</div></div>
                        <div><div class="text-xs text-muted">Scope</div><div class="text-sm">${q.scope}</div></div>
                        <div><div class="text-xs text-muted">Materials</div><div class="text-sm">${q.materials}</div></div>
                    </div>
                    ${q.status === 'pending' ? `
                    <div class="flex gap-sm mt-lg" style="justify-content:flex-end">
                        <button class="btn btn-success btn-sm">✓ Accept</button>
                        <button class="btn btn-danger btn-sm">✕ Reject</button>
                        <button class="btn btn-outline btn-sm">💬 Message</button>
                    </div>` : ''}
                </div>
            `).join('')}

            <div class="card mt-xl">
                <h3 class="mb-lg">Submit New Quotation</h3>
                <div class="form-group"><label>Select Project</label><select>${MOCK.projects.map(p => `<option>${p.title}</option>`).join('')}</select></div>
                <div class="form-row">
                    <div class="form-group"><label>Total Cost (₹)</label><input type="number" placeholder="e.g., 8500000"></div>
                    <div class="form-group"><label>Timeline</label><input type="text" placeholder="e.g., 12 months"></div>
                </div>
                <div class="form-group"><label>Work Scope</label><textarea rows="3" placeholder="Describe the scope of work included..."></textarea></div>
                <div class="form-group"><label>Material Inclusion</label><select><option>All materials included</option><option>Partially included</option><option>Materials by client</option></select></div>
                <button class="btn btn-primary">Submit Quotation</button>
            </div>`;
    }
};
