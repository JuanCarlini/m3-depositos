/*
  Datos del proyecto M3 Depósitos, en un solo lugar.

  Superficies, cantidades y características: ficha del proyecto (26/11/2026).
  Plantas y medidas de las naves: planos del estudio (16/12/2026).
*/

export const marca = {
  ubicacion: {
    calle: "Wilde y Mendoza",
    barrio: "Fisherton",
    ciudad: "Rosario",
  },
};

/* Números del proyecto. */
export const resumen = {
  navesM2: "11.600 m²",
  navesCantidad: "15 unidades",
  navesRango: "200 a 1.300 m²",
  localesM2: "530 m²",
  oficinasM2: "600 m²",
};

/* Planta de una nave (o de dos que comparten plano). `ancho` y `alto` son los del SVG: todos salen de
   la misma escala del plano, así que el ancho también fija el tamaño relativo entre plantas. */
export type Planta = { src: string; ancho: number; alto: number; superficie: string; medidas: string };

/* Tipos de unidad. */
export const unidades: {
  id: string;
  nombre: string;
  descripcion: string;
  superficie: string;
  detalle: string;
  /* `lamina`: dibujo sobre el fondo Hueso de la página, se muestra entero. */
  imagen: { src: string; alt: string; ancho: number; alto: number; lamina?: boolean };
  plantas?: Planta[];
}[] = [
  {
    id: "naves",
    nombre: "Naves",
    descripcion: `${resumen.navesM2} de naves en ${resumen.navesCantidad}, para operaciones de distinta escala. Se puede incorporar entrepiso.`,
    superficie: resumen.navesRango,
    detalle: "Piso de hormigón llaneado para alto tránsito y cerramientos con panel Cover",
    imagen: { src: "/img/axonometria-naves.jpg", alt: "Axonometría de una fila de naves sin techo: estructura metálica verde, portones numerados D 03 a D 06 y camiones sobre la calle interna", ancho: 1800, alto: 1224, lamina: true },
    plantas: [
      { src: "/img/planta-190.svg", ancho: 341, alto: 502, superficie: "190 m²", medidas: "11,27 × 16,90 m" },
      { src: "/img/planta-210.svg", ancho: 374, alto: 502, superficie: "210 m²", medidas: "12,45 × 16,90 m" },
      { src: "/img/planta-950.svg", ancho: 1801, alto: 887, superficie: "951 y 960 m²", medidas: "Dos naves de 15,15 × 61,65 m" },
      { src: "/img/planta-1350.svg", ancho: 1795, alto: 652, superficie: "1.357 m²", medidas: "21,60 × 61,45 m" },
    ],
  },
  {
    id: "locales",
    nombre: "Locales comerciales",
    descripcion: "Sobre el frente del desarrollo, para comercio y atención al público.",
    superficie: `${resumen.localesM2} en total`,
    detalle: "Office, sanitarios y espacios en doble altura",
    imagen: { src: "/img/local.jpg", alt: "Interior de un local en doble altura usado como cafetería, con frente vidriado, entrepiso y escalera caracol", ancho: 1000, alto: 1335 },
  },
  {
    id: "oficinas",
    nombre: "Oficinas",
    descripcion: "En la planta alta del frente, con áreas comunes y salida a la terraza verde.",
    superficie: "Módulos de hasta 50 m²",
    detalle: `${resumen.oficinasM2} en total, con áreas comunes, servicios y terraza verde accesible`,
    imagen: { src: "/img/oficina.jpg", alt: "Interior de las oficinas, con puestos de trabajo, sector de estar y ventanales de piso a techo", ancho: 1000, alto: 1335 },
  },
];

export const precio = "Precio a consultar";

/* Infraestructura del complejo (ficha del proyecto): primero lo que diferencia a las naves. */
export const servicios: { titulo: string; texto: string }[] = [
  { titulo: "Hormigón llaneado", texto: "Pisos de hormigón llaneado preparados para alto tránsito." },
  { titulo: "Panel Cover", texto: "Cerramientos de las naves con panel Cover." },
  { titulo: "Entrepisos", texto: "Posibilidad de incorporar entrepisos en las naves." },
  { titulo: "Red de desagües", texto: "Desagües en todo el predio y las calles internas." },
  { titulo: "Alumbrado", texto: "Iluminación en calles internas y accesos." },
  { titulo: "Agua potable", texto: "Conexión de agua potable en cada unidad." },
];

/*
  Contacto. WhatsApp y Supabase salen de variables de entorno (ver .env.example):
  si NEXT_PUBLIC_WHATSAPP no está, el botón de WhatsApp no se muestra.
*/
export const contacto = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  mensaje: "Hola, busco una nave, local u oficina en M3 Depósitos. ¿Me pasan superficies, precios y disponibilidad?",
};
