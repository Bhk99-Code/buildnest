const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

console.log('Project ID:', serviceAccount.project_id);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
db.collection('_test').doc('ping').set({ msg: 'test' }).then(() => {
    console.log('✅ Firestore works!');
    process.exit(0);
}).catch(err => {
    console.error('❌ Error:', err.code, err.message);
    process.exit(1);
});