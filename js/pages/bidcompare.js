// ========================================
// BuildNest — AI Bid Comparison Agent
// Compares contractor bids by rates, ratings,
// project completion, experience, etc.
// ========================================

const BidComparePage = {
    selectedProject: null,

    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>🤖 AI Bid Comparison Agent</h1>
                    <p>Our AI analyzes and ranks contractor bids so you can choose with confidence</p>
                </div>
            </div>

            <!-- How it works -->
            <div class="card mb-xl" style="background:var(--gradient-card)">
                <div class="flex-between" style="flex-wrap:wrap;gap:var(--space-lg)">
                    <div style="flex:1;min-width:280px">
                        <div class="badge badge-primary mb-sm">🤖 POWERED BY AI</div>
                        <h3>Smart Contractor Selection</h3>
                        <p class="text-sm text-muted mt-sm">Our AI engine evaluates each bid across 8 parameters — rates, ratings, completion rate, experience, material quality, timeline adherence, location match, and verification status — to give you a clear, unbiased recommendation.</p>
                    </div>
                    <div class="flex gap-lg" style="flex-wrap:wrap">
                        <div class="text-center"><div style="font-size:2rem">📊</div><div class="text-xs text-muted mt-sm">8 Parameters</div></div>
                        <div class="text-center"><div style="font-size:2rem">⚡</div><div class="text-xs text-muted mt-sm">Instant Analysis</div></div>
                        <div class="text-center"><div style="font-size:2rem">🎯</div><div class="text-xs text-muted mt-sm">AI Ranked</div></div>
                    </div>
                </div>
            </div>

            <!-- Project Selection -->
            <div class="card mb-xl">
                <h3 class="mb-lg">Step 1: Select Project</h3>
                <div class="form-row">
                    <div class="form-group" style="flex:2">
                        <label>Choose a project to compare bids for</label>
                        <select id="bid-project" onchange="BidComparePage.loadBids()">
                            <option value="">— Select a project —</option>
                            ${MOCK.projects.filter(p => p.status !== 'completed').map(p => `<option value="${p.id}">${p.title} · ${p.location} · ${p.budget}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Sort Preference</label>
                        <select id="bid-sort" onchange="BidComparePage.loadBids()">
                            <option value="ai-score">AI Score (Best Match)</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Rating: Highest</option>
                            <option value="experience">Experience: Most</option>
                            <option value="completion">Completion Rate: Best</option>
                        </select>
                    </div>
                </div>
            </div>

            <div id="bid-results">
                <div class="empty-state">
                    <div class="empty-icon">🤖</div>
                    <h3>Select a project to start AI comparison</h3>
                    <p>Our AI will analyze all contractor bids and rank them for you.</p>
                </div>
            </div>`;
    },

    loadBids() {
        const projectId = document.getElementById('bid-project').value;
        const sortBy = document.getElementById('bid-sort').value;
        if (!projectId) return;

        const project = MOCK.projects.find(p => p.id === projectId);
        const bids = this.generateBids(project);
        const sorted = this.sortBids(bids, sortBy);

        const container = document.getElementById('bid-results');

        // Show loading animation
        container.innerHTML = `
            <div class="ai-loading text-center" style="padding:var(--space-2xl)">
                <div class="ai-pulse">🤖</div>
                <h3 class="mt-lg">AI Agent Analyzing Bids...</h3>
                <p class="text-muted text-sm">Comparing rates, ratings, completion history & more</p>
            </div>`;

        // Simulate AI processing
        setTimeout(() => {
            const best = sorted[0];
            container.innerHTML = `
                <div class="animate-in">
                    <!-- AI Summary -->
                    <div class="ai-summary-card mb-xl">
                        <div class="ai-summary-header">
                            <div class="ai-badge">🤖 AI ANALYSIS COMPLETE</div>
                            <h3>Bid Comparison for: ${project.title}</h3>
                            <p class="text-muted text-sm">Project Budget: ${project.budget} · Location: ${project.location} · ${sorted.length} bids analyzed</p>
                        </div>
                        <div class="ai-recommendation">
                            <div class="ai-rec-icon">🏆</div>
                            <div class="ai-rec-content">
                                <div class="ai-rec-label">AI RECOMMENDED</div>
                                <div class="ai-rec-name">${best.contractor.name} — ${best.contractor.company}</div>
                                <div class="ai-rec-reason">${best.aiReason}</div>
                            </div>
                            <div class="ai-rec-score">
                                <div class="score-circle">${best.aiScore}</div>
                                <div class="text-xs text-muted">AI Score</div>
                            </div>
                        </div>
                    </div>

                    <!-- Parameter Weights -->
                    <div class="card mb-xl">
                        <h4 class="mb-md">📊 AI Scoring Parameters (weighted)</h4>
                        <div class="param-grid">
                            ${[
                                { name: 'Rate Value', weight: '20%', icon: '💰', desc: 'Cost-effectiveness vs budget' },
                                { name: 'Rating', weight: '18%', icon: '⭐', desc: 'Client reviews & ratings' },
                                { name: 'Completion Rate', weight: '15%', icon: '✅', desc: 'On-time project delivery' },
                                { name: 'Experience', weight: '12%', icon: '📅', desc: 'Years in construction' },
                                { name: 'Material Quality', weight: '10%', icon: '📦', desc: 'Material inclusion & grade' },
                                { name: 'Timeline', weight: '10%', icon: '⏱️', desc: 'Proposed timeline fit' },
                                { name: 'Location Match', weight: '8%', icon: '📍', desc: 'Proximity to project' },
                                { name: 'Verified Status', weight: '7%', icon: '🛡️', desc: 'KYC & documents verified' }
                            ].map(p => `
                                <div class="param-item">
                                    <span class="param-icon">${p.icon}</span>
                                    <div>
                                        <div class="param-name">${p.name} <span class="param-weight">${p.weight}</span></div>
                                        <div class="param-desc">${p.desc}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Bid Cards -->
                    <h3 class="mb-lg">📋 All Bids — Ranked by AI Score</h3>
                    ${sorted.map((bid, i) => this.renderBidCard(bid, i, project)).join('')}

                    <!-- Comparison Table -->
                    <div class="card mt-xl" style="overflow-x:auto">
                        <h3 class="mb-lg">📊 Side-by-Side Comparison</h3>
                        <table class="comparison-table bid-table">
                            <thead>
                                <tr>
                                    <th>Parameter</th>
                                    ${sorted.map((b, i) => `<th ${i === 0 ? 'class="best-col"' : ''}>${b.contractor.name}${i === 0 ? ' 🏆' : ''}</th>`).join('')}
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td>AI Score</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}><strong class="${i === 0 ? 'text-success' : ''}">${b.aiScore}/100</strong></td>`).join('')}</tr>
                                <tr><td>💰 Quoted Price</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.amount}</td>`).join('')}</tr>
                                <tr><td>⭐ Rating</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.contractor.rating} (${b.contractor.reviews} reviews)</td>`).join('')}</tr>
                                <tr><td>✅ Completion Rate</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.completionRate}%</td>`).join('')}</tr>
                                <tr><td>📅 Experience</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.contractor.experience}</td>`).join('')}</tr>
                                <tr><td>⏱️ Timeline</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.timeline}</td>`).join('')}</tr>
                                <tr><td>📦 Materials</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.materials}</td>`).join('')}</tr>
                                <tr><td>📍 Location</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.contractor.location}</td>`).join('')}</tr>
                                <tr><td>🛡️ Verified</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.contractor.verified ? '✅ Yes' : '❌ No'}</td>`).join('')}</tr>
                                <tr><td>💎 Plan</td>${sorted.map((b, i) => `<td ${i === 0 ? 'class="best-col"' : ''}>${b.contractor.subscription}</td>`).join('')}</tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="flex gap-md mt-xl" style="justify-content:center">
                        <button class="btn btn-primary btn-lg" onclick="alert('Request sent to ${best.contractor.name}!')">✅ Accept AI Recommendation</button>
                        <button class="btn btn-outline btn-lg" onclick="Router.navigate('hire-supervisor')">🏛️ Add BuildNest Supervision</button>
                    </div>
                </div>`;
        }, 1800);
    },

    renderBidCard(bid, rank, project) {
        const isTop = rank === 0;
        return `
            <div class="bid-card ${isTop ? 'bid-recommended' : ''} mb-lg">
                ${isTop ? '<div class="bid-ribbon">🏆 AI RECOMMENDED</div>' : ''}
                <div class="bid-card-header">
                    <div class="flex gap-md" style="align-items:center">
                        <div class="bid-rank">#${rank + 1}</div>
                        <div class="user-avatar" style="width:48px;height:48px;font-size:1rem">${bid.contractor.avatar}</div>
                        <div>
                            <div class="fw-700">${bid.contractor.name}</div>
                            <div class="text-sm text-muted">${bid.contractor.company} · ${bid.contractor.location}</div>
                        </div>
                        ${bid.contractor.verified ? '<span class="badge badge-success">✓ Verified</span>' : '<span class="badge badge-warning">Unverified</span>'}
                    </div>
                    <div class="bid-score-display">
                        <div class="score-circle ${isTop ? 'top' : bid.aiScore >= 70 ? 'good' : 'avg'}">${bid.aiScore}</div>
                        <div class="text-xs text-muted text-center">AI Score</div>
                    </div>
                </div>

                <div class="bid-details">
                    <div class="bid-detail-item">
                        <div class="bid-detail-label">💰 Quoted Price</div>
                        <div class="bid-detail-value">${bid.amount}</div>
                        <div class="bid-detail-sub">${bid.priceVsBudget}</div>
                    </div>
                    <div class="bid-detail-item">
                        <div class="bid-detail-label">⭐ Rating</div>
                        <div class="bid-detail-value">${bid.contractor.rating}/5</div>
                        <div class="bid-detail-sub">${bid.contractor.reviews} reviews</div>
                    </div>
                    <div class="bid-detail-item">
                        <div class="bid-detail-label">✅ Completion</div>
                        <div class="bid-detail-value">${bid.completionRate}%</div>
                        <div class="bid-detail-sub">${bid.contractor.projects} projects</div>
                    </div>
                    <div class="bid-detail-item">
                        <div class="bid-detail-label">⏱️ Timeline</div>
                        <div class="bid-detail-value">${bid.timeline}</div>
                        <div class="bid-detail-sub">${bid.materials}</div>
                    </div>
                    <div class="bid-detail-item">
                        <div class="bid-detail-label">📅 Experience</div>
                        <div class="bid-detail-value">${bid.contractor.experience}</div>
                        <div class="bid-detail-sub">${bid.contractor.speciality}</div>
                    </div>
                </div>

                <!-- AI Score Breakdown -->
                <div class="bid-score-breakdown">
                    <div class="text-xs fw-600 mb-sm">AI Score Breakdown</div>
                    <div class="score-bars">
                        ${[
                            { label: 'Rate', val: bid.scores.rate },
                            { label: 'Rating', val: bid.scores.rating },
                            { label: 'Completion', val: bid.scores.completion },
                            { label: 'Experience', val: bid.scores.experience },
                            { label: 'Materials', val: bid.scores.materials },
                            { label: 'Timeline', val: bid.scores.timeline },
                            { label: 'Location', val: bid.scores.location },
                            { label: 'Verified', val: bid.scores.verified }
                        ].map(s => `
                            <div class="score-bar-row">
                                <span class="score-bar-label">${s.label}</span>
                                <div class="progress-bar" style="flex:1;height:6px"><div class="progress-fill ${s.val >= 80 ? 'green' : s.val >= 60 ? '' : 'warm'}" style="width:${s.val}%"></div></div>
                                <span class="score-bar-val">${s.val}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="bid-card-footer">
                    <div class="text-sm"><strong>AI Notes:</strong> <span class="text-muted">${bid.aiNotes}</span></div>
                    <div class="flex gap-sm mt-md">
                        <button class="btn ${isTop ? 'btn-primary' : 'btn-outline'} btn-sm">${isTop ? '✅ Accept Bid' : 'Select'}</button>
                        <button class="btn btn-ghost btn-sm">💬 Message</button>
                        <button class="btn btn-ghost btn-sm">📄 View Profile</button>
                    </div>
                </div>
            </div>`;
    },

    generateBids(project) {
        return MOCK.contractors.map(c => {
            const budgetNum = project.budgetNum;
            const variation = (Math.random() * 0.2 - 0.1); // ±10%
            const bidAmount = Math.round(budgetNum * (1 + variation));
            const pctDiff = Math.round(variation * 100);
            const timlineMonths = parseInt(project.timeline) + Math.floor(Math.random() * 6 - 2);
            const completionRate = Math.round(85 + Math.random() * 14);
            const materialOptions = ['All included', 'Partially included', 'Client to provide'];
            const materialChoice = materialOptions[Math.floor(Math.random() * (c.verified ? 2 : 3))];

            // Calculate individual scores
            const rateScore = Math.round(Math.max(0, Math.min(100, 80 - (pctDiff * 3))));
            const ratingScore = Math.round((c.rating / 5) * 100);
            const completionScore = completionRate;
            const expYears = parseInt(c.experience);
            const experienceScore = Math.round(Math.min(100, expYears * 5.5));
            const materialScore = materialChoice === 'All included' ? 90 : materialChoice === 'Partially included' ? 60 : 30;
            const timelineScore = timlineMonths <= parseInt(project.timeline) ? 90 : Math.max(40, 90 - (timlineMonths - parseInt(project.timeline)) * 15);
            const locationScore = c.location === project.location.split(',').pop().trim() ? 95 : 60;
            const verifiedScore = c.verified ? 100 : 25;

            // Weighted AI Score
            const aiScore = Math.round(
                rateScore * 0.20 +
                ratingScore * 0.18 +
                completionScore * 0.15 +
                experienceScore * 0.12 +
                materialScore * 0.10 +
                timelineScore * 0.10 +
                locationScore * 0.08 +
                verifiedScore * 0.07
            );

            const fmtAmt = '₹' + bidAmount.toLocaleString('en-IN');

            // AI generated notes
            const notes = [];
            if (rateScore >= 75) notes.push('competitive pricing');
            if (rateScore < 50) notes.push('above market rate');
            if (ratingScore >= 90) notes.push('excellent client feedback');
            if (completionRate >= 95) notes.push('very high completion rate');
            if (expYears >= 15) notes.push('highly experienced');
            if (!c.verified) notes.push('⚠️ not yet verified on platform');
            if (materialChoice === 'All included') notes.push('materials included');
            if (c.subscription === 'enterprise') notes.push('enterprise partner');

            // AI Reason for top pick
            const reasons = [];
            if (rateScore >= 70) reasons.push('best value for money');
            if (ratingScore >= 90) reasons.push(`${c.rating}★ rated with ${c.reviews} reviews`);
            if (completionRate >= 92) reasons.push(`${completionRate}% project completion rate`);
            if (expYears >= 12) reasons.push(`${c.experience} of experience`);

            return {
                contractor: c,
                amount: fmtAmt,
                amountNum: bidAmount,
                timeline: `${timlineMonths} months`,
                completionRate,
                materials: materialChoice,
                priceVsBudget: pctDiff > 0 ? `+${pctDiff}% over budget` : `${Math.abs(pctDiff)}% under budget`,
                aiScore,
                scores: {
                    rate: rateScore,
                    rating: ratingScore,
                    completion: completionScore,
                    experience: experienceScore,
                    materials: materialScore,
                    timeline: timelineScore,
                    location: locationScore,
                    verified: verifiedScore
                },
                aiNotes: notes.length > 0 ? notes.join(' · ') : 'Standard bid within acceptable range.',
                aiReason: `Best overall match: ${reasons.slice(0, 3).join(', ')}.`
            };
        });
    },

    sortBids(bids, sortBy) {
        switch(sortBy) {
            case 'price-low': return bids.sort((a, b) => a.amountNum - b.amountNum);
            case 'price-high': return bids.sort((a, b) => b.amountNum - a.amountNum);
            case 'rating': return bids.sort((a, b) => b.contractor.rating - a.contractor.rating);
            case 'experience': return bids.sort((a, b) => parseInt(b.contractor.experience) - parseInt(a.contractor.experience));
            case 'completion': return bids.sort((a, b) => b.completionRate - a.completionRate);
            default: return bids.sort((a, b) => b.aiScore - a.aiScore);
        }
    }
};
