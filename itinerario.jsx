// ============ ITINERARIO TAB ============
function Itinerario() {
  const [items, ops] = useFirestoreCollection('itinerary', () => window.INITIAL_ITINERARY);
  const [editing, setEditing] = useState(null); // null | 'new' | {item}

  const days = ['2026-06-04', '2026-06-05', '2026-06-06', '2026-06-07', '2026-06-08'];

  // Group items by day
  const byDay = useMemo(() => {
    const map = {};
    days.forEach(d => map[d] = []);
    items.forEach(it => {
      if (!map[it.day]) map[it.day] = [];
      map[it.day].push(it);
    });
    Object.values(map).forEach(list => list.sort((a, b) => a.time.localeCompare(b.time)));
    return map;
  }, [items]);

  async function saveItem(item) {
    if (!item.id) item.id = uid();
    await ops.save(item);
    setEditing(null);
  }

  async function deleteItem(id) {
    if (!confirm('¿Eliminar esta actividad?')) return;
    await ops.remove(id);
  }

  async function resetToDefault() {
    if (!confirm('¿Restaurar el itinerario original? Se perderán tus cambios para todos los dispositivos.')) return;
    await ops.replaceAll(window.INITIAL_ITINERARY);
  }

  return (
    <>
      <header className="app-header">
        <div className="eyebrow">5 días · 5 zonas</div>
        <h1>Itinerario</h1>
        <p className="sub">Tócalo, edítalo, hazlo tuyo.</p>
      </header>

      <div className="section">
        {days.map((day, idx) => (
          <DaySection
            key={day}
            day={day}
            dayNum={idx + 1}
            items={byDay[day] || []}
            onEdit={item => setEditing({ item })}
            onDelete={deleteItem}
            onAdd={() => setEditing({ item: { day, time: '12:00' } })}
          />
        ))}

        <button
          className="btn btn-ghost btn-block"
          style={{marginTop: 20}}
          onClick={resetToDefault}
        >
          Restaurar itinerario original
        </button>
      </div>

      <button className="fab" onClick={() => setEditing({ item: { day: days[0], time: '12:00' } })} title="Agregar actividad">
        <Icon.Plus />
      </button>

      {editing && (
        <ActivityModal
          item={editing.item}
          days={days}
          onClose={() => setEditing(null)}
          onSave={saveItem}
        />
      )}
    </>
  );
}

function DaySection({ day, dayNum, items, onEdit, onDelete, onAdd }) {
  const { day: dnum, month, weekday } = fmtDayShort(day);
  return (
    <>
      <div className="day-header">
        <div className="dnum">
          <div className="num">{dnum}</div>
          <div className="mo">{month}</div>
        </div>
        <div className="info">
          <h3>Día {dayNum} · {weekday.charAt(0).toUpperCase() + weekday.slice(1)}</h3>
          <p>{items.length} {items.length === 1 ? 'actividad' : 'actividades'}</p>
        </div>
        <button className="btn btn-icon" onClick={onAdd} title="Agregar a este día">
          <Icon.Plus />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <div className="icon">📅</div>
          Sin actividades para este día
        </div>
      ) : (
        items.map(item => (
          <Activity key={item.id} item={item} onEdit={() => onEdit(item)} onDelete={() => onDelete(item.id)} />
        ))
      )}
    </>
  );
}

function Activity({ item, onEdit, onDelete }) {
  return (
    <div className="activity">
      <div className="time-col">
        <div className="time">{item.time}</div>
        {item.zone && <div className="zone" title={item.zone}>{item.zone}</div>}
      </div>
      <div className="body">
        <h4 className="title">{item.title}</h4>
        {item.note && <div className="note">{item.note}</div>}
        {item.maps && (
          <a
            className="btn btn-soft btn-sm"
            href={mapsLink(item.maps)}
            target="_blank"
            rel="noopener noreferrer"
            style={{marginTop: 10}}
          >
            <Icon.Map />
            Abrir en Maps
          </a>
        )}
      </div>
      <div className="actions">
        <button className="btn-icon" onClick={onEdit} title="Editar"><Icon.Edit /></button>
        <button className="btn-icon" onClick={onDelete} title="Eliminar"><Icon.Trash /></button>
      </div>
    </div>
  );
}

function ActivityModal({ item, days, onClose, onSave }) {
  const [form, setForm] = useState({
    id: item.id || '',
    day: item.day || days[0],
    time: item.time || '12:00',
    title: item.title || '',
    note: item.note || '',
    zone: item.zone || '',
    maps: item.maps || '',
  });

  const isEdit = !!item.id;

  function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return alert('El título es obligatorio');
    onSave(form);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-handle"></div>
        <div className="modal-header">
          <h3>{isEdit ? 'Editar actividad' : 'Nueva actividad'}</h3>
          <button className="btn-icon" onClick={onClose}><Icon.Close /></button>
        </div>
        <form className="form-grid" onSubmit={submit}>
          <div className="form-row form-row-2">
            <div>
              <label className="label">Día</label>
              <select className="select" value={form.day} onChange={e => setForm({...form, day: e.target.value})}>
                {days.map((d, i) => <option key={d} value={d}>Día {i+1} · {fmtDayShort(d).day} {fmtDayShort(d).month}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Hora</label>
              <input className="input" type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})}/>
            </div>
          </div>

          <div>
            <label className="label">Actividad</label>
            <input className="input" type="text" placeholder="Ej. Brunch en Sarabeth's" value={form.title} onChange={e => setForm({...form, title: e.target.value})}/>
          </div>

          <div>
            <label className="label">Zona</label>
            <input className="input" type="text" placeholder="Ej. SoHo, Central Park..." value={form.zone} onChange={e => setForm({...form, zone: e.target.value})}/>
          </div>

          <div>
            <label className="label">Notas / Detalles</label>
            <textarea className="textarea" placeholder="Tips, dirección, precio aprox..." value={form.note} onChange={e => setForm({...form, note: e.target.value})}/>
          </div>

          <div>
            <label className="label">Búsqueda en Google Maps</label>
            <input className="input" type="text" placeholder="Ej. Empire State Building, NY" value={form.maps} onChange={e => setForm({...form, maps: e.target.value})}/>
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

window.Itinerario = Itinerario;
