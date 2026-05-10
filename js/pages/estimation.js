// ========================================
// BuildNest — AI Cost Estimation Module
// ========================================

const EstimationPage = {
    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>🧮 AI Cost Estimator</h1>
                    <p>Get an instant AI-powered construction cost estimate</p>
                </div>
            </div>
            <div class="grid-2">
                <div class="card">
                    <h3 class="mb-lg">Enter Project Details</h3>
                    <div class="form-group"><label>Plot Size (sq ft)</label><input type="number" id="est-plot" placeholder="e.g., 2400" value="2400"></div>
                    <div class="form-row">
                        <div class="form-group"><label>Number of Floors</label><input type="number" id="est-floors" placeholder="e.g., 2" value="2" min="1" max="50"></div>
                        <div class="form-group"><label>Location</label><select id="est-location"><option>Mumbai</option><option>Delhi</option><option>Bangalore</option><option>Pune</option><option>Hyderabad</option><option>Chennai</option></select></div>
                    </div>
                    <div class="form-group">
                        <label>Construction Quality</label>
                        <select id="est-quality">
                            <option value="standard">Standard</option>
                            <option value="premium" selected>Premium</option>
                            <option value="luxury">Luxury</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Project Type</label>
                        <select id="est-type">
                            <option>Residential</option>
                            <option>Commercial</option>
                            <option>Industrial</option>
                        </select>
                    </div>
                    <button class="btn btn-primary btn-lg btn-full" onclick="EstimationPage.calculate()">🧮 Calculate Estimate</button>
                </div>
                <div id="estimation-result">
                    <div class="empty-state">
                        <div class="empty-icon">🧮</div>
                        <h3>Enter details to get estimate</h3>
                        <p>Our AI engine will calculate the total construction cost, material quantities, and estimated timeline.</p>
                    </div>
                </div>
            </div>`;
    },

    calculate() {
        const plot = parseInt(document.getElementById('est-plot').value) || 2400;
        const floors = parseInt(document.getElementById('est-floors').value) || 2;
        const quality = document.getElementById('est-quality').value;
        const location = document.getElementById('est-location').value;

        // Cost multipliers
        const qualityMultiplier = { standard: 1800, premium: 2500, luxury: 3800 };
        const locationMultiplier = { 'Mumbai': 1.3, 'Delhi': 1.2, 'Bangalore': 1.15, 'Pune': 1.0, 'Hyderabad': 0.95, 'Chennai': 1.05 };

        const costPerSqFt = qualityMultiplier[quality] * (locationMultiplier[location] || 1);
        const totalArea = plot * floors;
        const totalCost = totalArea * costPerSqFt;
        const months = Math.ceil(floors * 5 + 4);

        // Material estimates
        const cement = Math.ceil(totalArea * 0.4);
        const steel = (totalArea * 4.5 / 1000).toFixed(1);
        const bricks = Math.ceil(totalArea * 8);
        const sand = (totalArea * 0.6 / 1000).toFixed(1);

        const formatCost = (n) => {
            if (n >= 10000000) return '₹' + (n / 10000000).toFixed(2) + ' Cr';
            if (n >= 100000) return '₹' + (n / 100000).toFixed(2) + ' L';
            return '₹' + n.toLocaleString('en-IN');
        };

        // Cost breakdown percentages
        const breakdown = {
            'Foundation': Math.round(totalCost * 0.12),
            'Structure': Math.round(totalCost * 0.28),
            'Finishing': Math.round(totalCost * 0.25),
            'Electrical': Math.round(totalCost * 0.10),
            'Plumbing': Math.round(totalCost * 0.08),
            'Painting': Math.round(totalCost * 0.07),
            'Flooring': Math.round(totalCost * 0.06),
            'Misc': Math.round(totalCost * 0.04)
        };

        document.getElementById('estimation-result').innerHTML = `
            <div class="estimation-result animate-in">
                <div class="text-muted text-sm">Estimated Total Cost</div>
                <div class="estimation-total">${formatCost(totalCost)}</div>
                <div class="text-muted">For ${totalArea.toLocaleString()} sq ft · ${floors} floors · ${quality} quality · ${location}</div>

                <div class="estimation-breakdown">
                    <div class="estimate-item">
                        <div class="estimate-item-label">🏗️ Cement</div>
                        <div class="estimate-item-value">${cement} bags</div>
                    </div>
                    <div class="estimate-item">
                        <div class="estimate-item-label">🔩 Steel</div>
                        <div class="estimate-item-value">${steel} tons</div>
                    </div>
                    <div class="estimate-item">
                        <div class="estimate-item-label">🧱 Bricks</div>
                        <div class="estimate-item-value">${bricks.toLocaleString()} pcs</div>
                    </div>
                    <div class="estimate-item">
                        <div class="estimate-item-label">⏳ Sand</div>
                        <div class="estimate-item-value">${sand} tons</div>
                    </div>
                    <div class="estimate-item">
                        <div class="estimate-item-label">📅 Timeline</div>
                        <div class="estimate-item-value">${months} months</div>
                    </div>
                    <div class="estimate-item">
                        <div class="estimate-item-label">📐 Cost/sq ft</div>
                        <div class="estimate-item-value">₹${Math.round(costPerSqFt).toLocaleString()}</div>
                    </div>
                </div>

                <div class="mt-xl">
                    <h4 class="mb-md">Cost Breakdown</h4>
                    <div class="chart-container">
                        ${Components.barChart(Object.values(breakdown), Object.keys(breakdown), 180)}
                    </div>
                </div>

                <div class="flex gap-md mt-xl" style="justify-content:center">
                    <button class="btn btn-primary">📋 Download Report</button>
                    <button class="btn btn-outline" onclick="Router.navigate('find-contractor')">🔨 Find Contractor</button>
                </div>
            </div>`;

        // Animate bars
        setTimeout(() => {
            document.querySelectorAll('.chart-bar').forEach((bar, i) => {
                const h = bar.style.height;
                bar.style.height = '0%';
                setTimeout(() => { bar.style.height = h; }, 100 + i * 60);
            });
        }, 200);
    },

    init() {}
};
