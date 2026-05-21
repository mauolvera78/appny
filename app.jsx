// ============ ROOT APP ============
function App() {
  const [tab, setTab] = useStored('activeTab', 'resumen');
  const syncStatus = useSyncStatus();

  const tabs = [
    { id: 'resumen', label: 'Inicio', icon: Icon.Home, Component: window.Resumen },
    { id: 'itinerario', label: 'Itinerario', icon: Icon.Cal, Component: window.Itinerario },
    { id: 'gastos', label: 'Gastos', icon: Icon.Money, Component: window.Gastos },
    { id: 'clima', label: 'Clima', icon: Icon.Sun, Component: window.Clima },
    { id: 'checklist', label: 'Lista', icon: Icon.List, Component: window.Checklist },
  ];

  const active = tabs.find(t => t.id === tab) || tabs[0];
  const ActiveComponent = active.Component;

  return (
    <div className="app">
      <SyncBadge status={syncStatus} />
      <ActiveComponent />

      <nav className="tabbar">
        {tabs.map(t => {
          const TabIcon = t.icon;
          return (
            <button
              key={t.id}
              className={tab === t.id ? 'active' : ''}
              onClick={() => setTab(t.id)}
            >
              <div className="tab-icon"><TabIcon /></div>
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function SyncBadge({ status }) {
  const config = {
    synced: { label: 'Sincronizado', color: '#2a9d6b', dot: '#2a9d6b' },
    connecting: { label: 'Conectando...', color: '#d97706', dot: '#d97706' },
    offline: { label: 'Sin conexión', color: '#dc2626', dot: '#dc2626' },
  }[status] || { label: '...', color: '#8a8597', dot: '#8a8597' };

  return (
    <div className="sync-badge">
      <span className="sync-dot" style={{background: config.dot}}></span>
      <span style={{color: config.color}}>{config.label}</span>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
