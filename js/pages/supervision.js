// ========================================
// BuildNest — Company Supervision Services (5%)
// Our premium consultancy package
// ========================================

const SupervisionPage = {
    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>🏛️ BuildNest Supervision Services</h1>
                    <p>End-to-end project supervision & consultancy — Your trusted construction partner</p>
                </div>
            </div>

            <!-- Hero CTA Banner -->
            <div class="supervision-hero mb-xl">
                <div class="supervision-hero-content">
                    <div class="supervision-hero-badge">🌟 BUILDNEST EXCLUSIVE</div>
                    <h2>Complete Project Supervision & Consultancy</h2>
                    <p>We assign a dedicated team of experts to monitor every aspect of your construction — from foundation to handover. Quality guaranteed.</p>
                    <div class="supervision-hero-price">
                        <div class="supervision-price-value">5%</div>
                        <div class="supervision-price-label">of total<br>project cost</div>
                    </div>
                    <button class="btn btn-primary btn-lg" onclick="SupervisionPage.showBooking()">🚀 Get Started — Book Consultation</button>
                </div>
            </div>

            <!-- What's Included -->
            <h3 class="mb-lg" style="font-size:1.3rem">Everything Included in Our 5% Package</h3>
            <div class="grid-4 stagger mb-xl">
                ${[
                    { icon: '👷', title: 'Dedicated Site Supervisor', desc: 'Full-time on-site supervisor monitoring daily construction progress, quality, and safety compliance.' },
                    { icon: '📐', title: 'Architecture Consultation', desc: 'Expert architect reviews your plans, suggests optimizations, and ensures structural soundness.' },
                    { icon: '🧮', title: 'Cost & Budget Management', desc: 'AI-powered cost tracking, variance analysis, and budget optimization to prevent overruns.' },
                    { icon: '📋', title: 'Contractor Vetting & Selection', desc: 'We shortlist, verify, and recommend the best contractors using our AI bid comparison engine.' },
                    { icon: '🔍', title: 'Quality Inspections', desc: 'Regular stage-wise inspections: foundation, RCC, MEP, finishing — with detailed reports.' },
                    { icon: '📦', title: 'Material Procurement', desc: 'We source quality materials at competitive rates through our verified vendor network.' },
                    { icon: '⚖️', title: 'Legal & Agreement Support', desc: 'Contract drafting, review, and dispute resolution to protect your interests.' },
                    { icon: '📝', title: 'Daily Progress Reports', desc: 'Detailed DPR with photos, material logs, labor count, and issue tracking — sent daily.' },
                    { icon: '📍', title: 'Live Project Tracking', desc: 'Real-time dashboards with progress, delays, and milestone tracking visible 24/7.' },
                    { icon: '🔒', title: 'Escrow Payment Safety', desc: 'All payments processed through our secure escrow system with milestone-based releases.' },
                    { icon: '💬', title: 'Dedicated Support Manager', desc: 'A personal project manager as your single point of contact throughout the project.' },
                    { icon: '🛡️', title: 'Project Insurance Advisory', desc: 'Guidance on construction insurance, risk mitigation, and warranty management.' }
                ].map(s => `
                    <div class="service-feature-card">
                        <div class="service-feature-icon">${s.icon}</div>
                        <div class="service-feature-title">${s.title}</div>
                        <div class="service-feature-desc">${s.desc}</div>
                    </div>
                `).join('')}
            </div>

            <!-- Cost Calculator -->
            <div class="grid-2 mb-xl">
                <div class="card">
                    <h3 class="mb-lg">💰 Calculate Your Supervision Cost</h3>
                    <div class="form-group">
                        <label>Estimated Project Cost (₹)</label>
                        <input type="number" id="sv-project-cost" placeholder="e.g., 8500000" value="8500000" oninput="SupervisionPage.calcCost()">
                    </div>
                    <div id="sv-cost-result" class="mt-lg">
                        <div class="supervision-cost-box">
                            <div class="cost-row">
                                <span>Project Cost</span>
                                <span class="fw-600" id="sv-base">₹85,00,000</span>
                            </div>
                            <div class="cost-row highlight">
                                <span>BuildNest Supervision Fee (5%)</span>
                                <span class="fw-700" id="sv-fee">₹4,25,000</span>
                            </div>
                            <div class="cost-divider"></div>
                            <div class="cost-row total">
                                <span>Total with Supervision</span>
                                <span class="fw-700" id="sv-total">₹89,25,000</span>
                            </div>
                            <div class="text-xs text-muted mt-md text-center">Fee can be paid in milestones along with project payments</div>
                        </div>
                    </div>
                    <button class="btn btn-primary btn-full btn-lg mt-lg" onclick="SupervisionPage.showBooking()">🚀 Book Now</button>
                </div>

                <!-- Why Us Stats -->
                <div>
                    <div class="card mb-lg">
                        <h3 class="mb-lg">📊 Our Track Record</h3>
                        <div class="grid-2">
                            ${[
                                { value: '450+', label: 'Projects Supervised', icon: '🏗️' },
                                { value: '₹180 Cr+', label: 'Budget Managed', icon: '💰' },
                                { value: '98%', label: 'On-Time Delivery', icon: '⏱️' },
                                { value: '4.9/5', label: 'Client Satisfaction', icon: '⭐' },
                                { value: '35%', label: 'Avg Cost Saved', icon: '📉' },
                                { value: '15+', label: 'Cities Covered', icon: '🌆' }
                            ].map(s => `
                                <div class="stat-mini">
                                    <span class="stat-mini-icon">${s.icon}</span>
                                    <div>
                                        <div class="stat-mini-value">${s.value}</div>
                                        <div class="stat-mini-label">${s.label}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="card">
                        <h3 class="mb-md">🗣️ What Clients Say</h3>
                        <div class="testimonial">
                            <p>"BuildNest saved us 28% on our villa project. Their supervisor caught quality issues early and their AI cost tool helped us pick the right contractor."</p>
                            <div class="testimonial-author">
                                <div class="user-avatar" style="width:36px;height:36px;font-size:0.7rem">RK</div>
                                <div><div class="fw-600 text-sm">Rajesh Kumar</div><div class="text-xs text-muted">3BHK Luxury Villa · Mumbai</div></div>
                            </div>
                        </div>
                        <div class="testimonial mt-md">
                            <p>"The daily reports and live tracking gave me peace of mind. I could monitor everything from my office while BuildNest handled the site."</p>
                            <div class="testimonial-author">
                                <div class="user-avatar" style="width:36px;height:36px;font-size:0.7rem">ND</div>
                                <div><div class="fw-600 text-sm">Neha Desai</div><div class="text-xs text-muted">Farmhouse · Lonavala</div></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- How It Works -->
            <div class="card mb-xl">
                <h3 class="mb-lg text-center">📋 How It Works</h3>
                <div class="how-it-works">
                    ${[
                        { step: '1', title: 'Book Consultation', desc: 'Share your project details and requirements. Our team reviews within 24 hours.' },
                        { step: '2', title: 'Get Project Plan', desc: 'Receive a detailed supervision plan, cost estimate, and dedicated team assignment.' },
                        { step: '3', title: 'AI Bid Analysis', desc: 'Our AI compares contractor bids, rates, and history to recommend the best match.' },
                        { step: '4', title: 'Construction Begins', desc: 'Your supervisor manages the daily site operations with live tracking and DPR.' },
                        { step: '5', title: 'Milestone Reviews', desc: 'Quality inspections at every stage. Payments released only after verification.' },
                        { step: '6', title: 'Handover', desc: 'Final inspection, punch list completion, and smooth project handover.' }
                    ].map(s => `
                        <div class="hiw-step">
                            <div class="hiw-number">${s.step}</div>
                            <div class="hiw-title">${s.title}</div>
                            <div class="hiw-desc">${s.desc}</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Our Supervisors -->
            <h3 class="mb-lg">👷 Our Expert Supervisors</h3>
            <div class="grid-4 stagger mb-xl">
                ${MOCK.supervisors.map(s => Components.supervisorCard(s)).join('')}
            </div>`;
    },

    calcCost() {
        const cost = parseInt(document.getElementById('sv-project-cost').value) || 0;
        const fee = Math.round(cost * 0.05);
        const total = cost + fee;
        const fmt = (n) => '₹' + n.toLocaleString('en-IN');
        document.getElementById('sv-base').textContent = fmt(cost);
        document.getElementById('sv-fee').textContent = fmt(fee);
        document.getElementById('sv-total').textContent = fmt(total);
    },

    showBooking() {
        const container = document.getElementById('page-container');
        container.innerHTML = `<div class="animate-in">
            <button class="btn btn-ghost btn-sm mb-lg" onclick="Router.navigate('hire-supervisor')">← Back to Services</button>
            <div class="grid-2">
                <div class="card">
                    <h3 class="mb-lg">📝 Book BuildNest Supervision</h3>
                    <div class="form-group"><label>Your Name</label><input type="text" value="${MOCK.currentUser?.name || ''}" placeholder="Full name"></div>
                    <div class="form-group"><label>Phone Number</label><input type="tel" value="${MOCK.currentUser?.phone || ''}" placeholder="+91 98765 43210"></div>
                    <div class="form-group"><label>Email</label><input type="email" value="${MOCK.currentUser?.email || ''}" placeholder="your@email.com"></div>
                    <div class="form-group">
                        <label>Select Project</label>
                        <select id="sv-book-project">
                            <option value="">— Create new project —</option>
                            ${MOCK.projects.map(p => `<option value="${p.id}">${p.title} · ${p.location}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group"><label>Project Location</label><input type="text" placeholder="City, Area"></div>
                    <div class="form-row">
                        <div class="form-group"><label>Estimated Budget (₹)</label><input type="number" placeholder="e.g., 8500000"></div>
                        <div class="form-group"><label>Project Type</label><select><option>Residential</option><option>Commercial</option><option>Renovation</option><option>Industrial</option></select></div>
                    </div>
                    <div class="form-group"><label>Project Description</label><textarea rows="3" placeholder="Brief description of your project..."></textarea></div>
                    <div class="form-group"><label>Preferred Start Date</label><input type="date"></div>
                    <button class="btn btn-primary btn-full btn-lg" onclick="SupervisionPage.confirmBooking()">🚀 Submit Booking Request</button>
                </div>
                <div>
                    <div class="card mb-lg" style="background:var(--gradient-card)">
                        <h4 class="mb-md">📦 What's Included</h4>
                        <ul class="included-list">
                            <li>✅ Dedicated full-time site supervisor</li>
                            <li>✅ Architecture & design consultation</li>
                            <li>✅ AI-powered contractor selection</li>
                            <li>✅ Daily progress reports with photos</li>
                            <li>✅ Quality inspections at every stage</li>
                            <li>✅ Material procurement assistance</li>
                            <li>✅ Legal & agreement support</li>
                            <li>✅ Escrow payment management</li>
                            <li>✅ Live project tracking dashboard</li>
                            <li>✅ Dedicated support manager</li>
                        </ul>
                        <div class="mt-lg text-center">
                            <div class="text-sm text-muted">All for just</div>
                            <div class="fw-700" style="font-size:2rem;color:var(--primary-light)">5% of project cost</div>
                        </div>
                    </div>
                    <div class="card">
                        <h4 class="mb-md">📞 Need Help?</h4>
                        <div class="flex gap-md mb-md" style="align-items:center">
                            <span style="font-size:1.5rem">📱</span>
                            <div><div class="fw-600">Call Us</div><div class="text-sm text-muted">+91 98765 00000</div></div>
                        </div>
                        <div class="flex gap-md mb-md" style="align-items:center">
                            <span style="font-size:1.5rem">📧</span>
                            <div><div class="fw-600">Email</div><div class="text-sm text-muted">supervision@buildnest.com</div></div>
                        </div>
                        <div class="flex gap-md" style="align-items:center">
                            <span style="font-size:1.5rem">💬</span>
                            <div><div class="fw-600">WhatsApp</div><div class="text-sm text-muted">+91 98765 00001</div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    },

    confirmBooking() {
        const container = document.getElementById('page-container');
        container.innerHTML = `<div class="animate-in text-center" style="padding:var(--space-2xl)">
            <div style="font-size:4rem;margin-bottom:var(--space-lg)">🎉</div>
            <h2>Booking Request Submitted!</h2>
            <p class="text-muted mt-md" style="max-width:500px;margin:var(--space-md) auto">Our team will review your project details and contact you within 24 hours with a detailed supervision plan and team assignment.</p>
            <div class="card mt-xl" style="max-width:400px;margin:0 auto;text-align:left">
                <div class="text-xs text-muted mb-sm">Next Steps</div>
                <div class="activity-item"><div class="activity-icon green">📞</div><div class="activity-content"><div class="activity-text">Consultation call within 24 hrs</div></div></div>
                <div class="activity-item"><div class="activity-icon blue">📋</div><div class="activity-content"><div class="activity-text">Detailed project plan in 3 days</div></div></div>
                <div class="activity-item"><div class="activity-icon amber">🤖</div><div class="activity-content"><div class="activity-text">AI contractor recommendation</div></div></div>
                <div class="activity-item"><div class="activity-icon green">👷</div><div class="activity-content"><div class="activity-text">Supervisor assignment</div></div></div>
            </div>
            <div class="flex gap-md mt-xl" style="justify-content:center">
                <button class="btn btn-primary" onclick="Router.navigate('dashboard')">Go to Dashboard</button>
                <button class="btn btn-outline" onclick="Router.navigate('ai-bid-compare')">🤖 Try AI Bid Comparison</button>
            </div>
        </div>`;
    },

    renderInspections() {
        const inspections = [
            { id: 'INS-001', project: '3BHK Luxury Villa', type: 'Foundation', date: '2026-03-20', status: 'Passed', findings: 'All parameters within acceptable range. PCC thickness 150mm as specified.', supervisor: 'Suresh Reddy' },
            { id: 'INS-002', project: '3BHK Luxury Villa', type: 'Steel Check', date: '2026-03-18', status: 'Passed', findings: 'Fe500D grade verified. Binding spacing correct. Cover blocks placed properly.', supervisor: 'Suresh Reddy' },
            { id: 'INS-003', project: 'Warehouse Construction', type: 'Concrete Test', date: '2026-03-15', status: 'Action Required', findings: 'Slump test showed higher water content. Recommended mix adjustment.', supervisor: 'Manoj Tiwari' }
        ];

        return `
            <div class="page-header">
                <div>
                    <h1>🔍 Inspections</h1>
                    <p>Your site inspection reports</p>
                </div>
                <button class="btn btn-primary">➕ New Inspection</button>
            </div>
            ${inspections.map(ins => `
                <div class="card mb-md">
                    <div class="flex-between mb-md">
                        <div>
                            <span class="text-xs text-muted">${ins.id} · ${ins.date}</span>
                            <h4 class="mt-sm">${ins.type} Inspection</h4>
                            <div class="text-sm text-muted">${ins.project} · By ${ins.supervisor}</div>
                        </div>
                        <span class="badge badge-${ins.status === 'Passed' ? 'success' : 'warning'}">${ins.status}</span>
                    </div>
                    <div class="card" style="background:var(--bg-tertiary)">
                        <div class="text-xs text-muted mb-sm">Findings</div>
                        <p class="text-sm">${ins.findings}</p>
                    </div>
                </div>
            `).join('')}`;
    }
};
