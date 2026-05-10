// ========================================
// BuildNest — Router (SPA Navigation)
// ========================================

const Router = {
    currentPage: 'dashboard',
    
    navConfig: {
        client: [
            { section: 'Main', items: [
                { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                { id: 'projects', icon: '🏗️', label: 'My Projects', badge: 3 },
                { id: 'create-project', icon: '➕', label: 'New Project' }
            ]},
            { section: 'Marketplace', items: [
                { id: 'find-contractor', icon: '🔨', label: 'Find Contractor' },
                { id: 'find-architect', icon: '📐', label: 'Find Architect' },
                { id: 'vendor-shop', icon: '🏪', label: 'Material Shop' },
                { id: 'hire-supervisor', icon: '👷', label: 'Hire Supervisor' }
            ]},
            { section: 'Tools', items: [
                { id: 'estimation', icon: '🧮', label: 'Cost Estimator' },
                { id: 'ai-bid-compare', icon: '🤖', label: 'AI Bid Compare' },
                { id: 'tracking', icon: '📍', label: 'Live Tracking' },
                { id: 'payments', icon: '💳', label: 'Payments' },
                { id: 'agreements', icon: '📝', label: 'Agreements' },
                { id: 'reviews', icon: '⭐', label: 'Reviews' }
            ]}
        ],
        contractor: [
            { section: 'Main', items: [
                { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                { id: 'browse-projects', icon: '🔍', label: 'Browse Projects', badge: 5 },
                { id: 'my-projects', icon: '🏗️', label: 'My Projects' }
            ]},
            { section: 'Work', items: [
                { id: 'quotations', icon: '📋', label: 'Quotations' },
                { id: 'dpr', icon: '📝', label: 'Daily Reports' },
                { id: 'material-tracking', icon: '📦', label: 'Materials' },
                { id: 'tracking', icon: '📍', label: 'Site Tracking' }
            ]},
            { section: 'Account', items: [
                { id: 'payments', icon: '💳', label: 'Payments' },
                { id: 'subscription', icon: '💎', label: 'Subscription' },
                { id: 'reviews', icon: '⭐', label: 'Reviews' }
            ]}
        ],
        vendor: [
            { section: 'Main', items: [
                { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                { id: 'products', icon: '📦', label: 'My Products' },
                { id: 'orders', icon: '🛒', label: 'Orders', badge: 8 }
            ]},
            { section: 'Tools', items: [
                { id: 'price-comparison', icon: '📊', label: 'Price Comparison' },
                { id: 'payments', icon: '💳', label: 'Payments' },
                { id: 'reviews', icon: '⭐', label: 'Reviews' }
            ]}
        ],
        architect: [
            { section: 'Main', items: [
                { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                { id: 'my-services', icon: '✏️', label: 'My Services' },
                { id: 'design-projects', icon: '📐', label: 'Design Projects' }
            ]},
            { section: 'Tools', items: [
                { id: 'portfolio', icon: '🖼️', label: 'Portfolio' },
                { id: 'payments', icon: '💳', label: 'Payments' },
                { id: 'reviews', icon: '⭐', label: 'Reviews' }
            ]}
        ],
        supervisor: [
            { section: 'Main', items: [
                { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                { id: 'assigned-sites', icon: '🏗️', label: 'Assigned Sites' },
                { id: 'dpr', icon: '📝', label: 'Daily Reports' }
            ]},
            { section: 'Tools', items: [
                { id: 'inspections', icon: '🔍', label: 'Inspections' },
                { id: 'tracking', icon: '📍', label: 'Site Tracking' },
                { id: 'material-tracking', icon: '📦', label: 'Materials' },
                { id: 'payments', icon: '💳', label: 'Payments' }
            ]}
        ],
        admin: [
            { section: 'Overview', items: [
                { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                { id: 'admin-users', icon: '👥', label: 'Users', badge: 87 },
                { id: 'admin-projects', icon: '🏗️', label: 'Projects' }
            ]},
            { section: 'Management', items: [
                { id: 'admin-verification', icon: '✅', label: 'Verification' },
                { id: 'admin-payments', icon: '💳', label: 'Payments' },
                { id: 'admin-disputes', icon: '⚠️', label: 'Disputes', badge: 12 },
                { id: 'admin-analytics', icon: '📈', label: 'Analytics' }
            ]}
        ]
    },

    init() {
        this.buildNav();
        this.navigate('dashboard');
    },

    buildNav() {
        const role = MOCK.currentUser?.role || 'client';
        const nav = document.getElementById('sidebar-nav');
        const sections = this.navConfig[role] || this.navConfig.client;
        
        nav.innerHTML = sections.map(section => `
            <div class="nav-section-title">${section.section}</div>
            ${section.items.map(item => `
                <div class="nav-item" data-page="${item.id}" onclick="Router.navigate('${item.id}')">
                    <span class="nav-icon">${item.icon}</span>
                    <span>${item.label}</span>
                    ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
                </div>
            `).join('')}
        `).join('');
    },

    navigate(page) {
        this.currentPage = page;
        
        // Update active nav
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });

        // Render page
        const container = document.getElementById('page-container');
        container.innerHTML = '<div class="animate-in">' + this.getPageContent(page) + '</div>';
        
        // Initialize page-specific JS
        this.initPage(page);
        
        // Scroll to top
        container.scrollTop = 0;
    },

    getPageContent(page) {
        const role = MOCK.currentUser?.role || 'client';
        
        const pageMap = {
            'dashboard': () => role === 'admin' ? AdminPage.render() : DashboardPage.render(role),
            'projects': () => ProjectsPage.renderList(),
            'my-projects': () => ProjectsPage.renderList(),
            'assigned-sites': () => ProjectsPage.renderList(),
            'create-project': () => ProjectsPage.renderCreate(),
            'browse-projects': () => ContractorPage.renderBrowse(),
            'find-contractor': () => ContractorPage.renderFind(),
            'quotations': () => ContractorPage.renderQuotations(),
            'find-architect': () => ArchitectPage.renderFind(),
            'my-services': () => ArchitectPage.renderServices(),
            'design-projects': () => ArchitectPage.renderProjects(),
            'portfolio': () => ArchitectPage.renderPortfolio(),
            'vendor-shop': () => VendorPage.renderShop(),
            'products': () => VendorPage.renderMyProducts(),
            'orders': () => VendorPage.renderOrders(),
            'price-comparison': () => VendorPage.renderComparison(),
            'estimation': () => EstimationPage.render(),
            'agreements': () => AgreementPage.render(),
            'payments': () => PaymentPage.render(),
            'dpr': () => DPRPage.render(),
            'tracking': () => TrackingPage.render(),
            'hire-supervisor': () => SupervisionPage.render(),
            'inspections': () => SupervisionPage.renderInspections(),
            'ai-bid-compare': () => BidComparePage.render(),
            'material-tracking': () => MaterialsPage.render(),
            'reviews': () => ReviewsPage.render(),
            'subscription': () => SubscriptionPage.render(),
            'admin-users': () => AdminPage.renderUsers(),
            'admin-projects': () => AdminPage.renderProjects(),
            'admin-verification': () => AdminPage.renderVerification(),
            'admin-payments': () => AdminPage.renderPayments(),
            'admin-disputes': () => AdminPage.renderDisputes(),
            'admin-analytics': () => AdminPage.renderAnalytics()
        };

        return (pageMap[page] || pageMap['dashboard'])();
    },

    initPage(page) {
        // Call page-specific init after render
        setTimeout(() => {
            if (page === 'estimation') EstimationPage.init?.();
            if (page === 'tracking') TrackingPage.init?.();
            if (page === 'material-tracking') MaterialsPage.init?.();
            if (page === 'admin-analytics' || page === 'dashboard') {
                DashboardPage.initCharts?.();
            }
        }, 100);
    }
};
