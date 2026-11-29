// Costo de envío por distancia. La dirección se busca en el normalizador de direcciones de la Ciudad (USIG):
// es gratis, no pide clave y acepta pedidos desde cualquier página, también abierta como archivo.
// Los rangos de cuadras y sus precios están en la hoja "Envíos" de la planilla (ver planilla.js).
(() => {
  const Z = window.Zomma;
  const USIG = 'https://servicios.usig.buenosaires.gob.ar/normalizar/?geocodificar=TRUE&srid=4326';
  const LOCAL = { lat: -34.623559, lon: -58.430584 }; // Doblas 571, según el mismo servicio

  // La distancia se cuenta como recorrido por la cuadrícula (cuadras hacia un lado + hacia el otro), no en línea recta.
  // Medido con el servicio: 10 cuadras de Doblas, J. M. Moreno, La Plata y Rivadavia miden entre 1.340 y 1.410 m,
  // y en Caballito las calles están giradas unos 11° en sentido horario respecto del norte.
  const METROS_CUADRA = 136;
  const GIRO = (-11 * Math.PI) / 180;

  async function usig(texto, max) {
    const ctrl = new AbortController();
    const corte = setTimeout(() => ctrl.abort(), 6000);
    try {
      const r = await fetch(`${USIG}&maxOptions=${max}&direccion=${encodeURIComponent(texto)}`, { signal: ctrl.signal });
      if (!r.ok) throw new Error('servicio');
      return await r.json();
    } finally {
      clearTimeout(corte);
    }
  }

  // El servicio devuelve las calles de CABA en mayúsculas: "RIVADAVIA AV." → "Rivadavia Av.".
  // "de", "del", "la"… quedan en minúscula salvo al principio ("República Bolivariana de Venezuela", "La Plata Av.").
  const titulo = (s) => String(s).toLowerCase()
    .replace(/(^|[\s.,(/-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase())
    .replace(/(?<=\S\s)(De|Del|La|Las|Los|Y|E)(?=\s)/g, (w) => w.toLowerCase());
  // En CABA la misma calle aparece como "ACOYTE" y "ACOYTE AV." según el tramo. Se ofrece una sola y,
  // buscando sin el "AV.", el servicio elige el tramo que corresponde a la altura.
  const sinAv = (s) => String(s).replace(/\s+AV\.?$/i, '').trim();

  function cuadras({ lat, lon }) {
    const r = Math.PI / 180;
    const x = (lon - LOCAL.lon) * r * 6371000 * Math.cos(LOCAL.lat * r);
    const y = (lat - LOCAL.lat) * r * 6371000;
    const u = x * Math.cos(GIRO) - y * Math.sin(GIRO);
    const v = x * Math.sin(GIRO) + y * Math.cos(GIRO);
    return Math.round((Math.abs(u) + Math.abs(v)) / METROS_CUADRA);
  }

  Z.envio = {
    titulo,

    // Sugerencias para el campo de la calle. Si el texto ya trae número ("doblas 571") vienen con altura.
    async sugerencias(texto) {
      const j = await usig(texto, 10);
      const vistas = new Set();
      const lista = (j.direccionesNormalizadas || [])
        .filter((d) => d.tipo === 'calle' || d.tipo === 'calle_altura')
        .map((d) => ({ calle: sinAv(d.nombre_calle), partido: d.nombre_partido, altura: d.tipo === 'calle_altura' ? String(d.altura) : '' }))
        .filter((d) => !vistas.has(d.calle + d.partido + d.altura) && vistas.add(d.calle + d.partido + d.altura));
      // Primero CABA, y dentro de cada grupo las calles que empiezan con lo escrito ("rivadavia" antes que "Pje. (alt. Rivadavia)").
      const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
      const inicio = norm(texto).replace(/^(av(enida)?\.?\s+)/, '').replace(/\s*\d.*$/, '');
      const orden = (d) => (d.partido === 'CABA' ? 0 : 2) + (norm(d.calle).startsWith(inicio) ? 0 : 1);
      return lista.sort((a, b) => orden(a) - orden(b));
    },

    // Ubica calle + altura. Devuelve { texto, calle, altura, cuadras } o null si esa altura no existe en la calle.
    // Si el servicio no responde, la promesa falla y la página deja el envío a confirmar.
    async ubicar(calle, altura) {
      const j = await usig(`${calle.calle} ${altura}${calle.partido === 'CABA' ? ', CABA' : ''}`, 10);
      const d = (j.direccionesNormalizadas || []).find((x) => x.tipo === 'calle_altura' && sinAv(x.nombre_calle) === calle.calle && x.nombre_partido === calle.partido && x.coordenadas);
      if (!d) return null;
      const nombre = `${titulo(d.nombre_calle)}${d.nombre_partido === 'CABA' ? '' : `, ${d.nombre_partido}`}`;
      return { texto: `${nombre} ${d.altura}`, calle: nombre, altura: String(d.altura), cuadras: cuadras({ lat: +d.coordenadas.y, lon: +d.coordenadas.x }) };
    },

    // Precio del rango donde cae la distancia; null si está fuera de todos (envío a confirmar).
    precio(n, rangos) {
      return rangos.find((r) => n >= r.desde && n <= r.hasta)?.precio ?? null;
    },
  };
})();
