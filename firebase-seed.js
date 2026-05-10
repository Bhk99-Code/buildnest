// ========================================
// BuildNest — Firebase Firestore Seed Script
// Run this once to populate your Firestore database
// ========================================
// 
// SETUP INSTRUCTIONS:
// 1. Create a Firebase project at https://console.firebase.google.com
// 2. Enable Firestore Database (Start in test mode)
// 3. Go to Project Settings > Service Accounts > Generate New Private Key
// 4. Save the JSON key file as "serviceAccountKey.json" in this folder
// 5. Run: npm install firebase-admin
// 6. Run: node firebase-seed.js
// ========================================

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db1 = admin.firestore();

const { Firestore } = require('@google-cloud/firestore');

const db = new Firestore({
  // This must match the ID in your JSON file
  projectId: 'buildnest2503', 
  
  // Path to your JSON file
  keyFilename: './serviceAccountKey.json', 
  
  // Explicitly set this to avoid the "NOT_FOUND" error 
  // if you have multiple databases
  databaseId: 'test' 
});

// ─── Helper: batch write with auto-commit ────
async function batchWrite(collectionName, documents) {
    try {
        const batch = db.batch();
        documents.forEach(doc => {
            const docId = doc.id || db.collection(collectionName).doc().id;
            const ref = db.collection(collectionName).doc(docId);
            const { id, ...data } = doc;
            batch.set(ref, {
                ...data,
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
        });
        await batch.commit();
        console.log(`✅ ${collectionName}: ${documents.length} documents written`);
    } catch (error) {
        console.error(`❌ Error writing ${collectionName}:`, error.message);
        console.error('Full error:', error);
        throw error;
    }
}

// ─── Helper: write a single document ────
async function writeDoc(collectionName, docId, data) {
    await db.collection(collectionName).doc(docId).set({
        ...data,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log(`✅ ${collectionName}/${docId}: written`);
}

// ========================================
// SEED DATA
// ========================================

async function seedDatabase() {
    try {
        console.log('🚀 Starting BuildNest database seed...\n');

        // ─── 1. USERS ────────────────────────────
        const users = [
            { id: 'u1', name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'client', avatar: 'RK', phone: '+91 98765 43210', city: 'Mumbai', verified: true },
            { id: 'u2', name: 'Amit Patel', email: 'amit@example.com', role: 'contractor', avatar: 'AP', phone: '+91 87654 32109', city: 'Mumbai', verified: true, subscription: 'premium' },
            { id: 'u3', name: 'Priya Sharma', email: 'priya@example.com', role: 'vendor', avatar: 'PS', phone: '+91 76543 21098', city: 'Delhi', verified: true },
            { id: 'u4', name: 'Vikram Singh', email: 'vikram@example.com', role: 'architect', avatar: 'VS', phone: '+91 65432 10987', city: 'Bangalore', verified: true },
            { id: 'u5', name: 'Suresh Reddy', email: 'suresh@example.com', role: 'supervisor', avatar: 'SR', phone: '+91 54321 09876', city: 'Hyderabad', verified: true },
            { id: 'u6', name: 'Admin User', email: 'admin@buildnest.com', role: 'admin', avatar: 'AD', phone: '+91 99999 99999', city: 'Mumbai', verified: true }
        ];
        await batchWrite('users', users);

        // ─── 2. PROJECTS ─────────────────────────
        const projects = [
            { id: 'p1', title: '3BHK Luxury Villa', type: 'residential', client: 'Rajesh Kumar', clientId: 'u1', location: 'Andheri West, Mumbai', plotSize: '2400 sq ft', floors: 3, budget: '₹85,00,000', budgetNum: 8500000, timeline: '14 months', status: 'active', progress: 42, description: 'Premium 3BHK villa with modern amenities, swimming pool, and garden area.', stage: 'Foundation', created: '2025-12-15' },
            { id: 'p2', title: 'Commercial Office Space', type: 'commercial', client: 'Mehta Enterprises', clientId: 'u1', location: 'BKC, Mumbai', plotSize: '5000 sq ft', floors: 5, budget: '₹2,50,00,000', budgetNum: 25000000, timeline: '24 months', status: 'active', progress: 18, description: 'Modern commercial office building with smart infrastructure.', stage: 'Planning', created: '2026-01-20' },
            { id: 'p3', title: 'Kitchen Renovation', type: 'renovation', client: 'Sanjay Verma', clientId: 'u1', location: 'Powai, Mumbai', plotSize: '400 sq ft', floors: 1, budget: '₹12,00,000', budgetNum: 1200000, timeline: '3 months', status: 'completed', progress: 100, description: 'Complete kitchen renovation with modular design and imported fittings.', stage: 'Completed', created: '2025-08-01' },
            { id: 'p4', title: '2BHK Apartment Interior', type: 'renovation', client: 'Neha Joshi', clientId: 'u1', location: 'Thane, Mumbai', plotSize: '1200 sq ft', floors: 1, budget: '₹18,00,000', budgetNum: 1800000, timeline: '4 months', status: 'pending', progress: 0, description: 'Full interior design and execution for 2BHK apartment.', stage: 'Requirements', created: '2026-03-10' },
            { id: 'p5', title: 'Warehouse Construction', type: 'commercial', client: 'Gupta Industries', clientId: 'u1', location: 'Bhiwandi, Mumbai', plotSize: '10000 sq ft', floors: 2, budget: '₹1,20,00,000', budgetNum: 12000000, timeline: '10 months', status: 'active', progress: 65, description: 'Industrial warehouse with loading dock and cold storage facility.', stage: 'Superstructure', created: '2025-06-15' },
            { id: 'p6', title: 'Farmhouse Construction', type: 'residential', client: 'Rahul Desai', clientId: 'u1', location: 'Lonavala', plotSize: '8000 sq ft', floors: 2, budget: '₹1,50,00,000', budgetNum: 15000000, timeline: '18 months', status: 'active', progress: 30, description: 'Eco-friendly farmhouse with solar panels and rainwater harvesting.', stage: 'Foundation', created: '2025-10-01' }
        ];
        await batchWrite('projects', projects);

        // ─── 3. CONTRACTORS ──────────────────────
        const contractors = [
            { id: 'c1', name: 'Amit Patel', company: 'Patel Constructions', rating: 4.8, reviews: 47, projects: 34, experience: '12 years', speciality: 'Residential', location: 'Mumbai', avatar: 'AP', verified: true, subscription: 'premium' },
            { id: 'c2', name: 'Mohammed Khan', company: 'Khan Builders', rating: 4.5, reviews: 32, projects: 28, experience: '15 years', speciality: 'Commercial', location: 'Mumbai', avatar: 'MK', verified: true, subscription: 'enterprise' },
            { id: 'c3', name: 'Deepak Nair', company: 'Nair & Sons', rating: 4.7, reviews: 55, projects: 42, experience: '20 years', speciality: 'Residential', location: 'Pune', avatar: 'DN', verified: true, subscription: 'premium' },
            { id: 'c4', name: 'Sunil Yadav', company: 'Yadav Constructions', rating: 4.2, reviews: 18, projects: 15, experience: '8 years', speciality: 'Renovation', location: 'Mumbai', avatar: 'SY', verified: false, subscription: 'basic' },
            { id: 'c5', name: 'Raghav Menon', company: 'Menon Builders', rating: 4.9, reviews: 68, projects: 51, experience: '18 years', speciality: 'Luxury', location: 'Bangalore', avatar: 'RM', verified: true, subscription: 'enterprise' }
        ];
        await batchWrite('contractors', contractors);

        // ─── 4. ARCHITECTS ───────────────────────
        const architects = [
            { id: 'a1', name: 'Vikram Singh', company: 'VS Design Studio', rating: 4.9, reviews: 38, speciality: 'Modern Residential', location: 'Bangalore', avatar: 'VS', portfolio: ['Floor Plans', 'Elevations', '3D Models', 'Structural Drawings'], verified: true },
            { id: 'a2', name: 'Ananya Das', company: 'Das Architecture', rating: 4.7, reviews: 29, speciality: 'Commercial', location: 'Delhi', avatar: 'AD', portfolio: ['Floor Plans', 'Elevations', 'Interior Design'], verified: true },
            { id: 'a3', name: 'Kiran Rao', company: 'Rao & Partners', rating: 4.6, reviews: 45, speciality: 'Sustainable Design', location: 'Mumbai', avatar: 'KR', portfolio: ['Eco Design', '3D Models', 'Landscape'], verified: true }
        ];
        await batchWrite('architects', architects);

        // ─── 5. VENDORS ──────────────────────────
        const vendors = [
            { id: 'v1', name: 'Priya Sharma', company: 'Sharma Building Materials', rating: 4.6, location: 'Delhi', avatar: 'PS' },
            { id: 'v2', name: 'Ravi Agarwal', company: 'Agarwal Steel Corp', rating: 4.8, location: 'Mumbai', avatar: 'RA' },
            { id: 'v3', name: 'Lakshmi Iyer', company: 'Iyer Cement Supplies', rating: 4.4, location: 'Chennai', avatar: 'LI' }
        ];
        await batchWrite('vendors', vendors);

        // ─── 6. PRODUCTS ─────────────────────────
        const products = [
            { id: 'pr1', name: 'Ultratech OPC 53 Grade', category: 'Cement', price: '₹380/bag', vendor: 'Iyer Cement Supplies', vendorId: 'v3', icon: '🏗️', unit: '50kg bag', stock: 500 },
            { id: 'pr2', name: 'TATA Fe500D TMT Bar', category: 'Steel', price: '₹62,000/ton', vendor: 'Agarwal Steel Corp', vendorId: 'v2', icon: '🔩', unit: 'per ton', stock: 120 },
            { id: 'pr3', name: 'AAC Blocks (600x200x150)', category: 'Bricks', price: '₹55/piece', vendor: 'Sharma Building Materials', vendorId: 'v1', icon: '🧱', unit: 'per piece', stock: 10000 },
            { id: 'pr4', name: 'River Sand (Fine)', category: 'Sand', price: '₹2,800/ton', vendor: 'Sharma Building Materials', vendorId: 'v1', icon: '⏳', unit: 'per ton', stock: 200 },
            { id: 'pr5', name: 'Birla White Cement', category: 'Cement', price: '₹850/bag', vendor: 'Iyer Cement Supplies', vendorId: 'v3', icon: '🏗️', unit: '50kg bag', stock: 300 },
            { id: 'pr6', name: 'JSW Steel Wire', category: 'Steel', price: '₹75,000/ton', vendor: 'Agarwal Steel Corp', vendorId: 'v2', icon: '🔩', unit: 'per ton', stock: 80 },
            { id: 'pr7', name: 'Red Clay Bricks', category: 'Bricks', price: '₹8/piece', vendor: 'Sharma Building Materials', vendorId: 'v1', icon: '🧱', unit: 'per piece', stock: 50000 },
            { id: 'pr8', name: 'Asian Paints Apex', category: 'Paint', price: '₹2,400/bucket', vendor: 'Sharma Building Materials', vendorId: 'v1', icon: '🎨', unit: '20L bucket', stock: 150 }
        ];
        await batchWrite('products', products);

        // ─── 7. SUPERVISORS ──────────────────────
        const supervisors = [
            { id: 's1', name: 'Suresh Reddy', experience: '10 years', location: 'Hyderabad', rating: 4.7, reviews: 23, inspections: 156, avatar: 'SR', available: true, speciality: 'Residential' },
            { id: 's2', name: 'Manoj Tiwari', experience: '8 years', location: 'Mumbai', rating: 4.5, reviews: 18, inspections: 112, avatar: 'MT', available: true, speciality: 'Commercial' },
            { id: 's3', name: 'Ganesh Kulkarni', experience: '15 years', location: 'Pune', rating: 4.9, reviews: 42, inspections: 280, avatar: 'GK', available: false, speciality: 'Industrial' },
            { id: 's4', name: 'Arun Mishra', experience: '6 years', location: 'Delhi', rating: 4.3, reviews: 12, inspections: 78, avatar: 'AM', available: true, speciality: 'Renovation' }
        ];
        await batchWrite('supervisors', supervisors);

        // ─── 8. QUOTATIONS ───────────────────────
        const quotations = [
            { id: 'q1', contractor: 'Amit Patel', contractorId: 'c1', project: '3BHK Luxury Villa', projectId: 'p1', amount: '₹78,50,000', amountNum: 7850000, timeline: '12 months', scope: 'Full construction including finishing', materials: 'Included', status: 'pending' },
            { id: 'q2', contractor: 'Mohammed Khan', contractorId: 'c2', project: '3BHK Luxury Villa', projectId: 'p1', amount: '₹82,00,000', amountNum: 8200000, timeline: '14 months', scope: 'Full construction with premium materials', materials: 'Included', status: 'pending' },
            { id: 'q3', contractor: 'Deepak Nair', contractorId: 'c3', project: 'Farmhouse Construction', projectId: 'p6', amount: '₹1,35,00,000', amountNum: 13500000, timeline: '16 months', scope: 'Complete construction with landscaping', materials: 'Partially included', status: 'accepted' }
        ];
        await batchWrite('quotations', quotations);

        // ─── 9. MILESTONES ───────────────────────
        const milestones = [
            { id: 'm1', project: 'p1', title: 'Foundation & Basement', amount: '₹12,75,000', amountNum: 1275000, percentage: 15, status: 'completed' },
            { id: 'm2', project: 'p1', title: 'Ground Floor Structure', amount: '₹21,25,000', amountNum: 2125000, percentage: 25, status: 'active' },
            { id: 'm3', project: 'p1', title: 'First Floor Structure', amount: '₹17,00,000', amountNum: 1700000, percentage: 20, status: 'pending' },
            { id: 'm4', project: 'p1', title: 'Roof & Waterproofing', amount: '₹8,50,000', amountNum: 850000, percentage: 10, status: 'pending' },
            { id: 'm5', project: 'p1', title: 'Electrical & Plumbing', amount: '₹12,75,000', amountNum: 1275000, percentage: 15, status: 'pending' },
            { id: 'm6', project: 'p1', title: 'Finishing & Handover', amount: '₹12,75,000', amountNum: 1275000, percentage: 15, status: 'pending' }
        ];
        await batchWrite('milestones', milestones);

        // ─── 10. DPR REPORTS ─────────────────────
        const dprReports = [
            { id: 'd1', date: '2026-03-24', project: 'p1', workDone: 'Column casting completed for Section B. Curing started for Section A columns.', laborCount: 18, materialUsed: 'Cement: 40 bags, Steel: 2 tons, Sand: 5 tons', issues: 'Minor delay due to rain', photos: 4 },
            { id: 'd2', date: '2026-03-23', project: 'p1', workDone: 'Steel binding for beams. Formwork for Column C1-C8.', laborCount: 22, materialUsed: 'Steel: 3 tons, Plywood: 50 sheets', issues: 'None', photos: 6 },
            { id: 'd3', date: '2026-03-22', project: 'p1', workDone: 'Excavation for footing completed. PCC work started.', laborCount: 15, materialUsed: 'Cement: 25 bags, Gravel: 8 tons', issues: 'Soil condition requires deeper footing', photos: 3 }
        ];
        await batchWrite('dprReports', dprReports);

        // ─── 11. NOTIFICATIONS ───────────────────
        const notifications = [
            { id: 'n1', userId: 'u1', type: 'lead', text: 'New project posted: 2BHK Apartment Interior in Thane', time: '5 min ago', read: false, link: 'projects' },
            { id: 'n2', userId: 'u1', type: 'payment', text: 'Payment of ₹12,75,000 released for Foundation milestone', time: '1 hour ago', read: false, link: 'payments' },
            { id: 'n3', userId: 'u1', type: 'dpr', text: 'DPR uploaded for 3BHK Luxury Villa', time: '2 hours ago', read: false, link: 'dpr' },
            { id: 'n4', userId: 'u1', type: 'update', text: 'Quotation received from Mohammed Khan', time: '3 hours ago', read: true, link: 'quotations' },
            { id: 'n5', userId: 'u1', type: 'alert', text: 'Project timeline delay alert: Commercial Office Space', time: '5 hours ago', read: true, link: 'projects' }
        ];
        await batchWrite('notifications', notifications);

        // ─── 12. CHAT CONTACTS ───────────────────
        const chatContacts = [
            { id: 'ch1', userId: 'u1', contactId: 'u2', name: 'Amit Patel', avatar: 'AP', lastMsg: 'Steel delivery confirmed for tomorrow', time: '10:30 AM', unread: 2 },
            { id: 'ch2', userId: 'u1', contactId: 'u4', name: 'Vikram Singh', avatar: 'VS', lastMsg: 'Updated floor plans attached', time: 'Yesterday', unread: 0 },
            { id: 'ch3', userId: 'u1', contactId: 'u3', name: 'Priya Sharma', avatar: 'PS', lastMsg: 'Cement order dispatched', time: 'Yesterday', unread: 1 },
            { id: 'ch4', userId: 'u1', contactId: 'u5', name: 'Suresh Reddy', avatar: 'SR', lastMsg: 'Inspection report ready', time: '2 days ago', unread: 0 }
        ];
        await batchWrite('chatContacts', chatContacts);

        // ─── 13. CHAT MESSAGES (subcollection under chats) ───
        const chatId = 'chat_u1_u2'; // conversation between Rajesh & Amit
        const chatMessages = [
            { sender: 'u2', text: 'Hi Rajesh, the steel delivery is confirmed for tomorrow morning.', time: '10:28 AM', timestamp: admin.firestore.Timestamp.fromDate(new Date('2026-03-25T10:28:00')) },
            { sender: 'u1', text: 'Great! What time can we expect it?', time: '10:29 AM', timestamp: admin.firestore.Timestamp.fromDate(new Date('2026-03-25T10:29:00')) },
            { sender: 'u2', text: "Around 8:30 AM. I'll be on site to supervise the unloading.", time: '10:30 AM', timestamp: admin.firestore.Timestamp.fromDate(new Date('2026-03-25T10:30:00')) },
            { sender: 'u1', text: 'Perfect. Please share the delivery challan once done.', time: '10:31 AM', timestamp: admin.firestore.Timestamp.fromDate(new Date('2026-03-25T10:31:00')) },
            { sender: 'u2', text: 'Sure, will do. Also, the beam formwork will start day after tomorrow.', time: '10:32 AM', timestamp: admin.firestore.Timestamp.fromDate(new Date('2026-03-25T10:32:00')) }
        ];
        // Write chat metadata
        await writeDoc('chats', chatId, { participants: ['u1', 'u2'], lastMessage: chatMessages[chatMessages.length - 1].text, updatedAt: admin.firestore.FieldValue.serverTimestamp() });
        // Write messages as subcollection
        const msgBatch = db.batch();
        chatMessages.forEach((msg, i) => {
            const ref = db.collection('chats').doc(chatId).collection('messages').doc(`msg_${i + 1}`);
            msgBatch.set(ref, msg);
        });
        await msgBatch.commit();
        console.log(`✅ chats/${chatId}/messages: ${chatMessages.length} messages written`);

        // ─── 14. REVIEWS ─────────────────────────
        const reviews = [
            { id: 'r1', reviewer: 'Rajesh Kumar', reviewerId: 'u1', reviewerAvatar: 'RK', target: 'Amit Patel', targetId: 'c1', rating: 5, text: 'Excellent work on our villa project. Very professional and timely delivery. Highly recommended!', date: '2026-02-15', project: '2BHK Apartment Renovation' },
            { id: 'r2', reviewer: 'Neha Joshi', reviewerId: 'u1', reviewerAvatar: 'NJ', target: 'Amit Patel', targetId: 'c1', rating: 4, text: 'Good quality construction. Minor delays but overall satisfied with the outcome.', date: '2026-01-20', project: 'Office Interior' },
            { id: 'r3', reviewer: 'Amit Patel', reviewerId: 'u2', reviewerAvatar: 'AP', target: 'Rajesh Kumar', targetId: 'u1', rating: 5, text: 'Great client to work with. Clear requirements and timely payments.', date: '2026-02-16', project: '2BHK Apartment Renovation' }
        ];
        await batchWrite('reviews', reviews);

        // ─── 15. MATERIALS (per-project tracking) ───
        await writeDoc('materials', 'p1', {
            projectId: 'p1',
            cement: { total: 500, used: 320, remaining: 180, unit: 'bags', icon: '🏗️', trend: [40, 35, 45, 50, 42, 38, 55, 48] },
            steel: { total: 25, used: 15, remaining: 10, unit: 'tons', icon: '🔩', trend: [2, 3, 2, 1, 3, 2, 1, 2] },
            bricks: { total: 15000, used: 8500, remaining: 6500, unit: 'pieces', icon: '🧱', trend: [1200, 1500, 1100, 1000, 1400, 800, 900, 1000] },
            sand: { total: 80, used: 52, remaining: 28, unit: 'tons', icon: '⏳', trend: [8, 6, 7, 5, 9, 7, 6, 8] }
        });

        // ─── 16. SUBSCRIPTION PLANS ──────────────
        const subscriptionPlans = [
            { id: 'basic', name: 'Basic', price: '₹999', priceNum: 999, period: '/month', features: ['Up to 3 active projects', 'Basic lead alerts', 'Email support', 'Standard profile listing', 'Monthly analytics'], color: 'var(--text-secondary)' },
            { id: 'premium', name: 'Premium', price: '₹2,499', priceNum: 2499, period: '/month', features: ['Up to 15 active projects', 'Priority lead alerts', 'Phone & email support', 'Featured profile listing', 'Weekly analytics', 'Quotation templates', 'Document storage (5GB)'], popular: true, color: 'var(--primary)' },
            { id: 'enterprise', name: 'Enterprise', price: '₹4,999', priceNum: 4999, period: '/month', features: ['Unlimited projects', 'Instant lead alerts', '24/7 Priority support', 'Top profile listing', 'Real-time analytics', 'Custom templates', 'Unlimited storage', 'API access', 'Multi-city expansion'], color: 'var(--accent-emerald)' }
        ];
        await batchWrite('subscriptionPlans', subscriptionPlans);

        // ─── 17. ADMIN STATS (singleton doc) ─────
        await writeDoc('config', 'adminStats', {
            totalUsers: 12458,
            activeProjects: 3421,
            pendingVerifications: 87,
            totalRevenue: '₹8.2 Cr',
            disputes: 12
        }, true);

        console.log('\n🎉 Database seeded successfully!');
        console.log('\n📁 Firestore Collections Created:');
        console.log('   ├── users (6 docs)');
        console.log('   ├── projects (6 docs)');
        console.log('   ├── contractors (5 docs)');
        console.log('   ├── architects (3 docs)');
        console.log('   ├── vendors (3 docs)');
        console.log('   ├── products (8 docs)');
        console.log('   ├── supervisors (4 docs)');
        console.log('   ├── quotations (3 docs)');
        console.log('   ├── milestones (6 docs)');
        console.log('   ├── dprReports (3 docs)');
        console.log('   ├── notifications (5 docs)');
        console.log('   ├── chatContacts (4 docs)');
        console.log('   ├── chats/chat_u1_u2/messages (5 msgs)');
        console.log('   ├── reviews (3 docs)');
        console.log('   ├── materials (1 doc)');
        console.log('   ├── subscriptionPlans (3 docs)');
        console.log('   └── config/adminStats (1 doc)');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
