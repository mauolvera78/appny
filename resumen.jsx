// ============ RESUMEN TAB ============
function Resumen() {
  const today = new Date();
  const tripStart = new Date(2026, 5, 4); // Jun 4 2026
  const tripEnd = new Date(2026, 5, 8);
  const daysLeft = Math.ceil((tripStart - today) / (1000 * 60 * 60 * 24));
  const inTrip = today >= tripStart && today <= tripEnd;
  const past = today > tripEnd;

  return (
    <>
      <header className="app-header">
        <div className="eyebrow">Tefi + Mau · viaje</div>
        <h1>NEW YORK <span className="city">'26</span></h1>
        <p className="sub">4 jun. — 8 jun. 2026 · 4 noches</p>
      </header>

      <div className="countdown">
        <div className="label">{past ? 'recuerdos del viaje' : inTrip ? 'ya estamos en NY!' : 'faltan'}</div>
        <div className="days">
          {past ? '✨' : inTrip ? '🗽' : daysLeft}
          {!past && !inTrip && <small>días</small>}
        </div>
        <div className="dates">4 jun · 7:00 MEX → 14:15 JFK</div>
      </div>

      <div className="section">
        <div className="section-title"><h2>Vuelos</h2></div>
        <div className="flight-grid">
          <div className="flight-card">
            <div className="type">
              <span className="type-label">Ida</span>
              <div className="airline">✈</div>
            </div>
            <div className="date">04 Jun. 2026</div>
            <div className="route">
              <div className="leg">
                <div className="iata">MEX</div>
                <div className="time">07:00</div>
              </div>
              <div className="dash"></div>
              <div className="leg" style={{textAlign: 'right'}}>
                <div className="iata">JFK</div>
                <div className="time">14:15</div>
              </div>
            </div>
          </div>
          <div className="flight-card">
            <div className="type">
              <span className="type-label">Vuelta</span>
              <div className="airline">✈</div>
            </div>
            <div className="date">08 Jun. 2026</div>
            <div className="route">
              <div className="leg">
                <div className="iata">JFK</div>
                <div className="time">18:05</div>
              </div>
              <div className="dash"></div>
              <div className="leg" style={{textAlign: 'right'}}>
                <div className="iata">MEX</div>
                <div className="time">22:15</div>
              </div>
            </div>
          </div>
        </div>

        <div className="section-title"><h2>Hospedaje</h2></div>
        <div className="hotel-card">
          <div className="icon">🏨</div>
          <div className="body">
            <div className="name">OYO Times Square</div>
            <div className="addr">157 West 47th Street</div>
            <div className="stay">
              <span>
                <small>Check-in</small>
                <b>4 jun · 15:00</b>
              </span>
              <span>
                <small>Check-out</small>
                <b>8 jun · 12:00</b>
              </span>
              <span>
                <small>Noches</small>
                <b>4</b>
              </span>
            </div>
          </div>
          <a
            className="btn btn-icon map-btn"
            href={mapsLink('OYO Times Square Hotel, 157 W 47th St, New York')}
            target="_blank"
            rel="noopener noreferrer"
            title="Abrir en Maps"
          >
            <Icon.Map />
          </a>
        </div>

        <div className="section-title"><h2>Datos rápidos</h2></div>
        <div className="card" style={{padding: 0}}>
          <FactRow label="Zona horaria NY" value="GMT-4 (1 hr más que CDMX)" />
          <FactRow label="Clima en junio" value="18-26°C, posibles lluvias ☔" last />
        </div>
      </div>
    </>
  );
}

function FactRow({ label, value, last }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '14px 18px',
      borderBottom: last ? 'none' : '1px solid var(--line)',
    }}>
      <div style={{fontSize: 13, color: 'var(--ink-3)', fontWeight: 600}}>{label}</div>
      <div style={{fontSize: 14, fontWeight: 700, textAlign: 'right'}}>{value}</div>
    </div>
  );
}

window.Resumen = Resumen;
