// ============ GASTOS TAB ============
function Gastos() {
  const [expenses, ops] = useFirestoreCollection('expenses', []);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('todos'); // todos | Tefi | Mau

  // Totals
  const totals = useMemo(() => {
    const t = { all: { USD: 0, MXN: 0 }, Tefi: { USD: 0, MXN: 0 }, Mau: { USD: 0, MXN: 0 } };
    expenses.forEach(e => {
      const amt = Number(e.amount) || 0;
      const cur = e.currency || 'USD';
      t.all[cur] += amt;
      if (t[e.payer]) t[e.payer][cur] += amt;
    });
    return t;
  }, [expenses]);

  const filtered = useMemo(() => {
    const list = filter === 'todos' ? expenses : expenses.filter(e => e.payer === filter);
    return [...list].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [expenses, filter]);

  async function saveExpense(exp) {
    if (!exp.id) {
      exp.id = uid();
      exp.createdAt = Date.now();
    }
    await ops.save(exp);
    setEditing(null);
  }

  async function deleteExpense(id) {
    if (!confirm('¿Eliminar este gasto?')) return;
    await ops.remove(id);
  }

  return (
    <>
      <header className="app-header">
        <div className="eyebrow">Tefi + Mau</div>
        <h1>Gastos</h1>
        <p className="sub">Quien paga, qué tarjeta, cuánto.</p>
      </header>

      <div className="section">
        <div className="totals-card">
          <div>
            <div className="total-label">Total del viaje</div>
            <div className="total-amt">${fmtMoney(totals.all.USD)}<small>USD</small></div>
            {totals.all.MXN > 0 && (
              <div className="total-amt" style={{fontSize: 22, marginTop: 6, opacity: 0.85}}>
                ${fmtMoney(totals.all.MXN)}<small>MXN</small>
              </div>
            )}
          </div>
          <div className="breakdown">
            <div className="bd">
              <div className="who">💖 Tefi pagó</div>
              <div className="amt">${fmtMoney(totals.Tefi.USD)}<small>USD</small></div>
              {totals.Tefi.MXN > 0 && <div className="amt" style={{fontSize: 13, marginTop: 2, opacity: 0.85}}>${fmtMoney(totals.Tefi.MXN)}<small>MXN</small></div>}
            </div>
            <div className="bd">
              <div className="who">💙 Mau pagó</div>
              <div className="amt">${fmtMoney(totals.Mau.USD)}<small>USD</small></div>
              {totals.Mau.MXN > 0 && <div className="amt" style={{fontSize: 13, marginTop: 2, opacity: 0.85}}>${fmtMoney(totals.Mau.MXN)}<small>MXN</small></div>}
            </div>
          </div>
        </div>

        <div className="pill-group" style={{marginTop: 4}}>
          <button className={filter === 'todos' ? 'active' : ''} onClick={() => setFilter('todos')}>Todos</button>
          <button className={filter === 'Tefi' ? 'active' : ''} onClick={() => setFilter('Tefi')}>Tefi</button>
          <button className={filter === 'Mau' ? 'active' : ''} onClick={() => setFilter('Mau')}>Mau</button>
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <div className="icon">🧾</div>
            Aún no hay gastos.<br/>Toca el botón + para agregar.
          </div>
        ) : (
          filtered.map(exp => (
            <Expense key={exp.id} exp={exp} onEdit={() => setEditing({ item: exp })} onDelete={() => deleteExpense(exp.id)} />
          ))
        )}
      </div>

      <button className="fab" onClick={() => setEditing({ item: { payer: 'Tefi', method: 'TC Tefi', category: 'comida', currency: 'USD' } })} title="Agregar gasto">
        <Icon.Plus />
      </button>

      {editing && (
        <ExpenseModal
          item={editing.item}
          onClose={() => setEditing(null)}
          onSave={saveExpense}
        />
      )}
    </>
  );
}

function Expense({ exp, onEdit, onDelete }) {
  const cat = window.CATEGORIES.find(c => c.id === exp.category) || window.CATEGORIES[5];
  return (
    <div className="expense" onClick={onEdit} style={{cursor: 'pointer'}}>
      <div className={`cat-icon ${exp.category}`}>{cat.icon}</div>
      <div className="body">
        <h4 className="title">{exp.title || cat.label}</h4>
        <div className="meta">
          <span className={`chip ${exp.payer === 'Tefi' ? 'tefi' : 'mau'}`}>{exp.payer}</span>
          <span>{exp.method}</span>
          {exp.date && <span>· {exp.date.slice(5)}</span>}
        </div>
      </div>
      <div className="amt-col">
        <div className="amt">${fmtMoney(exp.amount)}<small>{exp.currency || 'USD'}</small></div>
        <button className="del-btn" onClick={(e) => { e.stopPropagation(); onDelete(); }}>
          eliminar
        </button>
      </div>
    </div>
  );
}

function ExpenseModal({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    id: item.id || '',
    createdAt: item.createdAt,
    title: item.title || '',
    amount: item.amount || '',
    currency: item.currency || 'USD',
    category: item.category || 'comida',
    payer: item.payer || 'Tefi',
    method: item.method || 'TC Tefi',
    date: item.date || new Date().toISOString().slice(0, 10),
    note: item.note || '',
  });

  const isEdit = !!item.id;

  function submit(e) {
    e.preventDefault();
    if (!form.amount || Number(form.amount) <= 0) return alert('Ingresa un monto válido');
    onSave({ ...form, amount: Number(form.amount) });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-handle"></div>
        <div className="modal-header">
          <h3>{isEdit ? 'Editar gasto' : 'Nuevo gasto'}</h3>
          <button className="btn-icon" onClick={onClose}><Icon.Close /></button>
        </div>
        <form className="form-grid" onSubmit={submit}>

          <div>
            <label className="label">¿Cuánto?</label>
            <div className="form-row" style={{gridTemplateColumns: '2fr 1fr'}}>
              <input
                className="input"
                type="number"
                step="0.01"
                inputMode="decimal"
                placeholder="0.00"
                value={form.amount}
                onChange={e => setForm({...form, amount: e.target.value})}
                style={{fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em'}}
                autoFocus
              />
              <select className="select" value={form.currency} onChange={e => setForm({...form, currency: e.target.value})}>
                <option value="USD">USD</option>
                <option value="MXN">MXN</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">¿En qué?</label>
            <input className="input" type="text" placeholder="Ej. Cena en Junior's, taxi al hotel..." value={form.title} onChange={e => setForm({...form, title: e.target.value})}/>
          </div>

          <div>
            <label className="label">Categoría</label>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6}}>
              {window.CATEGORIES.map(c => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setForm({...form, category: c.id})}
                  style={{
                    padding: '10px 6px',
                    border: form.category === c.id ? '2px solid var(--accent)' : '1px solid var(--line)',
                    borderRadius: 12,
                    background: form.category === c.id ? 'var(--accent-soft)' : 'var(--surface)',
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11,
                    fontWeight: 700,
                    color: form.category === c.id ? 'var(--accent-ink)' : 'var(--ink-2)',
                  }}
                >
                  <span style={{fontSize: 22}}>{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">¿Quién pagó?</label>
            <div className="pill-group payer">
              <button type="button" data-val="Tefi" className={form.payer === 'Tefi' ? 'active' : ''} onClick={() => setForm({...form, payer: 'Tefi', method: form.method.includes('Mau') ? 'TC Tefi' : form.method})}>
                💖 Tefi
              </button>
              <button type="button" data-val="Mau" className={form.payer === 'Mau' ? 'active' : ''} onClick={() => setForm({...form, payer: 'Mau', method: form.method.includes('Tefi') ? 'TC Mau' : form.method})}>
                💙 Mau
              </button>
            </div>
          </div>

          <div>
            <label className="label">Método de pago</label>
            <select className="select" value={form.method} onChange={e => setForm({...form, method: e.target.value})}>
              <option value="Efectivo">💵 Efectivo</option>
              <option value="TC Tefi">💳 TC Tefi (crédito)</option>
              <option value="TD Tefi">💳 TD Tefi (débito)</option>
              <option value="TC Mau">💳 TC Mau (crédito)</option>
              <option value="TD Mau">💳 TD Mau (débito)</option>
              <option value="Otra">Otro método</option>
            </select>
          </div>

          <div>
            <label className="label">Fecha</label>
            <input className="input" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}/>
          </div>

          <div>
            <label className="label">Nota (opcional)</label>
            <textarea className="textarea" placeholder="Detalles..." value={form.note} onChange={e => setForm({...form, note: e.target.value})}/>
          </div>

          <div className="form-row form-row-2">
            <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary btn-block">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

window.Gastos = Gastos;
