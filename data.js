// Initial itinerary - 4 nights / 5 days in NY
// Mix of zones, food, sights, shopping. Hotel: OYO Times Square (157 W 47th St)
// Dates: Jun 4 (arrival) → Jun 8 (departure)

window.INITIAL_ITINERARY = [
  // ============ DAY 1: Thu Jun 4 - ARRIVAL ============
  { id: 'd1-1', day: '2026-06-04', time: '07:00', title: 'Vuelo MEX → JFK', note: 'Salida Ciudad de México. Aeroméxico. Llegada estimada 14:15.', zone: 'Aeropuerto', maps: 'Aeropuerto Internacional Benito Juárez CDMX', locked: true },
  { id: 'd1-2', day: '2026-06-04', time: '14:15', title: 'Llegada a JFK', note: 'Migración y aduana. Tomar AirTrain + Subway E hacia Manhattan (~$11) o Uber/Taxi (~$80).', zone: 'JFK', maps: 'JFK International Airport, New York', locked: true },
  { id: 'd1-3', day: '2026-06-04', time: '16:00', title: 'Check-in OYO Times Square', note: 'Dejar maletas y refrescarse. 4 noches confirmadas.', zone: 'Times Square', maps: 'OYO Times Square Hotel, 157 W 47th St, New York' },
  { id: 'd1-4', day: '2026-06-04', time: '18:00', title: 'Caminata por Times Square', note: 'Ver las pantallas, tomar fotos, sentir la vibra. M&M\'s store, Disney store.', zone: 'Times Square', maps: 'Times Square, New York' },
  { id: 'd1-5', day: '2026-06-04', time: '20:00', title: 'Cena en Junior\'s Restaurant', note: 'Clásico de NY. Pedir el famoso cheesecake de postre.', zone: 'Times Square', maps: 'Junior\'s Restaurant Times Square' },

  // ============ DAY 2: Fri Jun 5 - LOWER MANHATTAN ============
  { id: 'd2-1', day: '2026-06-05', time: '08:30', title: 'Desayuno en Ess-a-Bagel', note: 'Bagel auténtico de NY con cream cheese y lox.', zone: 'Midtown East', maps: 'Ess-a-Bagel, 831 3rd Ave, New York' },
  { id: 'd2-2', day: '2026-06-05', time: '10:00', title: 'Ferry a Estatua de la Libertad', note: 'Boletos Statue City Cruises desde Battery Park. Comprar online con anticipación. Incluye Ellis Island.', zone: 'Battery Park', maps: 'Statue Cruises, Battery Park, New York' },
  { id: 'd2-3', day: '2026-06-05', time: '13:30', title: 'Wall Street + Charging Bull', note: 'Toro de Wall Street, NYSE, foto con Fearless Girl.', zone: 'Financial District', maps: 'Charging Bull, Broadway, New York' },
  { id: 'd2-4', day: '2026-06-05', time: '14:30', title: 'Memorial 9/11', note: 'Las dos fuentes en el sitio de las Torres Gemelas. Entrada al memorial gratis, museo aparte.', zone: 'Financial District', maps: '9/11 Memorial & Museum, New York' },
  { id: 'd2-5', day: '2026-06-05', time: '16:30', title: 'One World Observatory', note: 'Mirador piso 102. Comprar boleto online. Vista 360° de NY.', zone: 'Financial District', maps: 'One World Observatory, New York' },
  { id: 'd2-6', day: '2026-06-05', time: '19:00', title: 'Cena en Little Italy', note: 'Lombardi\'s Pizza (la pizzería más antigua de USA) o trattoria local.', zone: 'Little Italy', maps: 'Lombardi\'s Pizza, 32 Spring St, New York' },

  // ============ DAY 3: Sat Jun 6 - CENTRAL PARK + MUSEOS ============
  { id: 'd3-1', day: '2026-06-06', time: '09:00', title: 'Desayuno en Sarabeth\'s', note: 'Brunch clásico junto a Central Park. Famoso por los pancakes.', zone: 'Upper West Side', maps: 'Sarabeth\'s Central Park South' },
  { id: 'd3-2', day: '2026-06-06', time: '10:30', title: 'Central Park - paseo', note: 'Bow Bridge, Bethesda Terrace, Strawberry Fields, The Mall. Rentar bici opcional (~$15/hr).', zone: 'Central Park', maps: 'Central Park, New York' },
  { id: 'd3-3', day: '2026-06-06', time: '13:00', title: 'Lunch en The Plaza Food Hall', note: 'Food hall elegante en el sótano del Plaza Hotel. Opciones variadas.', zone: 'Midtown', maps: 'The Plaza Food Hall, New York' },
  { id: 'd3-4', day: '2026-06-06', time: '14:30', title: 'The MET (Museo Metropolitano)', note: 'Uno de los museos más grandes del mundo. Pagar lo que quieras (sugerido $30). Mínimo 3 hrs.', zone: 'Upper East Side', maps: 'The Metropolitan Museum of Art, New York' },
  { id: 'd3-5', day: '2026-06-06', time: '18:00', title: 'Empire State Building al atardecer', note: 'Subir al observatorio piso 86 antes del atardecer para ver día + noche. Reservar online.', zone: 'Midtown', maps: 'Empire State Building, New York' },
  { id: 'd3-6', day: '2026-06-06', time: '21:00', title: 'Cena Korean BBQ - Koreatown', note: 'Cote, Jongro BBQ o Kang Ho Dong. K-town es una calle llena de coreano increíble.', zone: 'Koreatown', maps: 'Koreatown, 32nd Street, New York' },

  // ============ DAY 4: Sun Jun 7 - BROOKLYN + SOHO ============
  { id: 'd4-1', day: '2026-06-07', time: '09:30', title: 'Cruce a pie del Puente de Brooklyn', note: 'Empezar lado Manhattan (City Hall) hacia DUMBO. ~30-40 min con fotos.', zone: 'Brooklyn Bridge', maps: 'Brooklyn Bridge Walkway, New York' },
  { id: 'd4-2', day: '2026-06-07', time: '11:00', title: 'DUMBO + Foto en Washington St', note: 'La foto icónica del puente entre los edificios. También Time Out Market y Jane\'s Carousel.', zone: 'DUMBO', maps: 'Washington Street and Water Street, Brooklyn' },
  { id: 'd4-3', day: '2026-06-07', time: '12:30', title: 'Lunch en Time Out Market', note: 'Mercado gastronómico con los mejores chefs de NY. Vista al puente y Manhattan.', zone: 'DUMBO', maps: 'Time Out Market New York, Brooklyn' },
  { id: 'd4-4', day: '2026-06-07', time: '14:30', title: 'Williamsburg - Bedford Ave', note: 'Barrio hipster. Tiendas vintage, cafés, murales. Si es domingo: Smorgasburg foodie market.', zone: 'Williamsburg', maps: 'Bedford Avenue, Williamsburg, Brooklyn' },
  { id: 'd4-5', day: '2026-06-07', time: '17:00', title: 'SoHo - Shopping', note: 'Tiendas de marca y boutiques. Broadway, Prince St, Spring St. Apple Store SoHo.', zone: 'SoHo', maps: 'SoHo, New York' },
  { id: 'd4-6', day: '2026-06-07', time: '19:30', title: 'Cena en Carbone (o Rubirosa)', note: 'Italoamericano famoso. Carbone requiere reservación con MESES. Plan B: Rubirosa.', zone: 'Greenwich Village', maps: 'Rubirosa, 235 Mulberry St, New York' },
  { id: 'd4-7', day: '2026-06-07', time: '22:00', title: 'Drinks rooftop - 230 Fifth', note: 'Rooftop con vista al Empire State iluminado. Brindar por el viaje.', zone: 'NoMad', maps: '230 Fifth Rooftop Bar, New York' },

  // ============ DAY 5: Mon Jun 8 - DEPARTURE ============
  { id: 'd5-1', day: '2026-06-08', time: '08:00', title: 'Desayuno rápido + empacar', note: 'Café y bagel en algún spot cerca del hotel. Hacer maletas.', zone: 'Times Square', maps: 'Times Square, New York' },
  { id: 'd5-2', day: '2026-06-08', time: '10:00', title: 'Última compra - 5th Ave', note: 'Saks, Macy\'s o Bryant Park. Comprar lo que falte de regalos.', zone: '5th Avenue', maps: '5th Avenue, New York' },
  { id: 'd5-3', day: '2026-06-08', time: '12:00', title: 'Check-out del hotel', note: 'Salida OYO Times Square. Dejar maletas si quedan horas.', zone: 'Times Square', maps: 'OYO Times Square Hotel, 157 W 47th St, New York', locked: true },
  { id: 'd5-4', day: '2026-06-08', time: '14:30', title: 'Ir al aeropuerto JFK', note: 'Salir con 3 hrs de anticipación. AirTrain + Subway E, o Uber (~$80, 45-60 min con tráfico).', zone: 'Camino a JFK', maps: 'JFK International Airport, New York', locked: true },
  { id: 'd5-5', day: '2026-06-08', time: '18:05', title: 'Vuelo JFK → MEX', note: 'Salida hacia CDMX. Llegada estimada 22:15.', zone: 'JFK', maps: 'JFK International Airport, New York', locked: true },
];

window.INITIAL_CHECKLIST = [
  { id: 'c1', text: 'Pasaporte vigente (mín. 6 meses)', done: false, order: 1 },
  { id: 'c2', text: 'Visa americana vigente', done: false, order: 2 },
  { id: 'c3', text: 'Imprimir reservas (hotel + vuelos)', done: false, order: 3 },
  { id: 'c4', text: 'Avisar al banco que viajamos', done: false, order: 4 },
  { id: 'c5', text: 'Cambiar dólares en efectivo', done: false, order: 5 },
  { id: 'c6', text: 'eSIM internacional o roaming activo', done: false, order: 6 },
  { id: 'c7', text: 'Adaptador de corriente (USA)', done: false, order: 7 },
  { id: 'c8', text: 'Ropa para 18-25°C (clima de junio)', done: false, order: 8 },
  { id: 'c9', text: 'Zapatos cómodos para caminar', done: false, order: 9 },
  { id: 'c10', text: 'Impermeable o paraguas pequeño', done: false, order: 10 },
  { id: 'c11', text: 'Cargadores + batería portátil', done: false, order: 11 },
  { id: 'c12', text: 'Medicamentos personales', done: false, order: 12 },
  { id: 'c13', text: 'Reservar Estatua de la Libertad', done: false, order: 13 },
  { id: 'c14', text: 'Reservar Empire State', done: false, order: 14 },
  { id: 'c15', text: 'Reservar One World Observatory', done: false, order: 15 },
];

window.CATEGORIES = [
  { id: 'comida', label: 'Comida', icon: '🍔' },
  { id: 'transporte', label: 'Transporte', icon: '🚕' },
  { id: 'compras', label: 'Compras', icon: '🛍️' },
  { id: 'actividad', label: 'Actividad', icon: '🎟️' },
  { id: 'hotel', label: 'Hotel', icon: '🏨' },
  { id: 'otro', label: 'Otro', icon: '✨' },
];

window.PAYMENT_METHODS = ['Efectivo', 'TC Tefi', 'TC Mau', 'TD Tefi', 'TD Mau', 'Otra'];
