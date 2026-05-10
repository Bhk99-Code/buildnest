// ========================================
// BuildNest — Escrow Payment System
// ========================================

const PaymentPage = {
    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>💳 Payments</h1>
                    <p>Secure escrow-based payment management</p>
                </div>
            </div>
            <div class="stats-grid stagger mb-xl">
                ${Components.statCard('💰', '₹38.25L', 'Total Paid', 12, 'emerald')}
                ${Components.statCard('🔒', '₹21.25L', 'In Escrow', 5, 'amber')}
                ${Components.statCard('📋', '₹25.50L', 'Remaining', -3, 'rose')}
                ${Components.statCard('✅', '2/6', 'Milestones Done', 0, 'blue')}
            </div>

            <!-- Escrow Flow Visualization -->
            <div class="card mb-xl">
                <h3 class="mb-lg">Escrow Payment Flow</h3>
                <div class="escrow-flow">
                    <div class="escrow-step">
                        <div class="escrow-icon done">💰</div>
                        <div class="escrow-label">Client Deposits</div>
                    </div>
                    <div class="escrow-arrow">→</div>
                    <div class="escrow-step">
                        <div class="escrow-icon active">🔒</div>
                        <div class="escrow-label">Held in Escrow</div>
                    </div>
                    <div class="escrow-arrow">→</div>
                    <div class="escrow-step">
                        <div class="escrow-icon">✅</div>
                        <div class="escrow-label">Milestone Verified</div>
                    </div>
                    <div class="escrow-arrow">→</div>
                    <div class="escrow-step">
                        <div class="escrow-icon">💸</div>
                        <div class="escrow-label">Payment Released</div>
                    </div>
                </div>
            </div>

            <!-- Milestone Payments -->
            <div class="grid-2">
                <div>
                    <div class="card mb-lg">
                        <h3 class="mb-lg">Payment Milestones</h3>
                        ${MOCK.milestones.map((m, i) => Components.milestoneCard(m, i)).join('')}
                    </div>
                </div>
                <div>
                    <div class="card mb-lg">
                        <h3 class="mb-lg">Transaction History</h3>
                        ${[
                            { date: '2026-03-20', desc: 'Foundation milestone payment', amount: '₹12,75,000', type: 'debit', status: 'completed' },
                            { date: '2026-03-20', desc: 'Escrow deposit for Ground Floor', amount: '₹21,25,000', type: 'escrow', status: 'held' },
                            { date: '2026-02-15', desc: 'Initial deposit', amount: '₹4,25,000', type: 'debit', status: 'completed' },
                            { date: '2026-01-20', desc: 'Agreement signing advance', amount: '₹5,00,000', type: 'debit', status: 'completed' }
                        ].map(t => `
                            <div class="activity-item">
                                <div class="activity-icon ${t.type === 'escrow' ? 'amber' : 'green'}">
                                    ${t.type === 'escrow' ? '🔒' : '💰'}
                                </div>
                                <div class="activity-content">
                                    <div class="activity-text">${t.desc}</div>
                                    <div class="activity-time">${t.date}</div>
                                </div>
                                <div class="text-right">
                                    <div class="fw-700 ${t.type === 'escrow' ? 'text-warning' : ''}">${t.amount}</div>
                                    <span class="badge badge-${t.status === 'completed' ? 'success' : 'warning'} mt-sm">${t.status}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="card">
                        <h3 class="mb-md">Make Payment</h3>
                        <div class="form-group"><label>Select Milestone</label><select><option>Ground Floor Structure — ₹21,25,000</option><option>First Floor Structure — ₹17,00,000</option></select></div>
                        <div class="form-group"><label>Amount (₹)</label><input type="number" value="2125000"></div>
                        <div class="form-group"><label>Payment Method</label><select><option>Bank Transfer (NEFT/RTGS)</option><option>UPI</option><option>Credit Card</option></select></div>
                        <button class="btn btn-primary btn-full">🔒 Deposit to Escrow</button>
                        <div class="text-xs text-muted text-center mt-sm">Funds will be held securely until milestone is verified</div>
                    </div>
                </div>
            </div>`;
    }
};
