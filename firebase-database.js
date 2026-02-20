// Firebase Configuration - REPLACE THESE VALUES with your own from Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyBDrqiuKmxWzxRb6-dsqYTUxvDfX9MnBcM",
    authDomain: "ballisos-website.firebaseapp.com",
    projectId: "ballisos-website",
    storageBucket: "ballisos-website.firebasestorage.app",
    messagingSenderId: "908715272432",
    appId: "1:908715272432:web:bab1d5bf94a40f0e2bba35   "
};

// Initialize Firebase
let db;
let auth;

function initFirebase() {
    if (typeof firebase === 'undefined') {
        console.error('Firebase SDK not loaded');
        return false;
    }
    
    // Check if already initialized
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    
    db = firebase.firestore();
    auth = firebase.auth();
    
    console.log('Firebase initialized successfully');
    return true;
}

// ===== Database Operations =====

// Save newsletter subscriber
async function saveNewsletterSubscriber(data) {
    if (!db) {
        console.error('Database not initialized');
        return false;
    }
    
    try {
        await db.collection('newsletter').add({
            name: data.name,
            email: data.email,
            preorder: data.preorder,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            date: new Date().toISOString()
        });
        console.log('Newsletter subscriber saved to database');
        return true;
    } catch (error) {
        console.error('Error saving newsletter subscriber:', error);
        return false;
    }
}

// Save contact form submission
async function saveContactSubmission(data) {
    if (!db) {
        console.error('Database not initialized');
        return false;
    }
    
    try {
        await db.collection('contacts').add({
            name: data.name,
            email: data.email,
            subject: data.subject,
            message: data.message,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            date: new Date().toISOString(),
            status: 'new'
        });
        console.log('Contact submission saved to database');
        return true;
    } catch (error) {
        console.error('Error saving contact submission:', error);
        return false;
    }
}

// Save join application
async function saveJoinApplication(data) {
    if (!db) {
        console.error('Database not initialized');
        return false;
    }
    
    try {
        await db.collection('applications').add({
            name: data.name,
            email: data.email,
            discord: data.discord,
            role: data.role,
            experience: data.experience,
            motivation: data.motivation,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            date: new Date().toISOString(),
            status: 'pending'
        });
        console.log('Join application saved to database');
        return true;
    } catch (error) {
        console.error('Error saving join application:', error);
        return false;
    }
}

// ===== Admin Functions =====

// Admin login
async function adminLogin(email, password) {
    if (!auth) {
        console.error('Auth not initialized');
        return false;
    }
    
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        console.log('Admin logged in:', userCredential.user.email);
        return true;
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed: ' + error.message);
        return false;
    }
}

// Admin logout
async function adminLogout() {
    if (!auth) return;
    
    try {
        await auth.signOut();
        console.log('Admin logged out');
    } catch (error) {
        console.error('Logout error:', error);
    }
}

// Check if admin is logged in
function checkAdminAuth() {
    if (!auth) return false;
    
    return new Promise((resolve) => {
        auth.onAuthStateChanged((user) => {
            if (user) {
                console.log('Admin authenticated:', user.email);
                resolve(true);
            } else {
                resolve(false);
            }
        });
    });
}

// Get all newsletter subscribers
async function getNewsletterSubscribers() {
    if (!db) return [];
    
    try {
        const snapshot = await db.collection('newsletter')
            .orderBy('timestamp', 'desc')
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error fetching newsletter subscribers:', error);
        return [];
    }
}

// Get all contact submissions
async function getContactSubmissions() {
    if (!db) return [];
    
    try {
        const snapshot = await db.collection('contacts')
            .orderBy('timestamp', 'desc')
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error fetching contact submissions:', error);
        return [];
    }
}

// Get all join applications
async function getJoinApplications() {
    if (!db) return [];
    
    try {
        const snapshot = await db.collection('applications')
            .orderBy('timestamp', 'desc')
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error fetching join applications:', error);
        return [];
    }
}

// Update contact status
async function updateContactStatus(contactId, status) {
    if (!db) return false;
    
    try {
        await db.collection('contacts').doc(contactId).update({
            status: status,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        return true;
    } catch (error) {
        console.error('Error updating contact status:', error);
        return false;
    }
}

// Update application status
async function updateApplicationStatus(appId, status) {
    if (!db) return false;
    
    try {
        await db.collection('applications').doc(appId).update({
            status: status,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        return true;
    } catch (error) {
        console.error('Error updating application status:', error);
        return false;
    }
}

// Delete subscriber
async function deleteSubscriber(subscriberId) {
    if (!db) return false;
    
    try {
        await db.collection('newsletter').doc(subscriberId).delete();
        return true;
    } catch (error) {
        console.error('Error deleting subscriber:', error);
        return false;
    }
}

// Delete contact
async function deleteContact(contactId) {
    if (!db) return false;
    
    try {
        await db.collection('contacts').doc(contactId).delete();
        return true;
    } catch (error) {
        console.error('Error deleting contact:', error);
        return false;
    }
}

// Delete application
async function deleteApplication(appId) {
    if (!db) return false;
    
    try {
        await db.collection('applications').doc(appId).delete();
        return true;
    } catch (error) {
        console.error('Error deleting application:', error);
        return false;
    }
}

// Export data to CSV
function exportToCSV(data, filename) {
    if (!data || data.length === 0) {
        alert('No data to export');
        return;
    }
    
    const headers = Object.keys(data[0]).filter(key => key !== 'id').join(',');
    const rows = data.map(item => {
        return Object.keys(item)
            .filter(key => key !== 'id')
            .map(key => {
                let value = item[key];
                if (typeof value === 'string') {
                    // Escape quotes and wrap in quotes if contains comma
                    value = value.replace(/"/g, '""');
                    if (value.includes(',')) {
                        value = `"${value}"`;
                    }
                }
                return value;
            })
            .join(',');
    });
    
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}
