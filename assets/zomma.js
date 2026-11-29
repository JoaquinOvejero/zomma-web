// Utilidades compartidas entre la home y /carta: horario, pedido guardado y enlaces locales.
(() => {
  const Z = (window.Zomma = {});

  const fmt = new Intl.NumberFormat('es-AR');
  Z.pesos = (n) => '$' + fmt.format(Math.round(n));

  // ---------- horario (hora de Buenos Aires) ----------
  Z.HORARIOS = { 0: [1140, 1410], 1: null, 2: [720, 1380], 3: [720, 1380], 4: [720, 1380], 5: [720, 1410], 6: [720, 1410] };
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  Z.ahora = () => {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const get = (t) => p.find((x) => x.type === t).value;
    return { dia: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')], min: (+get('hour') % 24) * 60 + +get('minute') };
  };
  Z.estado = () => {
    const { dia, min } = Z.ahora();
    const hoy = Z.HORARIOS[dia];
    if (hoy && min >= hoy[0] && min < hoy[1]) return { abierto: true, corto: 'Abierto ahora', largo: `Abierto ahora, hasta las ${hhmm(hoy[1])} h`, dia };
    if (hoy && min < hoy[0]) return { abierto: false, corto: `Abrimos hoy ${hhmm(hoy[0])} h`, largo: `Cerrado. Abrimos hoy a las ${hhmm(hoy[0])} h`, dia };
    for (let k = 1; k <= 7; k++) {
      const d = (dia + k) % 7, h = Z.HORARIOS[d];
      if (!h) continue;
      const cuando = k === 1 ? 'mañana' : `el ${DIAS[d]}`;
      return { abierto: false, corto: `Abrimos ${cuando} ${hhmm(h[0])} h`, largo: `Cerrado. Abrimos ${cuando} a las ${hhmm(h[0])} h`, dia };
    }
  };

  // ---------- distintivo sin TACC ----------
  // Sello "Sin T.A.C.C." redibujado en vector a partir del sello oficial (ANMAT). Va arriba a la derecha de la tarjeta, a 32 px para que se lea.
  // Se muestra si la planilla dice SI en "sin TACC".
  Z.sinTaccHTML = '<svg class="-mr-1 -mt-1 h-8 w-8 shrink-0" viewBox="0 0 100 100" role="img" aria-label="Sin TACC"><title>Sin TACC</title><circle cx="50" cy="51" r="46" fill="#231F20"/><circle cx="50" cy="51" r="33" fill="#fff"/><g transform="rotate(-15 50 51)"><g fill="#fff" stroke="#231F20" stroke-width="1.3" stroke-linejoin="round"><g transform="translate(31 43) rotate(-12)"><path transform="translate(0 -5) rotate(-40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -5) rotate(40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -13) rotate(-40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -13) rotate(40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -18)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/></g><g transform="translate(48 43) rotate(2)"><path transform="translate(0 -5) rotate(-40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -5) rotate(40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -13) rotate(-40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -13) rotate(40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -23)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/></g><g transform="translate(65 43) rotate(16)"><path transform="translate(0 -5) rotate(-40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -5) rotate(40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -13) rotate(-40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -13) rotate(40)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/><path transform="translate(0 -26)" d="M0 0C4.2-3.8 4.2-10 0-14.6-4.2-10-4.2-3.8 0 0Z"/></g></g><path d="M10 42h80v17H10Z" fill="#231F20"/><g stroke="#231F20" stroke-width="2.2" stroke-linecap="round"><path d="M44 59 52 80M50 59l4 21M56 59v21M62 59l-6 21"/><path d="M36 82l4-13 4 13" fill="none"/><path d="M66 74l-3-12-3 12" fill="none"/></g><text x="50" y="55.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="13.5" fill="#fff" letter-spacing="-.2">Sin T.A.C.C.</text></g></svg>';

  // ---------- pedido guardado en este navegador ----------
  const KEY = 'zomma-pedido-v1';
  Z.leerPedido = () => {
    try {
      const p = JSON.parse(localStorage.getItem(KEY));
      if (p && typeof p.items === 'object') return p;
    } catch {}
    return { items: {} };
  };
  Z.guardarPedido = (p) => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} };
  Z.cantidad = (p = Z.leerPedido()) => Object.values(p.items).reduce((a, b) => a + b, 0);
  Z.producto = (id) => {
    for (const c of window.ZOMMA_CARTA || []) {
      const it = c.items.find((i) => i.id === id);
      if (it) return it;
    }
    return null;
  };

  // ---------- abierto desde el disco: las carpetas no abren su index.html solas ----------
  if (location.protocol === 'file:') {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || e.defaultPrevented) return;
      const href = a.getAttribute('href');
      if (/^(?:[a-z]+:|#)/i.test(href)) return;
      const m = href.match(/^([^?#]*)(.*)$/);
      if (!m[1] || !m[1].endsWith('/')) return;
      e.preventDefault();
      location.href = m[1] + 'index.html' + m[2];
    });
  }
})();
