// ========================================
// BuildNest — Rating & Review System
// ========================================

const ReviewsPage = {
    render() {
        return `
            <div class="page-header">
                <div>
                    <h1>⭐ Reviews & Ratings</h1>
                    <p>Your ratings and feedback from completed projects</p>
                </div>
            </div>
            <div class="grid-2 mb-xl">
                <div class="card text-center">
                    <div style="font-size:3rem;margin-bottom:var(--space-sm)">4.8</div>
                    <div class="star-rating" style="justify-content:center;margin-bottom:var(--space-sm)">⭐⭐⭐⭐⭐</div>
                    <div class="text-sm text-muted">Based on 47 reviews</div>
                    <div class="mt-lg">
                        ${[5,4,3,2,1].map(stars => {
                            const counts = {5:32, 4:10, 3:3, 2:1, 1:1};
                            const pct = Math.round(counts[stars]/47*100);
                            return `
                                <div class="flex gap-sm mb-sm" style="align-items:center">
                                    <span class="text-xs" style="width:24px">${stars}★</span>
                                    <div class="progress-bar flex-1"><div class="progress-fill" style="width:${pct}%"></div></div>
                                    <span class="text-xs text-muted" style="width:28px">${counts[stars]}</span>
                                </div>`;
                        }).join('')}
                    </div>
                </div>
                <div class="card">
                    <h3 class="mb-lg">Write a Review</h3>
                    <div class="form-group">
                        <label>Select Project</label>
                        <select><option>3BHK Luxury Villa — Amit Patel</option><option>Kitchen Renovation — Sunil Yadav</option></select>
                    </div>
                    <div class="form-group">
                        <label>Rating</label>
                        <div class="star-rating" style="font-size:1.5rem;cursor:pointer">
                            ${'⭐'.repeat(5)}
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Your Review</label>
                        <textarea rows="4" placeholder="Share your experience..."></textarea>
                    </div>
                    <button class="btn btn-primary">Submit Review</button>
                </div>
            </div>
            <h3 class="mb-lg">Recent Reviews</h3>
            ${MOCK.reviews.map(r => Components.reviewCard(r)).join('')}`;
    }
};
