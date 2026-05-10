// ========================================
// BuildNest — Subscription System
// ========================================

const SubscriptionPage = {
    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>💎 Subscription Plans</h1>
                    <p>Choose the right plan to grow your construction business</p>
                </div>
            </div>
            <div class="grid-3 stagger">
                ${MOCK.subscriptionPlans.map(plan => `
                    <div class="plan-card ${plan.popular ? 'popular' : ''}">
                        <div class="plan-name" style="color:${plan.color}">${plan.name}</div>
                        <div class="plan-price">${plan.price}<span>${plan.period}</span></div>
                        <ul class="plan-features">
                            ${plan.features.map(f => `<li>${f}</li>`).join('')}
                        </ul>
                        <button class="btn ${plan.popular ? 'btn-primary' : 'btn-outline'} btn-full btn-lg">
                            ${plan.popular ? '🚀 Get Premium' : plan.name === 'Enterprise' ? '📞 Contact Sales' : 'Choose Basic'}
                        </button>
                    </div>
                `).join('')}
            </div>

            <div class="card mt-2xl">
                <h3 class="mb-lg text-center">Plan Comparison</h3>
                <div style="overflow-x:auto">
                    <table class="comparison-table">
                        <thead>
                            <tr><th>Feature</th><th>Basic</th><th style="background:rgba(108,99,255,0.1)">Premium</th><th>Enterprise</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>Active Projects</td><td>3</td><td style="background:rgba(108,99,255,0.03)">15</td><td>Unlimited</td></tr>
                            <tr><td>Lead Alerts</td><td>Basic</td><td style="background:rgba(108,99,255,0.03)">Priority</td><td>Instant</td></tr>
                            <tr><td>Support</td><td>Email</td><td style="background:rgba(108,99,255,0.03)">Phone & Email</td><td>24/7 Priority</td></tr>
                            <tr><td>Profile Listing</td><td>Standard</td><td style="background:rgba(108,99,255,0.03)">Featured</td><td>Top</td></tr>
                            <tr><td>Analytics</td><td>Monthly</td><td style="background:rgba(108,99,255,0.03)">Weekly</td><td>Real-time</td></tr>
                            <tr><td>Templates</td><td>—</td><td style="background:rgba(108,99,255,0.03)">✓</td><td>Custom</td></tr>
                            <tr><td>Document Storage</td><td>100MB</td><td style="background:rgba(108,99,255,0.03)">5GB</td><td>Unlimited</td></tr>
                            <tr><td>API Access</td><td>—</td><td style="background:rgba(108,99,255,0.03)">—</td><td>✓</td></tr>
                            <tr><td>Multi-city</td><td>—</td><td style="background:rgba(108,99,255,0.03)">—</td><td>✓</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="card mt-xl text-center" style="background:var(--gradient-card)">
                <h3>Need a custom plan?</h3>
                <p class="mt-sm text-muted">For large enterprises requiring custom solutions, dedicated support, and bespoke features.</p>
                <button class="btn btn-primary btn-lg mt-lg">📞 Contact Sales Team</button>
            </div>`;
    }
};
