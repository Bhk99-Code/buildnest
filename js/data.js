// ========================================
// BuildNest — Mock Data
// ========================================

const MOCK = {
    currentUser: null,

    users: {
        client: { id: 'u1', name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'client', avatar: 'RK', phone: '+91 98765 43210', city: 'Mumbai', verified: true },
        contractor: { id: 'u2', name: 'Amit Patel', email: 'amit@example.com', role: 'contractor', avatar: 'AP', phone: '+91 87654 32109', city: 'Mumbai', verified: true, subscription: 'premium' },
        vendor: { id: 'u3', name: 'Priya Sharma', email: 'priya@example.com', role: 'vendor', avatar: 'PS', phone: '+91 76543 21098', city: 'Delhi', verified: true },
        architect: { id: 'u4', name: 'Vikram Singh', email: 'vikram@example.com', role: 'architect', avatar: 'VS', phone: '+91 65432 10987', city: 'Bangalore', verified: true },
        supervisor: { id: 'u5', name: 'Suresh Reddy', email: 'suresh@example.com', role: 'supervisor', avatar: 'SR', phone: '+91 54321 09876', city: 'Hyderabad', verified: true },
        admin: { id: 'u6', name: 'Admin User', email: 'admin@buildnest.com', role: 'admin', avatar: 'AD', phone: '+91 99999 99999', city: 'Mumbai', verified: true }
    },

    projects: [
        { id: 'p1', title: '3BHK Luxury Villa', type: 'residential', client: 'Rajesh Kumar', location: 'Andheri West, Mumbai', plotSize: '2400 sq ft', floors: 3, budget: '₹85,00,000', budgetNum: 8500000, timeline: '14 months', status: 'active', progress: 42, description: 'Premium 3BHK villa with modern amenities, swimming pool, and garden area.', stage: 'Foundation', created: '2025-12-15' },
        { id: 'p2', title: 'Commercial Office Space', type: 'commercial', client: 'Mehta Enterprises', location: 'BKC, Mumbai', plotSize: '5000 sq ft', floors: 5, budget: '₹2,50,00,000', budgetNum: 25000000, timeline: '24 months', status: 'active', progress: 18, description: 'Modern commercial office building with smart infrastructure.', stage: 'Planning', created: '2026-01-20' },
        { id: 'p3', title: 'Kitchen Renovation', type: 'renovation', client: 'Sanjay Verma', location: 'Powai, Mumbai', plotSize: '400 sq ft', floors: 1, budget: '₹12,00,000', budgetNum: 1200000, timeline: '3 months', status: 'completed', progress: 100, description: 'Complete kitchen renovation with modular design and imported fittings.', stage: 'Completed', created: '2025-08-01' },
        { id: 'p4', title: '2BHK Apartment Interior', type: 'renovation', client: 'Neha Joshi', location: 'Thane, Mumbai', plotSize: '1200 sq ft', floors: 1, budget: '₹18,00,000', budgetNum: 1800000, timeline: '4 months', status: 'pending', progress: 0, description: 'Full interior design and execution for 2BHK apartment.', stage: 'Requirements', created: '2026-03-10' },
        { id: 'p5', title: 'Warehouse Construction', type: 'commercial', client: 'Gupta Industries', location: 'Bhiwandi, Mumbai', plotSize: '10000 sq ft', floors: 2, budget: '₹1,20,00,000', budgetNum: 12000000, timeline: '10 months', status: 'active', progress: 65, description: 'Industrial warehouse with loading dock and cold storage facility.', stage: 'Superstructure', created: '2025-06-15' },
        { id: 'p6', title: 'Farmhouse Construction', type: 'residential', client: 'Rahul Desai', location: 'Lonavala', plotSize: '8000 sq ft', floors: 2, budget: '₹1,50,00,000', budgetNum: 15000000, timeline: '18 months', status: 'active', progress: 30, description: 'Eco-friendly farmhouse with solar panels and rainwater harvesting.', stage: 'Foundation', created: '2025-10-01' }
    ],

    contractors: [
        { id: 'c1', name: 'Amit Patel', company: 'Patel Constructions', rating: 4.8, reviews: 47, projects: 34, experience: '12 years', speciality: 'Residential', location: 'Mumbai', avatar: 'AP', verified: true, subscription: 'premium' },
        { id: 'c2', name: 'Mohammed Khan', company: 'Khan Builders', rating: 4.5, reviews: 32, projects: 28, experience: '15 years', speciality: 'Commercial', location: 'Mumbai', avatar: 'MK', verified: true, subscription: 'enterprise' },
        { id: 'c3', name: 'Deepak Nair', company: 'Nair & Sons', rating: 4.7, reviews: 55, projects: 42, experience: '20 years', speciality: 'Residential', location: 'Pune', avatar: 'DN', verified: true, subscription: 'premium' },
        { id: 'c4', name: 'Sunil Yadav', company: 'Yadav Constructions', rating: 4.2, reviews: 18, projects: 15, experience: '8 years', speciality: 'Renovation', location: 'Mumbai', avatar: 'SY', verified: false, subscription: 'basic' },
        { id: 'c5', name: 'Raghav Menon', company: 'Menon Builders', rating: 4.9, reviews: 68, projects: 51, experience: '18 years', speciality: 'Luxury', location: 'Bangalore', avatar: 'RM', verified: true, subscription: 'enterprise' }
    ],

    architects: [
        { id: 'a1', name: 'Vikram Singh', company: 'VS Design Studio', rating: 4.9, reviews: 38, speciality: 'Modern Residential', location: 'Bangalore', avatar: 'VS', portfolio: ['Floor Plans', 'Elevations', '3D Models', 'Structural Drawings'], verified: true },
        { id: 'a2', name: 'Ananya Das', company: 'Das Architecture', rating: 4.7, reviews: 29, speciality: 'Commercial', location: 'Delhi', avatar: 'AD', portfolio: ['Floor Plans', 'Elevations', 'Interior Design'], verified: true },
        { id: 'a3', name: 'Kiran Rao', company: 'Rao & Partners', rating: 4.6, reviews: 45, speciality: 'Sustainable Design', location: 'Mumbai', avatar: 'KR', portfolio: ['Eco Design', '3D Models', 'Landscape'], verified: true }
    ],

    vendors: [
        { id: 'v1', name: 'Priya Sharma', company: 'Sharma Building Materials', rating: 4.6, location: 'Delhi', avatar: 'PS' },
        { id: 'v2', name: 'Ravi Agarwal', company: 'Agarwal Steel Corp', rating: 4.8, location: 'Mumbai', avatar: 'RA' },
        { id: 'v3', name: 'Lakshmi Iyer', company: 'Iyer Cement Supplies', rating: 4.4, location: 'Chennai', avatar: 'LI' }
    ],

    products: [
        { id: 'pr1', name: 'Ultratech OPC 53 Grade', category: 'Cement', price: '₹380/bag', vendor: 'Iyer Cement Supplies', icon: '🏗️', unit: '50kg bag', stock: 500 },
        { id: 'pr2', name: 'TATA Fe500D TMT Bar', category: 'Steel', price: '₹62,000/ton', vendor: 'Agarwal Steel Corp', icon: '🔩', unit: 'per ton', stock: 120 },
        { id: 'pr3', name: 'AAC Blocks (600x200x150)', category: 'Bricks', price: '₹55/piece', vendor: 'Sharma Building Materials', icon: '🧱', unit: 'per piece', stock: 10000 },
        { id: 'pr4', name: 'River Sand (Fine)', category: 'Sand', price: '₹2,800/ton', vendor: 'Sharma Building Materials', icon: '⏳', unit: 'per ton', stock: 200 },
        { id: 'pr5', name: 'Birla White Cement', category: 'Cement', price: '₹850/bag', vendor: 'Iyer Cement Supplies', icon: '🏗️', unit: '50kg bag', stock: 300 },
        { id: 'pr6', name: 'JSW Steel Wire', category: 'Steel', price: '₹75,000/ton', vendor: 'Agarwal Steel Corp', icon: '🔩', unit: 'per ton', stock: 80 },
        { id: 'pr7', name: 'Red Clay Bricks', category: 'Bricks', price: '₹8/piece', vendor: 'Sharma Building Materials', icon: '🧱', unit: 'per piece', stock: 50000 },
        { id: 'pr8', name: 'Asian Paints Apex', category: 'Paint', price: '₹2,400/bucket', vendor: 'Sharma Building Materials', icon: '🎨', unit: '20L bucket', stock: 150 }
    ],

    supervisors: [
        { id: 's1', name: 'Suresh Reddy', experience: '10 years', location: 'Hyderabad', rating: 4.7, reviews: 23, inspections: 156, avatar: 'SR', available: true, speciality: 'Residential' },
        { id: 's2', name: 'Manoj Tiwari', experience: '8 years', location: 'Mumbai', rating: 4.5, reviews: 18, inspections: 112, avatar: 'MT', available: true, speciality: 'Commercial' },
        { id: 's3', name: 'Ganesh Kulkarni', experience: '15 years', location: 'Pune', rating: 4.9, reviews: 42, inspections: 280, avatar: 'GK', available: false, speciality: 'Industrial' },
        { id: 's4', name: 'Arun Mishra', experience: '6 years', location: 'Delhi', rating: 4.3, reviews: 12, inspections: 78, avatar: 'AM', available: true, speciality: 'Renovation' }
    ],

    quotations: [
        { id: 'q1', contractor: 'Amit Patel', project: '3BHK Luxury Villa', amount: '₹78,50,000', timeline: '12 months', scope: 'Full construction including finishing', materials: 'Included', status: 'pending' },
        { id: 'q2', contractor: 'Mohammed Khan', project: '3BHK Luxury Villa', amount: '₹82,00,000', timeline: '14 months', scope: 'Full construction with premium materials', materials: 'Included', status: 'pending' },
        { id: 'q3', contractor: 'Deepak Nair', project: 'Farmhouse Construction', amount: '₹1,35,00,000', timeline: '16 months', scope: 'Complete construction with landscaping', materials: 'Partially included', status: 'accepted' }
    ],

    milestones: [
        { id: 'm1', project: 'p1', title: 'Foundation & Basement', amount: '₹12,75,000', percentage: 15, status: 'completed' },
        { id: 'm2', project: 'p1', title: 'Ground Floor Structure', amount: '₹21,25,000', percentage: 25, status: 'active' },
        { id: 'm3', project: 'p1', title: 'First Floor Structure', amount: '₹17,00,000', percentage: 20, status: 'pending' },
        { id: 'm4', project: 'p1', title: 'Roof & Waterproofing', amount: '₹8,50,000', percentage: 10, status: 'pending' },
        { id: 'm5', project: 'p1', title: 'Electrical & Plumbing', amount: '₹12,75,000', percentage: 15, status: 'pending' },
        { id: 'm6', project: 'p1', title: 'Finishing & Handover', amount: '₹12,75,000', percentage: 15, status: 'pending' }
    ],

    dprReports: [
        { id: 'd1', date: '2026-03-24', project: 'p1', workDone: 'Column casting completed for Section B. Curing started for Section A columns.', laborCount: 18, materialUsed: 'Cement: 40 bags, Steel: 2 tons, Sand: 5 tons', issues: 'Minor delay due to rain', photos: 4 },
        { id: 'd2', date: '2026-03-23', project: 'p1', workDone: 'Steel binding for beams. Formwork for Column C1-C8.', laborCount: 22, materialUsed: 'Steel: 3 tons, Plywood: 50 sheets', issues: 'None', photos: 6 },
        { id: 'd3', date: '2026-03-22', project: 'p1', workDone: 'Excavation for footing completed. PCC work started.', laborCount: 15, materialUsed: 'Cement: 25 bags, Gravel: 8 tons', issues: 'Soil condition requires deeper footing', photos: 3 }
    ],

    notifications: [
        { id: 'n1', type: 'lead', text: 'New project posted: 2BHK Apartment Interior in Thane', time: '5 min ago', read: false, link: 'projects' },
        { id: 'n2', type: 'payment', text: 'Payment of ₹12,75,000 released for Foundation milestone', time: '1 hour ago', read: false, link: 'payments' },
        { id: 'n3', type: 'dpr', text: 'DPR uploaded for 3BHK Luxury Villa', time: '2 hours ago', read: false, link: 'dpr' },
        { id: 'n4', type: 'update', text: 'Quotation received from Mohammed Khan', time: '3 hours ago', read: true, link: 'quotations' },
        { id: 'n5', type: 'alert', text: 'Project timeline delay alert: Commercial Office Space', time: '5 hours ago', read: true, link: 'projects' }
    ],

    chatContacts: [
        { id: 'ch1', name: 'Amit Patel', avatar: 'AP', lastMsg: 'Steel delivery confirmed for tomorrow', time: '10:30 AM', unread: 2 },
        { id: 'ch2', name: 'Vikram Singh', avatar: 'VS', lastMsg: 'Updated floor plans attached', time: 'Yesterday', unread: 0 },
        { id: 'ch3', name: 'Priya Sharma', avatar: 'PS', lastMsg: 'Cement order dispatched', time: 'Yesterday', unread: 1 },
        { id: 'ch4', name: 'Suresh Reddy', avatar: 'SR', lastMsg: 'Inspection report ready', time: '2 days ago', unread: 0 }
    ],

    chatMessages: [
        { sender: 'them', text: 'Hi Rajesh, the steel delivery is confirmed for tomorrow morning.', time: '10:28 AM' },
        { sender: 'me', text: 'Great! What time can we expect it?', time: '10:29 AM' },
        { sender: 'them', text: 'Around 8:30 AM. I\'ll be on site to supervise the unloading.', time: '10:30 AM' },
        { sender: 'me', text: 'Perfect. Please share the delivery challan once done.', time: '10:31 AM' },
        { sender: 'them', text: 'Sure, will do. Also, the beam formwork will start day after tomorrow.', time: '10:32 AM' }
    ],

    reviews: [
        { id: 'r1', reviewer: 'Rajesh Kumar', reviewerAvatar: 'RK', target: 'Amit Patel', rating: 5, text: 'Excellent work on our villa project. Very professional and timely delivery. Highly recommended!', date: '2026-02-15', project: '2BHK Apartment Renovation' },
        { id: 'r2', reviewer: 'Neha Joshi', reviewerAvatar: 'NJ', target: 'Amit Patel', rating: 4, text: 'Good quality construction. Minor delays but overall satisfied with the outcome.', date: '2026-01-20', project: 'Office Interior' },
        { id: 'r3', reviewer: 'Amit Patel', reviewerAvatar: 'AP', target: 'Rajesh Kumar', rating: 5, text: 'Great client to work with. Clear requirements and timely payments.', date: '2026-02-16', project: '2BHK Apartment Renovation' }
    ],

    materials: {
        cement: { total: 500, used: 320, remaining: 180, unit: 'bags', icon: '🏗️', trend: [40, 35, 45, 50, 42, 38, 55, 48] },
        steel: { total: 25, used: 15, remaining: 10, unit: 'tons', icon: '🔩', trend: [2, 3, 2, 1, 3, 2, 1, 2] },
        bricks: { total: 15000, used: 8500, remaining: 6500, unit: 'pieces', icon: '🧱', trend: [1200, 1500, 1100, 1000, 1400, 800, 900, 1000] },
        sand: { total: 80, used: 52, remaining: 28, unit: 'tons', icon: '⏳', trend: [8, 6, 7, 5, 9, 7, 6, 8] }
    },

    subscriptionPlans: [
        { name: 'Basic', price: '₹999', period: '/month', features: ['Up to 3 active projects', 'Basic lead alerts', 'Email support', 'Standard profile listing', 'Monthly analytics'], color: 'var(--text-secondary)' },
        { name: 'Premium', price: '₹2,499', period: '/month', features: ['Up to 15 active projects', 'Priority lead alerts', 'Phone & email support', 'Featured profile listing', 'Weekly analytics', 'Quotation templates', 'Document storage (5GB)'], popular: true, color: 'var(--primary)' },
        { name: 'Enterprise', price: '₹4,999', period: '/month', features: ['Unlimited projects', 'Instant lead alerts', '24/7 Priority support', 'Top profile listing', 'Real-time analytics', 'Custom templates', 'Unlimited storage', 'API access', 'Multi-city expansion'], color: 'var(--accent-emerald)' }
    ],

    adminStats: {
        totalUsers: 12458,
        activeProjects: 3421,
        pendingVerifications: 87,
        totalRevenue: '₹8.2 Cr',
        disputes: 12
    }
};
