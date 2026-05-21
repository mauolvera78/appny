// Shared utilities + icons + storage hook
const { useState, useEffect, useMemo, useRef } = React;

// ====== STORAGE ======
const STORAGE_PREFIX = 'ny2026:';

function useStored(key, initial) {
  const fullKey = STORAGE_PREFIX + key;
  const [val, setVal] = useState(() => {
    try {
      const raw = localStorage.getItem(fullKey);
      if (raw == null) return typeof initial === 'function' ? initial() : initial;
      return JSON.parse(raw);
    } catch (e) {
      return typeof initial === 'function' ? initial() : initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(fullKey, JSON.stringify(val));
    } catch (e) {}
  }, [fullKey, val]);
  return [val, setVal];
}

// ====== HELPERS ======
function fmtMoney(n) {
  const num = Number(n) || 0;
  return num.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
}

function fmtDayShort(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return {
    weekday: date.toLocaleDateString('es-MX', { weekday: 'long' }),
    day: d,
    month: date.toLocaleDateString('es-MX', { month: 'short' }).replace('.', ''),
  };
}

function mapsLink(query) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
}

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

// ====== ICONS ======
const Icon = {
  Plus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
  Trash: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/></svg>,
  Edit: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Map: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Close: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  Check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Home: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5L12 2l9 7.5V20a2 2 0 01-2 2H5a2 2 0 01-2-2V9.5z"/></svg>,
  Cal: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  Money: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  Sun: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
  List: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
};

// ====== FIRESTORE HOOK ======
// Mirrors a Firestore collection as React state, with live sync.
// Falls back to a localStorage cache for instant load.
// Returns [items, ops] where ops = { save, remove, replaceAll }.
function useFirestoreCollection(collectionName, seedData) {
  const cacheKey = STORAGE_PREFIX + 'cache:' + collectionName;
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(cacheKey);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  });
  const seededRef = useRef(false);

  useEffect(() => {
    if (!window.tripDB) return;

    // Seed once if database is empty.
    if (!seededRef.current && seedData) {
      seededRef.current = true;
      const data = typeof seedData === 'function' ? seedData() : seedData;
      if (data && data.length) {
        window.tripDB.seedIfEmpty(collectionName, data);
      }
    }

    const unsub = window.tripDB.subscribe(collectionName, (data) => {
      setItems(data);
      try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch (e) {}
    });
    return unsub;
  }, [collectionName]);

  const ops = useMemo(() => ({
    save: (item) => window.tripDB.save(collectionName, item),
    remove: (id) => window.tripDB.remove(collectionName, id),
    replaceAll: (newItems) => window.tripDB.replaceAll(collectionName, newItems),
  }), [collectionName]);

  return [items, ops];
}

// ====== SYNC STATUS HOOK ======
function useSyncStatus() {
  const [status, setStatus] = useState(() => window.tripDB ? window.tripDB.getSyncStatus() : 'connecting');
  useEffect(() => {
    if (!window.tripDB) return;
    return window.tripDB.onSyncChange(setStatus);
  }, []);
  return status;
}

Object.assign(window, { useStored, useFirestoreCollection, useSyncStatus, fmtMoney, fmtDate, fmtDayShort, mapsLink, uid, Icon });
