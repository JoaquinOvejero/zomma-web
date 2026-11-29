// Carta de Zomma. Precios de lista de la tienda online (octubre 2026).
// Editar este archivo actualiza la home y la página /carta.
// Las fotos cargadas desde la planilla ya vienen como link completo; las de acá son ids de la tienda online.
window.ZOMMA_IMG = (id) => (/^https?:\/\//.test(id) ? id : `https://pedidos.masdelivery.com/panel/images/dishes/1783/${id}/big.jpg?v=1`);

window.ZOMMA_CARTA = [
  { id: 'promos', nombre: 'Promociones', items: [
    { id: 'promo-bagel-langostinos', n: 'Bagel + langostinos', d: 'Bagel de salmón ahumado + 4 langostinos con salsa tártara.', precio: 36000, img: 1102540 },
    { id: 'promo-pulled-papa', n: 'Pulled + papa rellena', d: 'Pulled pork (pan casero, bondiola braseada, BBQ, cheddar y coleslaw) + papa rellena.', precio: 24800, img: 1102541 },
  ]},
  { id: 'sugerencias', nombre: 'Sugerencias', items: [
    { id: 'bastones-mozza', n: 'Bastones de mozza', d: 'Bastones de mozzarella rebozados en panko y cereal, con salsa BBQ.', u: '4 u.', precio: 16400, img: 462399 },
    { id: 'aros-cebolla', n: 'Aros de cebolla', d: 'Apanados en panko y cereal, con salsa BBQ.', u: '9 u.', precio: 15600, img: 462400 },
    { id: 'chicken-fingers', n: 'Chicken fingers', d: 'Tiras de pollo rebozadas en panko, cereal y sésamo, con salsa alioli.', u: '9 u.', precio: 17300, img: 462401, badge: '5 Lollapaloozas' },
    { id: 'langostinos', n: 'Langostinos apanados', d: 'Langostinos apanados en panko, con salsa tártara.', precio: 18100, img: 462402 },
    { id: 'papota', n: 'Papota (papa rellena)', d: 'Puré de papa con parmesano, cebolla de verdeo, panceta ahumada y cheddar.', precio: 10400, img: 462403 },
    { id: 'nachos', n: 'Nachos', d: 'Nachos con dip de cheddar.', u: '4 u.', precio: 10200, img: 462432 },
    { id: 'nachos-chili', n: 'Nachos con chili con carne', d: 'Nachos, cheddar, chili con carne y dip de queso ácido.', precio: 18500, img: 1214966 },
  ]},
  { id: 'burgers', nombre: 'Burgers & bagels', items: [
    { id: 'doble-cheese-burger', n: 'Doble cheese burger', d: 'Pan de papa, doble carne de 80 g, triple cheddar, mayonesa, ketchup, mostaza y cebollita morada.', precio: 14400, img: 462392 },
    { id: 'bagel-salmon', n: 'Bagel de salmón ahumado', d: 'Bagel casero, salmón ahumado, cream cheese, rúcula y cebolla morada.', precio: 17900, img: 462393 },
    { id: 'bagel-pastrami', n: 'Bagel de pastrami', d: 'Bagel casero, pastrón, mostaza, pepinos agridulces y cebolla caramelizada.', precio: 15900, img: 462394 },
    { id: 'pulled-pork', n: 'Pulled pork', d: 'Pan casero, bondiola braseada desmechada, salsa BBQ, cheddar y coleslaw.', precio: 14400, img: 462395 },
    { id: 'bagel-lomito', n: 'Bagel de lomito ahumado', d: 'Bagel casero, lomito ahumado, cheddar, cebolla crispy, mostaza dulce y panceta ahumada crocante.', precio: 14200, img: 462396 },
    { id: 'bagel-brie', n: 'Bagel brie', d: 'Bagel casero, queso brie, cebolla caramelizada, rúcula y manteca.', precio: 14200, img: 462397, veggie: true },
    { id: 'bagel-crudo', n: 'Bagel de jamón crudo', d: 'Bagel casero, jamón crudo, manteca, rúcula, tomates secos y parmesano en hebras.', precio: 12500, img: 462398 },
    { id: 'chicken-crispy', n: 'Chicken crispy sandwich', d: 'Pollo rebozado en panko y cereal, cheddar, cebolla morada, pepinos agridulces y mostaza.', precio: 14400, img: 537300 },
  ]},
  { id: 'ensaladas', nombre: 'Ensaladas', items: [
    { id: 'ensalada-queso-azul', n: 'Queso azul', d: 'Queso azul, mix de lechugas, panceta crocante, peras caramelizadas y nueces.', precio: 16900, img: 462407 },
    { id: 'ensalada-salmon', n: 'Salmón ahumado', d: 'Salmón ahumado, mix de lechugas, rúcula, cebolla morada y palta.', precio: 17900, img: 462408 },
    { id: 'ensalada-caesar', n: 'Caesar', d: 'Pollo, mix de verdes, parmesano y croutons.', precio: 17400, img: 462409 },
    { id: 'ensalada-caesar-crispy', n: 'Caesar crispy', d: 'Pollo crocante rebozado en cereal, mix de verdes, parmesano y croutons.', precio: 17800, img: 462410 },
  ]},
  { id: 'tapeos', nombre: 'Tapeos', items: [
    { id: 'tapeo-zomma', n: 'Tapeo Zomma', d: 'Brochettes caprese, mini árabes, bruschettas de salmón y de jamón crudo, atún a la gallega, choclo y cheddar y trufas de queso azul.', u: '15 piezas', precio: 28200, img: 462404 },
    { id: 'tapeo-dla-ostia', n: 'Tapeo D’la Ostia', d: 'Bruschettas de salmón, jamón crudo y espárrago, brochettes caprese y Caesar, trufas, mini tortillitas y tartines de cuatro quesos.', u: '20 piezas', precio: 38800, img: 462405 },
    { id: 'ponele-la-tapa', n: 'Ponele la Tapa', d: '12 variedades, 3 piezas de cada una, y una chambotta para compartir.', u: '36 piezas', precio: 57700, img: 462406 },
    { id: 'tapeo-veggie', n: 'Tapeo Veggie', d: 'Caprese, tartines de espinaca y de cuatro quesos, choclo y cheddar, bruschettas de camembert, trufas y una chambotta.', u: '12 piezas', precio: 22600, img: 537301, veggie: true },
  ]},
  { id: 'brochettes', nombre: 'Brochettes', items: [
    { id: 'brochette-bondiola', n: 'Bondiola y manzana', d: 'Bondiola laqueada y manzanas caramelizadas.', u: '4 u.', precio: 9900, img: 462411 },
    { id: 'brochette-caprese', n: 'Caprese', d: 'Mozzarella bocconcino, tomates confitados, aceituna negra y albahaca.', u: '4 u.', precio: 9400, img: 462412 },
    { id: 'brochette-pastrami', n: 'Pastrami', d: 'Pastrami casero, pepinos agridulces y tomates confitados.', u: '4 u.', precio: 9800, img: 462413 },
    { id: 'brochette-caesar', n: 'Caesar', d: 'Pollo, croutons, mix de lechugas, parmesano y salsa Caesar.', u: '4 u.', precio: 9900, img: 462414 },
    { id: 'brochette-criolla', n: 'Criolla', d: 'Lomo, cebolla, morrón y panceta ahumada.', u: '4 u.', precio: 11000, img: 462415 },
  ]},
  { id: 'bruschettas', nombre: 'Bruschettas', items: [
    { id: 'bruschetta-crudo', n: 'Jamón crudo', d: 'Jamón crudo, pesto de rúcula y nueces.', u: '4 u.', precio: 10300, img: 462416 },
    { id: 'bruschetta-esparragos', n: 'Espárragos', d: 'Espárragos, panceta ahumada crocante, mayonesa y huevo duro.', u: '4 u.', precio: 10300, img: 462417 },
    { id: 'bruschetta-cabra', n: 'Queso de cabra', d: 'Queso de cabra, tomates confitados y castañas en almíbar.', u: '4 u.', precio: 10300, img: 462418 },
    { id: 'bruschetta-camembert', n: 'Camembert', d: 'Camembert, rúcula y frutos del bosque.', u: '4 u.', precio: 10300, img: 462419 },
    { id: 'bruschetta-mejillones', n: 'Mejillones provenzal', d: 'Mejillones, ajo, perejil y vino blanco.', u: '4 u.', precio: 9800, img: 462420 },
    { id: 'bruschetta-salmon', n: 'Salmón ahumado', d: 'Salmón ahumado, cream cheese y sésamo negro.', u: '4 u.', precio: 11750, img: 462421 },
  ]},
  { id: 'pinxos', nombre: 'Pinxos', items: [
    { id: 'pinxo-cantimpalo', n: 'Cantimpalo y mozzarella', d: 'Cantimpalo, queso fontina y mozzarella.', u: '4 u.', precio: 5900, img: 462422 },
    { id: 'pinxo-puerro', n: 'Puerro y ricota', d: 'Puerro, ricota y nueces en masa filo crocante.', u: '4 u.', precio: 10400, img: 462423 },
    { id: 'pinxo-salchichita', n: 'Salchichita envuelta', d: 'Salchichita envuelta en masa, con panceta ahumada y cheddar.', u: '4 u.', precio: 5900, img: 462424 },
    { id: 'pinxo-tartin-4-quesos', n: 'Tartín 4 quesos', d: 'Tartín hojaldrado relleno de crema de cuatro quesos.', u: '4 u.', precio: 5900, img: 462425 },
    { id: 'pinxo-tartin-espinaca', n: 'Tartín crema de espinaca', d: 'Tartín hojaldrado relleno de crema de espinaca.', u: '4 u.', precio: 5900, img: 462426 },
    { id: 'pinxo-atun', n: 'Atún a la gallega', d: 'Atún a la gallega envuelto en masa filo.', u: '4 u.', precio: 11500, img: 462427 },
    { id: 'pinxo-choclo', n: 'Choclo y cheddar', d: 'Base crocante, choclo, cheddar y parmesano.', u: '4 u.', precio: 7250, img: 462428 },
    { id: 'pinxo-mini-arabe', n: 'Mini árabe', d: 'Mini árabe de pollo, rúcula, mostaza y sésamo.', u: '4 u.', precio: 9000, img: 462429 },
    { id: 'pinxo-trufa', n: 'Trufa de queso', d: 'Queso azul y nuez.', u: '4 u.', precio: 5900, img: 462430 },
    { id: 'pinxo-tortillita', n: 'Mini tortillita', d: 'Tortillitas de papa, cebolla y panceta ahumada.', u: '6 u.', precio: 5900, img: 462431 },
    { id: 'pinxo-chambotta', n: 'Chambotta siciliana', d: 'Berenjenas, morrones rojo, amarillo y verde, zanahoria y cebolla salteados, con tostadas para servir.', precio: 8300, img: 462434 },
  ]},
  { id: 'dulces', nombre: 'Dulces', items: [
    { id: 'cheesecake-maracuya', n: 'Cheesecake de maracuyá', d: 'Cheesecake con salsa de maracuyá.', precio: 4400, img: 462435 },
    { id: 'chococheesecake', n: 'Chococheesecake', d: 'Base de galletitas de chocolate y clásico cheesecake con dulce de leche y chocolate.', precio: 4400, img: 462436 },
    { id: 'brownie', n: 'Brownie', d: 'Brownie casero con nuez y dulce de leche.', precio: 4400, img: 462437 },
    { id: 'cheesecake-frutos-rojos', n: 'Cheesecake de frutos rojos', d: 'Cheesecake New York con salsa de frutos rojos y arándanos.', precio: 4400, img: 1102531 },
    { id: 'lemon-pie', n: 'Lemon pie', d: 'Masa sablée, curd de limón y merengue seco.', precio: 4400, img: 1102532 },
    { id: 'crumble-manzanas', n: 'Crumble de manzanas', d: 'Masa sablée, manzanas y crumble crocante.', precio: 4400, img: 1102534 },
    { id: 'degustacion-dulces', n: 'Degustación de dulces', d: 'Caja con toda nuestra variedad de dulces.', u: '6 u.', precio: 25500, img: 1102535 },
  ]},
  { id: 'bebidas', nombre: 'Bebidas', items: [
    { id: 'stella-473', n: 'Stella Artois lata 473 cc', d: 'Cerveza lager premium en lata.', precio: 8400, icon: 'beer' },
  ]},
];
