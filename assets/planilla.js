// Carta desde Google Sheets: precios, stock y productos se editan en la planilla, sin usuario en la web.
// Planilla "ZOMMA PRECIOS", hoja "Carta". Alcanza con que esté compartida como "Cualquier persona con el enlace puede ver".
// Se lee con un <script> de la API gviz (JSONP) y no con fetch: así también anda con la página abierta como archivo,
// donde el navegador bloquea el fetch a Google. Vacío = se usa la carta de assets/catalogo.js.
// La hoja "Envíos" tiene los rangos de cuadras y el precio de cada uno (la lee solo la página de la carta).
const PLANILLA_ID = '1x7-wMNMeGwyV5CKC34mioZit0g2HpGFkCuNCMC0FSHE';
const PLANILLA_HOJA = 'Carta';
const PLANILLA_ENVIOS = 'Envíos';

(() => {
  const Z = window.Zomma;
  const LOCAL = window.ZOMMA_CARTA;
  const CACHE = 'zomma-planilla-v2';
  const CACHE_ENVIOS = 'zomma-envios-v1';
  let pedidos = 0;

  // Pide una hoja y la devuelve como filas de texto (la primera es el encabezado).
  function leerPlanilla(hoja, ms) {
    return new Promise((resolve, reject) => {
      const cb = `__zommaPlanilla${Date.now()}_${++pedidos}`;
      const s = document.createElement('script');
      const fin = (err, filas) => { clearTimeout(corte); delete window[cb]; s.remove(); err ? reject(err) : resolve(filas); };
      const corte = setTimeout(() => fin(new Error('tiempo')), ms);
      window[cb] = (res) => {
        if (res?.status !== 'ok') return fin(new Error(res?.errors?.[0]?.message || 'planilla'));
        const celda = (c) => (c == null || c.v == null ? '' : String(c.v));
        const cab = res.table.cols.map((c) => c.label || '');
        fin(null, [cab, ...res.table.rows.map((r) => r.c.map(celda))]);
      };
      s.onerror = () => fin(new Error('red'));
      s.src = `https://docs.google.com/spreadsheets/d/${PLANILLA_ID}/gviz/tq?sheet=${encodeURIComponent(hoja)}&headers=1&tqx=out:json;responseHandler:${cb}&_=${Date.now()}`;
      document.head.appendChild(s);
    });
  }

  const clave = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();
  const slug = (s) => clave(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const si = (s) => ['si', 'sí', 'x', '1', 'true', 'verdadero'].includes(clave(s));
  const no = (s) => ['no', '0', 'false', 'falso', 'sin stock', 'pausado'].includes(clave(s));

  // Columna "foto": link de Google Drive (compartido como "Cualquier persona con el enlace") o de cualquier imagen pública.
  // Drive no deja usar el link de compartir como imagen, así que se pasa a su miniatura.
  function fotoURL(s) {
    if (!s || /["'<>\s]/.test(s)) return '';
    const drive = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]{20,})/);
    if (drive) return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w800`;
    return /^https?:\/\//.test(s) ? s : '';
  }

  // Arma la carta con el orden de la planilla. Fotos e íconos salen de la columna "foto" o, si está vacía,
  // de catalogo.js por el id; un producto nuevo sin foto toma un id a partir del nombre y se muestra con un ícono.
  function armarCarta([cab, ...filas] = []) {
    if (!cab) return null;
    const col = Object.fromEntries(cab.map((h, i) => [clave(h), i]));
    if (col.nombre === undefined || col.precio === undefined) return null;
    const v = (f, k) => (col[k] === undefined ? '' : String(f[col[k]] ?? '').trim());

    const base = new Map();
    for (const c of LOCAL) for (const it of c.items) base.set(it.id, { it, cat: c });

    const cats = new Map();
    const vistos = new Set();
    for (const f of filas) {
      const nombre = v(f, 'nombre');
      const precio = parseInt(v(f, 'precio').replace(/\D/g, ''), 10);
      if (!nombre || !(precio > 0) || no(v(f, 'disponible'))) continue;
      let id = v(f, 'id') || slug(nombre);
      while (vistos.has(id)) id += '-2';
      vistos.add(id);
      const previo = base.get(id);
      const catNombre = v(f, 'categoria') || previo?.cat.nombre || 'Otros';
      const catLocal = LOCAL.find((c) => clave(c.nombre) === clave(catNombre));
      const catId = catLocal?.id || slug(catNombre);
      const foto = fotoURL(v(f, 'foto') || v(f, 'imagen'));
      if (!cats.has(catId)) cats.set(catId, { id: catId, nombre: catNombre, items: [] });
      const it = {
        id,
        n: nombre,
        d: v(f, 'descripcion'),
        precio,
        ...(foto ? { img: foto } : previo?.it.img ? { img: previo.it.img } : { icon: previo?.it.icon || 'utensils' }),
      };
      if (v(f, 'porcion')) it.u = v(f, 'porcion');
      if (si(v(f, 'veggie'))) it.veggie = true;
      if (si(v(f, 'sin tacc') || v(f, 'sin tac') || v(f, 'sintacc'))) it.sinTacc = true;
      if (v(f, 'etiqueta')) it.badge = v(f, 'etiqueta');
      cats.get(catId).items.push(it);
    }
    const carta = [...cats.values()].filter((c) => c.items.length);
    return carta.length ? carta : null;
  }

  function usar(filas) {
    const carta = filas && armarCarta(filas);
    if (carta) window.ZOMMA_CARTA = carta;
    return !!carta;
  }

  // Las páginas esperan esta promesa antes de dibujar la carta. Si la planilla no responde en 4 s
  // se usa la última versión que se pudo leer en este navegador y, si no hay, la de catalogo.js.
  Z.cartaLista = (async () => {
    if (!PLANILLA_ID) return 'local';
    try {
      const filas = await leerPlanilla(PLANILLA_HOJA, 4000);
      if (usar(filas)) {
        try { localStorage.setItem(CACHE, JSON.stringify(filas)); } catch {}
        return 'planilla';
      }
    } catch {}
    let guardada = null;
    try { guardada = JSON.parse(localStorage.getItem(CACHE)); } catch {}
    return usar(guardada) ? 'guardada' : 'local';
  })();

  // Rangos de envío ordenados: [{ desde, hasta, precio }] en cuadras. Vacío = el envío se confirma por WhatsApp.
  function armarEnvios([cab, ...filas] = []) {
    if (!cab) return [];
    const col = Object.fromEntries(cab.map((h, i) => [clave(h).split(' ')[0], i]));
    const n = (f, k) => parseInt(String(f[col[k]] ?? '').replace(/\D/g, ''), 10);
    return filas
      .map((f) => ({ desde: n(f, 'desde'), hasta: n(f, 'hasta'), precio: n(f, 'precio') }))
      .filter((r) => r.desde >= 0 && r.hasta > r.desde && r.precio > 0)
      .sort((a, b) => a.desde - b.desde);
  }

  let envios;
  Z.envios = () => (envios ||= (async () => {
    try {
      const rangos = armarEnvios(await leerPlanilla(PLANILLA_ENVIOS, 4000));
      if (rangos.length) {
        try { localStorage.setItem(CACHE_ENVIOS, JSON.stringify(rangos)); } catch {}
        return rangos;
      }
    } catch {}
    try { return JSON.parse(localStorage.getItem(CACHE_ENVIOS)) || []; } catch { return []; }
  })());
})();
