// ============ CLIMA TAB ============
// NYC: lat 40.7128, lon -74.0060
// Open-Meteo free API: forecast up to ~16 days ahead
// Beyond that, show typical June averages

const NYC_JUNE_AVG = [
  { date: '2026-06-04', code: 2, max: 24, min: 16, desc: 'Parcialmente nublado' },
  { date: '2026-06-05', code: 3, max: 25, min: 17, desc: 'Nublado' },
  { date: '2026-06-06', code: 1, max: 26, min: 18, desc: 'Mayormente despejado' },
  { date: '2026-06-07', code: 61, max: 23, min: 17, desc: 'Lluvia ligera' },
  { date: '2026-06-08', code: 2, max: 25, min: 17, desc: 'Parcialmente nublado' },
];

function weatherIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 2) return '⛅';
  if (code === 3) return '☁️';
  if (code >= 45 && code <= 48) return '🌫️';
  if (code >= 51 && code <= 57) return '🌦️';
  if (code >= 61 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌧️';
  if (code >= 95) return '⛈️';
  return '⛅';
}

function weatherDesc(code) {
  const map = {
    0: 'Despejado',
    1: 'Mayormente despejado',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Niebla', 48: 'Niebla',
    51: 'Llovizna ligera', 53: 'Llovizna', 55: 'Llovizna intensa',
    61: 'Lluvia ligera', 63: 'Lluvia', 65: 'Lluvia intensa',
    71: 'Nieve ligera', 73: 'Nieve', 75: 'Nieve intensa',
    80: 'Chubascos', 81: 'Chubascos', 82: 'Chubascos fuertes',
    95: 'Tormenta', 96: 'Tormenta con granizo', 99: 'Tormenta fuerte',
  };
  return map[code] || 'Variable';
}

function Clima() {
  const [forecast, setForecast] = useState(null);
  const [current, setCurrent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingAvg, setUsingAvg] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060' +
          '&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m' +
          '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
          '&timezone=America%2FNew_York' +
          '&start_date=2026-06-04&end_date=2026-06-08'
        );
        if (!res.ok) throw new Error('API error');
        const data = await res.json();

        // Current weather (NYC right now)
        const currRes = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060' +
          '&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m' +
          '&timezone=America%2FNew_York'
        );
        if (currRes.ok) {
          const c = await currRes.json();
          if (c.current) {
            setCurrent({
              temp: Math.round(c.current.temperature_2m),
              code: c.current.weather_code,
              humidity: c.current.relative_humidity_2m,
              wind: Math.round(c.current.wind_speed_10m),
            });
          }
        }

        if (data.daily && data.daily.time && data.daily.time.length > 0 && data.daily.temperature_2m_max[0] != null) {
          const daily = data.daily.time.map((date, i) => ({
            date,
            code: data.daily.weather_code[i],
            max: Math.round(data.daily.temperature_2m_max[i]),
            min: Math.round(data.daily.temperature_2m_min[i]),
            precip: data.daily.precipitation_probability_max ? data.daily.precipitation_probability_max[i] : null,
            desc: weatherDesc(data.daily.weather_code[i]),
          }));
          setForecast(daily);
          setUsingAvg(false);
        } else {
          // Date too far - use averages
          setForecast(NYC_JUNE_AVG);
          setUsingAvg(true);
        }
      } catch (e) {
        setError(e.message);
        setForecast(NYC_JUNE_AVG);
        setUsingAvg(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <>
      <header className="app-header">
        <div className="eyebrow">New York City</div>
        <h1>Clima</h1>
        <p className="sub">Para que sepas qué empacar.</p>
      </header>

      <div className="section">
        {loading && (
          <div className="empty">
            <div className="icon">🌤️</div>
            Consultando el clima...
          </div>
        )}

        {!loading && current && (
          <div className="weather-hero">
            <div className="icon">{weatherIcon(current.code)}</div>
            <div className="info">
              <div className="city">Ahora en NYC</div>
              <div className="temp">{current.temp}°</div>
              <div className="desc">
                {weatherDesc(current.code)} · {current.humidity}% humedad · {current.wind} km/h
              </div>
            </div>
          </div>
        )}

        {!loading && forecast && (
          <>
            <div className="section-title">
              <h2>Durante el viaje</h2>
            </div>
            {forecast.map((d, i) => (
              <div key={d.date} className="weather-day">
                <div className="icon">{weatherIcon(d.code)}</div>
                <div className="day-label">
                  Día {i + 1} · {fmtDayShort(d.date).weekday.charAt(0).toUpperCase() + fmtDayShort(d.date).weekday.slice(1)} {fmtDayShort(d.date).day}
                  <small>{d.desc}{d.precip != null ? ` · ${d.precip}% lluvia` : ''}</small>
                </div>
                <div className="temps">
                  {d.max}° <span className="low">/ {d.min}°</span>
                </div>
              </div>
            ))}

            {usingAvg ? (
              <div className="weather-note">
                ⚠️ El pronóstico real se actualiza ~16 días antes del viaje.<br/>
                Por ahora se muestra el promedio histórico de junio en NYC.
              </div>
            ) : (
              <div className="weather-note">
                🌍 Datos en vivo · Open-Meteo
              </div>
            )}
          </>
        )}

        <div className="card" style={{marginTop: 10}}>
          <div style={{fontSize: 13, fontWeight: 700, marginBottom: 8}}>Qué empacar para junio en NY</div>
          <ul style={{margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.7}}>
            <li>Ropa ligera de día (camisetas, vestidos)</li>
            <li>Una chamarra ligera para la noche o A/C</li>
            <li>Impermeable o paraguas pequeño</li>
            <li>Tenis cómodos (¡vas a caminar mucho!)</li>
            <li>Lentes de sol y bloqueador</li>
          </ul>
        </div>
      </div>
    </>
  );
}

window.Clima = Clima;
