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

  // ---------- foto ampliada ----------
  // Tocar la foto de un producto (un botón con data-foto) la muestra grande. Se cierra tocando afuera, con la cruz o con Escape.
  let visor, visorFoco;
  function cerrarFoto() {
    if (!visor || visor.hidden) return;
    visor.hidden = true;
    document.documentElement.style.overflow = '';
    visorFoco?.focus();
  }
  function abrirFoto(src, titulo) {
    if (!visor) {
      const css = document.createElement('style');
      css.textContent = `
        .visor-foto { position: fixed; inset: 0; z-index: 90; display: grid; place-items: center; padding: 24px; background: rgba(22,17,13,.84); backdrop-filter: blur(4px); animation: visor-in .2s ease; }
        .visor-foto[hidden] { display: none; }
        .visor-foto figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 14px; max-width: min(92vw, 720px); }
        .visor-foto img { max-width: 100%; max-height: 76vh; border-radius: 20px; object-fit: contain; box-shadow: 0 30px 80px -20px rgba(0,0,0,.8); animation: visor-zoom .28s cubic-bezier(.2,.8,.2,1); }
        .visor-foto figcaption { color: #F3EADB; font: 600 17px/1.3 'DM Sans', system-ui, sans-serif; text-align: center; }
        .visor-foto button { position: absolute; top: 16px; right: 16px; width: 44px; height: 44px; border: 0; border-radius: 999px; background: rgba(255,255,255,.14); color: #fff; font-size: 26px; line-height: 44px; cursor: pointer; }
        .visor-foto button:hover { background: rgba(255,255,255,.24); }
        @keyframes visor-in { from { opacity: 0; } }
        @keyframes visor-zoom { from { opacity: 0; transform: scale(.92); } }
        @media (prefers-reduced-motion: reduce) { .visor-foto, .visor-foto img { animation: none; } }`;
      document.head.appendChild(css);
      visor = document.createElement('div');
      visor.className = 'visor-foto';
      visor.setAttribute('role', 'dialog');
      visor.setAttribute('aria-modal', 'true');
      visor.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button type="button" aria-label="Cerrar foto">×</button>';
      visor.addEventListener('click', (e) => { if (!e.target.closest('img')) cerrarFoto(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarFoto(); });
      document.body.appendChild(visor);
    }
    visor.querySelector('img').src = src;
    visor.querySelector('img').alt = titulo;
    visor.querySelector('figcaption').textContent = titulo;
    visor.setAttribute('aria-label', titulo || 'Foto');
    visor.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    visor.querySelector('button').focus();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-foto]');
    if (!b) return;
    visorFoco = b;
    abrirFoto(b.dataset.foto, b.dataset.titulo || '');
  });

  // ---------- aviso de cookies ----------
  // La web no usa cookies propias ni seguimiento; el aviso solo informa el uso del almacenamiento local y se muestra una vez.
  const AVISO = 'zomma-aviso-cookies-v1';
  const base = (document.currentScript?.getAttribute('src') || '').replace(/assets\/zomma\.js.*$/, '');
  let avisado = false;
  try { avisado = !!localStorage.getItem(AVISO); } catch {}
  if (!avisado) {
    const mostrarAviso = () => {
      const aviso = document.createElement('div');
      aviso.setAttribute('role', 'region');
      aviso.setAttribute('aria-label', 'Aviso de cookies');
      aviso.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:70;max-width:420px;margin-left:auto;margin-right:auto;'
        + 'display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:18px;background:#15120F;color:#F4ECDF;'
        + "font:14px/1.45 'DM Sans',system-ui,sans-serif;box-shadow:0 18px 40px -16px rgba(0,0,0,.7)";
      aviso.innerHTML = `<p style="margin:0">No usamos cookies de publicidad ni de seguimiento: tu navegador solo guarda tu pedido. <a href="${base}legal/#cookies" style="color:#E9A23B;text-decoration:underline;text-underline-offset:3px">Más info</a></p>`
        + '<button type="button" style="flex:none;border:0;border-radius:999px;padding:9px 16px;background:#F4ECDF;color:#15120F;font:600 14px \'DM Sans\',system-ui,sans-serif;cursor:pointer">Entendido</button>';
      aviso.querySelector('button').addEventListener('click', () => {
        try { localStorage.setItem(AVISO, '1'); } catch {}
        aviso.remove();
      });
      document.body.appendChild(aviso);
    };
    if (document.body) mostrarAviso(); else document.addEventListener('DOMContentLoaded', mostrarAviso);
  }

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
