// Mock Firebase service for development/testing
// In production, uncomment the code below and configure properly

// const admin = require('firebase-admin')
// const serviceAccount = require('../serviceAccount.json')
// admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount),
//     databaseURL: 'https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app'
// })
// const db = admin.database()

// Mock in-memory storage for development
const mockSessions = {}

const saveSession = async (sessionId, data) => {
    try {
        // Mock implementation - just log and store in memory
        mockSessions[sessionId] = {
            t: Date.now(),
            condition: data.condition || 'UNKNOWN',
            severity: data.severity || 3,
            lat: data.lat || 0,
            lng: data.lng || 0,
            ...data
        }
        console.log('✅ Session saved (mock):', sessionId, mockSessions[sessionId])
        // In production, replace with: await db.ref(`sessions/${sessionId}`).set({...})
    } catch (e) {
        console.log('⚠️  Session save failed:', e.message)
        // Never crash the app if Firebase fails
    }
}

module.exports = { saveSession }