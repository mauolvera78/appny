// Firebase sync layer - Tefi & Mau share data in real-time
// Uses Firestore compat SDK so it works without ES modules.

const firebaseConfig = {
  apiKey: "AIzaSyAq5oclIqsI3jYP1bqQDKO7QE_ujakfbxs",
  authDomain: "ny-tefi-mau.firebaseapp.com",
  projectId: "ny-tefi-mau",
  storageBucket: "ny-tefi-mau.firebasestorage.app",
  messagingSenderId: "516844236665",
  appId: "1:516844236665:web:334495c91e693b84a749a8",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Offline persistence: works without internet, syncs when back online.
db.enablePersistence({ synchronizeTabs: true }).catch(err => {
  console.warn('Firestore offline persistence not available:', err.code);
});

// ============ SYNC STATUS ============
const syncListeners = new Set();
let syncStatus = navigator.onLine ? 'synced' : 'offline';

function setSyncStatus(s) {
  if (s === syncStatus) return;
  syncStatus = s;
  syncListeners.forEach(fn => fn(s));
}

window.addEventListener('online', () => setSyncStatus('synced'));
window.addEventListener('offline', () => setSyncStatus('offline'));

// ============ TRIP DB API ============
window.tripDB = {
  db,

  // Subscribe to live updates from a collection.
  // callback(items[]) is called on every remote change.
  subscribe(collectionName, callback) {
    return db.collection(collectionName).onSnapshot(
      { includeMetadataChanges: false },
      snap => {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setSyncStatus(navigator.onLine ? 'synced' : 'offline');
        callback(items);
      },
      err => {
        console.error('Firestore subscribe error:', err);
        setSyncStatus('offline');
      }
    );
  },

  // Create or update an item (uses item.id as doc id, or generates one).
  async save(collectionName, item) {
    const col = db.collection(collectionName);
    const id = item.id || col.doc().id;
    const data = { ...item, id, updatedAt: Date.now() };
    await col.doc(id).set(data);
    return data;
  },

  // Delete an item by id.
  remove(collectionName, id) {
    return db.collection(collectionName).doc(id).delete();
  },

  // Replace ALL items in a collection (used for "restore default").
  async replaceAll(collectionName, items) {
    const col = db.collection(collectionName);
    const snap = await col.get();
    const batch = db.batch();
    snap.docs.forEach(d => batch.delete(d.ref));
    items.forEach(it => {
      batch.set(col.doc(it.id), { ...it, updatedAt: Date.now() });
    });
    await batch.commit();
  },

  // Seed the collection with defaults ONLY if it's currently empty.
  // Runs once per fresh database.
  async seedIfEmpty(collectionName, items) {
    try {
      // Use server-only read to avoid seeding from a stale cache.
      const snap = await db.collection(collectionName).limit(1).get({ source: 'server' });
      if (snap.empty) {
        const col = db.collection(collectionName);
        const batch = db.batch();
        items.forEach(it => {
          batch.set(col.doc(it.id), { ...it, updatedAt: Date.now() });
        });
        await batch.commit();
        console.log('Seeded', collectionName, 'with', items.length, 'items');
      }
    } catch (e) {
      console.warn('Seed check failed for', collectionName, e.message);
    }
  },

  // Sync status helpers (used by the UI badge).
  getSyncStatus() { return syncStatus; },
  onSyncChange(fn) {
    syncListeners.add(fn);
    return () => syncListeners.delete(fn);
  },
};

console.log('🔥 Firebase ready');
