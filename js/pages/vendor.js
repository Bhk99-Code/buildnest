// ========================================
// BuildNest — Vendor Marketplace
// ========================================

const VendorPage = {
    renderShop() {
        return `
            <div class="page-header">
                <div>
                    <h1>Material Shop</h1>
                    <p>Browse and order construction materials from verified vendors</p>
                </div>
            </div>
            ${Components.filterBar([
                { type: 'search', placeholder: 'Search materials...' },
                { type: 'select', options: ['All Categories', 'Cement', 'Steel', 'Bricks', 'Sand', 'Paint', 'Tiles', 'Plumbing', 'Electrical'] },
                { type: 'select', options: ['Price: Low to High', 'Price: High to Low', 'Rating: Best', 'Newest'] }
            ])}
            <div class="grid-auto stagger">
                ${MOCK.products.map(p => Components.productCard(p)).join('')}
            </div>`;
    },

    renderMyProducts() {
        return `
            <div class="page-header">
                <div>
                    <h1>My Products</h1>
                    <p>Manage your product catalogue</p>
                </div>
                <button class="btn btn-primary">➕ Add Product</button>
            </div>
            <div class="card mb-lg" style="overflow-x:auto">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${MOCK.products.map(p => `
                            <tr>
                                <td><div class="flex gap-sm" style="align-items:center"><span>${p.icon}</span><strong>${p.name}</strong></div></td>
                                <td>${p.category}</td>
                                <td class="fw-600">${p.price}</td>
                                <td>${p.stock} ${p.unit}s</td>
                                <td><span class="badge badge-success">Active</span></td>
                                <td>
                                    <div class="flex gap-sm">
                                        <button class="btn btn-ghost btn-sm">Edit</button>
                                        <button class="btn btn-ghost btn-sm text-danger">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
    },

    renderOrders() {
        const orders = [
            { id: 'ORD-001', product: 'Ultratech OPC 53 Grade', qty: '100 bags', buyer: 'Amit Patel', amount: '₹38,000', date: '2026-03-24', status: 'Processing', delivery: 'Mar 26' },
            { id: 'ORD-002', product: 'TATA Fe500D TMT Bar', qty: '5 tons', buyer: 'Khan Builders', amount: '₹3,10,000', date: '2026-03-23', status: 'Shipped', delivery: 'Mar 25' },
            { id: 'ORD-003', product: 'AAC Blocks', qty: '2000 pcs', buyer: 'Nair & Sons', amount: '₹1,10,000', date: '2026-03-21', status: 'Delivered', delivery: 'Mar 23' },
            { id: 'ORD-004', product: 'River Sand', qty: '10 tons', buyer: 'Yadav Constructions', amount: '₹28,000', date: '2026-03-20', status: 'Delivered', delivery: 'Mar 21' },
            { id: 'ORD-005', product: 'Asian Paints Apex', qty: '20 buckets', buyer: 'Menon Builders', amount: '₹48,000', date: '2026-03-19', status: 'Cancelled', delivery: '-' }
        ];

        return `
            <div class="page-header">
                <div>
                    <h1>Order Management</h1>
                    <p>Track and manage your orders</p>
                </div>
            </div>
            <div class="stats-grid stagger mb-xl">
                ${Components.statCard('🛒', '18', 'Active Orders', 15, 'blue')}
                ${Components.statCard('📦', '12', 'Shipped', 8, 'amber')}
                ${Components.statCard('✅', '156', 'Delivered', 20, 'emerald')}
                ${Components.statCard('💰', '₹12.5L', 'Revenue', 12, 'rose')}
            </div>
            <div class="card" style="overflow-x:auto">
                <table class="data-table">
                    <thead>
                        <tr><th>Order ID</th><th>Product</th><th>Qty</th><th>Buyer</th><th>Amount</th><th>Delivery</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        ${orders.map(o => `
                            <tr>
                                <td class="fw-600">${o.id}</td>
                                <td>${o.product}</td>
                                <td>${o.qty}</td>
                                <td>${o.buyer}</td>
                                <td class="fw-600">${o.amount}</td>
                                <td>${o.delivery}</td>
                                <td><span class="badge badge-${o.status === 'Delivered' ? 'success' : o.status === 'Shipped' ? 'info' : o.status === 'Processing' ? 'warning' : 'danger'}">${o.status}</span></td>
                                <td><button class="btn btn-ghost btn-sm">View</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
    },

    renderComparison() {
        return `
            <div class="page-header">
                <div>
                    <h1>Price Comparison</h1>
                    <p>Compare material prices across vendors</p>
                </div>
            </div>
            <div class="tabs mb-lg">
                <button class="tab-btn active">Cement</button>
                <button class="tab-btn">Steel</button>
                <button class="tab-btn">Bricks</button>
                <button class="tab-btn">Sand</button>
                <button class="tab-btn">Paint</button>
            </div>
            <div class="card" style="overflow-x:auto">
                <table class="comparison-table">
                    <thead>
                        <tr><th>Product</th><th>Vendor</th><th>Price</th><th>Min Order</th><th>Delivery</th><th>Rating</th><th></th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Ultratech OPC 53</td><td>Iyer Cement</td><td class="best-price fw-700">₹380/bag</td><td>50 bags</td><td>2-3 days</td><td>⭐ 4.4</td><td><button class="btn btn-primary btn-sm">Order</button></td></tr>
                        <tr><td>Ultratech OPC 53</td><td>Sharma Materials</td><td>₹395/bag</td><td>25 bags</td><td>1-2 days</td><td>⭐ 4.6</td><td><button class="btn btn-primary btn-sm">Order</button></td></tr>
                        <tr><td>ACC OPC 53</td><td>Iyer Cement</td><td class="best-price fw-700">₹370/bag</td><td>50 bags</td><td>2-3 days</td><td>⭐ 4.4</td><td><button class="btn btn-primary btn-sm">Order</button></td></tr>
                        <tr><td>Birla White Cement</td><td>Iyer Cement</td><td>₹850/bag</td><td>20 bags</td><td>3-4 days</td><td>⭐ 4.4</td><td><button class="btn btn-primary btn-sm">Order</button></td></tr>
                        <tr><td>Birla White Cement</td><td>Sharma Materials</td><td class="best-price fw-700">₹820/bag</td><td>10 bags</td><td>1-2 days</td><td>⭐ 4.6</td><td><button class="btn btn-primary btn-sm">Order</button></td></tr>
                    </tbody>
                </table>
            </div>`;
    }
};
