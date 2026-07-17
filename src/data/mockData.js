// Datos de ejemplo para poblar las vistas. En producción,
// estas funciones/objetos se sustituyen por llamadas a la API real.

export const CANTOS = [
  { id: 1, titulo: 'Junto a ti María', autor: 'Popular', liturgico: 'Mariano', momento: 'Comunión', dificultad: 'Baja' },
  { id: 2, titulo: 'Pescador de hombres', autor: 'Cesáreo Gabaráin', liturgico: 'Ordinario', momento: 'Comunión', dificultad: 'Media' },
  { id: 3, titulo: 'Himno a la alegría', autor: 'L. van Beethoven', liturgico: 'Ordinario', momento: 'Entrada', dificultad: 'Media' },
  { id: 4, titulo: '¿Quién nos separará?', autor: 'Marco Frisina', liturgico: 'Ordinario', momento: 'Comunión', dificultad: 'Alta' },
  { id: 5, titulo: 'Alma Misionera', autor: 'Casaldáliga / Acedo', liturgico: 'Ordinario', momento: 'Comunión', dificultad: 'Alta' },
  { id: 6, titulo: 'Te presentamos el vino y el pan', autor: 'Popular', liturgico: 'Ordinario', momento: 'Ofertorio', dificultad: 'Baja' },
  { id: 7, titulo: 'Ven, Espíritu Santo', autor: 'Popular', liturgico: 'Pentecostés', momento: 'Entrada', dificultad: 'Media' }
];

export const CANTO_DETALLE = {
  1: {
    titulo: 'Junto a ti María',
    autor: 'Popular',
    liturgico: 'Mariano',
    momento: 'Comunión',
    dificultad: 'Baja',
    youtube: 'https://youtu.be/w3fiDPxKu9g',
    letra: `[Do]Junto a ti Ma[Sol]ría, [Lam]como un niño [Mim]quiero estar,
[Fa]tómame en tus [Do]brazos, [Re7]guíame en mi ca[Sol]minar.

[Do]Quiero que me e[Sol]duques, [Lam]que me enseñes [Mim]a rezar,
[Fa]hazme transpa[Do]rente, [Sol]lléname de [Do]paz.

[Do]Ma[Sol]rí[Lam]a, [Mim]madre, [Fa]Ma[Do]rí[Re7]a. [Sol]
[Do]Ma[Sol]rí[Lam]a, [Mim]madre, [Fa]Ma[Do]rí[Sol]a. [Do]

[Do]Gracias Madre [Sol]mía, [Lam]por llevarnos [Mim]a Jesús,
[Fa]haznos más hu[Do]milder, [Re7]tan sencillos [Sol]como tú.`
  }
};

export const LISTAS = [
  { id: 1, nombre: 'Cantos Navideños', descripcion: 'Una selección de villancicos y cantos tradicionales para la temporada de Navidad. Incluye melodías clásicas para celebraciones y adoración.', total: 24, cantos: [1, 2, 3] },
  { id: 2, nombre: 'Cantos Para Niños', descripcion: 'Cantos alegres y educativos diseñados para niños. Perfectos para enseñar la fe de una manera divertida y participativa.', total: 12, cantos: [6, 7] },
  { id: 3, nombre: 'Cantos de Misa', descripcion: 'Una colección estructurada de cantos para cada parte de la celebración eucarística, desde la entrada hasta la salida. Ideal para coros parroquiales.', total: 19, cantos: [1, 2, 3, 4, 5, 6, 7] },
  { id: 4, nombre: 'Cantos de Alabanza', descripcion: 'Himnos vibrantes y llenos de energía para la adoración comunitaria. Enfocados en la alabanza y la glorificación a Dios.', total: 10, cantos: [4, 5] },
  { id: 5, nombre: 'Cantos Marianos', descripcion: 'Cantos dedicados a la Santísima Virgen María. Una colección para la oración y la devoción mariana en diferentes ocasiones.', total: 34, cantos: [1] },
  { id: 6, nombre: 'Cantos de Cuaresma', descripcion: 'Una selección de cantos para el tiempo de penitencia y reflexión. Incluye melodías para la meditación y el arrepentimiento.', total: 24, cantos: [2, 4] }
];

export const ESQUEMAS = [
  { id: 1, nombre: 'Misa Dominical - Pascua', resumen: 'Entrada, ofertorio, comunión y salida', liturgico: 'Pascua', momentos: [
    { momento: 'Entrada', canto: 'Resucitó', autor: 'Tradicional' },
    { momento: 'Ofertorio', canto: 'Ofrenda de Amor', autor: 'Varios' },
    { momento: 'Comunión', canto: 'Yo soy el Pan de Vida', autor: 'J. Aranguren' },
    { momento: 'Salida', canto: 'Cristo Vive', autor: 'Popular' }
  ]},
  { id: 2, nombre: 'Ven Espíritu Ven', resumen: 'Alabanza' },
  { id: 3, nombre: 'Domingo de Ramos', resumen: 'Entrada, Evangelio, comunión y salida' },
  { id: 4, nombre: 'Misa de Sanación', resumen: 'Alabanza, adoración, intercesión y salida' },
  { id: 5, nombre: 'Misa Dominical - Adviento', resumen: 'Entrada, meditación, ofertorio y comunión' }
];

export const CORISTAS = [
  { id: 1, nombre: 'Juan Pérez', telefono: '961 432 8804', fechaIngreso: '10/06/2026' },
  { id: 2, nombre: 'Monse Cruz', telefono: '961 432 8804', fechaIngreso: '11/02/2026' },
  { id: 3, nombre: 'Pablo Méndez', telefono: '961 422 0804', fechaIngreso: '13/03/2026' }
];

export const INVENTARIO = [
  { id: 1, articulo: 'Micrófono', categoria: 'Sonido', estado: 'En uso', modelo: 'A12/26' },
  { id: 2, articulo: 'Bocina', categoria: 'Sonido', estado: 'En buen estado', modelo: 'A12/26' },
  { id: 3, articulo: 'Micrófono', categoria: 'Sonido', estado: 'En mal estado', modelo: 'A12/26' }
];

export const FINANZAS = {
  totalIngresos: 4850,
  totalEgresos: 2340,
  balance: 2510,
  movimientos: [
    { id: 1, fecha: '10/06/2026', tipo: 'Ingresos', concepto: 'Material', monto: 1002 },
    { id: 2, fecha: '01/06/2026', tipo: 'Egresos', concepto: 'Material', monto: 1132 }
  ]
};

export const PUBLICACIONES = [
  {
    id: 1,
    autor: 'Juan Pérez',
    tipo: 'Aviso',
    hace: 'hace 1 hora',
    titulo: 'Cambio de horario de ensayo',
    contenido: 'Hola equipo, les confirmo que el ensayo del domingo se ha movido una hora antes, a las 5:00 PM.'
  },
  {
    id: 2,
    autor: 'Juan Pérez',
    tipo: 'Aviso',
    hace: 'hace 1 hora',
    titulo: 'Cambio de horario de ensayo',
    contenido: 'Hola equipo, les confirmo que el ensayo del domingo se ha movido una hora antes, a las 5:00 PM.'
  }
];

export const EVENTOS = [
  { id: 1, dia: 1, mes: 'Junio 2026', titulo: 'Ensayo', hora: '9:30 AM' },
  { id: 2, dia: 4, mes: 'Junio 2026', titulo: 'Misa de Tarde', hora: '4:00 p.m' },
  { id: 3, dia: 9, mes: 'Junio 2026', titulo: 'Pascua', hora: '12:00 p.m' },
  { id: 4, dia: 8, mes: 'Junio 2026', titulo: 'Ensayo', hora: '9:30 AM' },
  { id: 5, dia: 15, mes: 'Junio 2026', titulo: 'Misa', hora: '8:00 AM' }
];

export const PROXIMOS_EVENTOS = [
  { id: 1, titulo: 'Ensayo general del coro', fecha: 'Lunes 23 Jun · 7:00 PM' },
  { id: 2, titulo: 'Misa dominical con coro', fecha: 'Domingo 29 Jun · 10:00 AM' },
  { id: 3, titulo: 'Presentación especial', fecha: 'Viernes 4 Jul · 6:30 PM' }
];

export const ESTADISTICAS_TABS = ['Inventario', 'Finanzas', 'Corista', 'Eventos'];
