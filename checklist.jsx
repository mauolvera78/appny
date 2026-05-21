// ============ CHECKLIST TAB ============
function Checklist() {
  const [rawItems, ops] = useFirestoreCollection('checklist', () => window.INITIAL_CHECKLIST);
  const [newText, setNewText] = useState('');

  // Keep stable order by createdAt (Firestore returns docs unordered)
  const items = useMemo(() => {
    return [...rawItems].sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [rawItems]);

  async function toggle(item) {
    await ops.save({ ...item, done: !item.done });
  }

  async function add(e) {
    e.preventDefault();
    if (!newText.trim()) return;
    const maxOrder = items.reduce((m, it) => Math.max(m, it.order || 0), 0);
    await ops.save({ id: uid(), text: newText.trim(), done: false, order: maxOrder + 1 });
    setNewText('');
  }

  async function del(id) {
    await ops.remove(id);
  }

  async function reset() {
    if (!confirm('¿Restaurar la lista original? Se perderán tus cambios para todos los dispositivos.')) return;
    const withOrder = window.INITIAL_CHECKLIST.map((it, i) => ({ ...it, order: i + 1 }));
    await ops.replaceAll(withOrder);
  }

  const done = items.filter(i => i.done).length;
  const pct = items.length === 0 ? 0 : Math.round((done / items.length) * 100);

  return (
    <>
      <header className="app-header">
        <div className="eyebrow">Pre-viaje</div>
        <h1>Checklist</h1>
        <p className="sub">No se nos olvide nada.</p>
      </header>

      <div className="section">
        <div className="card" style={{
          background: 'linear-gradient(135deg, #2a9d6b, #167a4f)',
          color: '#fff',
          border: 0,
        }}>
          <div style={{fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.75}}>
            Progreso
          </div>
          <div style={{fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4, lineHeight: 1}}>
            {pct}<small style={{fontSize: 18, fontWeight: 600, opacity: 0.75, marginLeft: 2}}>%</small>
          </div>
          <div style={{fontSize: 13, opacity: 0.85, marginTop: 4}}>
            {done} de {items.length} completados
          </div>
          <div style={{
            marginTop: 14,
            height: 8,
            background: 'rgba(255,255,255,0.2)',
            borderRadius: 999,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: pct + '%',
              background: '#fff',
              borderRadius: 999,
              transition: 'width 0.3s',
            }}/>
          </div>
        </div>

        <form onSubmit={add} className="form-row" style={{gridTemplateColumns: '1fr auto', gap: 8}}>
          <input
            className="input"
            type="text"
            placeholder="Agregar a la lista..."
            value={newText}
            onChange={e => setNewText(e.target.value)}
          />
          <button type="submit" className="btn btn-primary"><Icon.Plus /></button>
        </form>

        {items.map(item => (
          <div
            key={item.id}
            className={`check-item ${item.done ? 'done' : ''}`}
            onClick={() => toggle(item)}
          >
            <div className="box">
              {item.done && <Icon.Check />}
            </div>
            <div className="label-text">{item.text}</div>
            <button
              className="btn-icon del"
              onClick={e => { e.stopPropagation(); del(item.id); }}
              title="Eliminar"
            >
              <Icon.Trash />
            </button>
          </div>
        ))}

        <button
          className="btn btn-ghost btn-block"
          style={{marginTop: 12}}
          onClick={reset}
        >
          Restaurar checklist original
        </button>
      </div>
    </>
  );
}

window.Checklist = Checklist;
