// src/data/products.js

export const CATEGORIES = [
  "Todos",
  "Llaveros",
  "Portavasos",
  "Collar Mascota",
  "Tapiz",
  "Portamateras",
  "Aretes",
  "Espejos",
];

// status: "disponible" | "bajo_encargo"
export const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Tapiz Vertical",
    price: 210000,
    category: "Tapiz",
    status: "bajo_encargo",
    images: [
      "/productos/tapiz-vertical.jpeg",
      "/productos/tapiz-vertical-2.jpeg",
    ],
    description:
      "Tapiz vertical hecho a mano con hilo de algodón 100% natural y soporte de bambú. Puedes pedir el tuyo con el toque de color que más se ajuste a tu hogar.",
  },
  {
    id: 2,
    name: "Tapiz Diseño Rogala",
    price: 320000,
    category: "Tapiz",
    status: "bajo_encargo",
    images: ["/productos/tapiz-rogala.jpeg", "/productos/tapiz-rogala-2.jpeg"],
    description:
      "Tapiz hecho a mano con diseño de Rogala de gran formato con nudos intrincados. Se elabora bajo encargo en los tonos que prefieras.",
  },
  {
    id: 3,
    name: "Portamateras Colgante",
    price: 45000,
    category: "Portamateras",
    status: "disponible",
    images: ["/productos/portamatero.jpeg"],
    description:
      "Soporte para plantas pequeñas o medianas. Añádele un toque más a la magia que ya está en tu hogar.",
  },
  {
    id: 4,
    name: "Portavaso",
    price: 30000,
    category: "Portavasos",
    status: "bajo_encargo",
    images: ["/productos/portavasos.jpeg"],
    description:
      "Portavasos con flecos bohemios. Protegen tus superficies y decoran tu mesa.",
  },
  {
    id: 5,
    name: "Llavero Flores",
    price: 25000,
    category: "Llaveros",
    status: "bajo_encargo",
    images: [
      "/productos/llavero-flores.jpeg",
      "/productos/llavero-flores-2.jpeg",
    ],
    description:
      "Llavero con diseño floral, suave y resistente para tus llaves o bolso.",
  },
  {
    id: 6,
    name: "Llavero Corazón",
    price: 15000,
    category: "Llaveros",
    status: "disponible",
    images: [
      "/productos/llaveros-corazon.jpeg",
      "/productos/llavero-corazon-maleta.jpeg",
    ],
    description:
      "Llavero tejido en forma de corazón, ideal para decorar tus llaves o maleta.",
  },
  {
    id: 7,
    name: "Llavero Espiral",
    price: 15000,
    category: "Llaveros",
    status: "bajo_encargo",
    images: ["/productos/llavero-espiral.jpeg"],
    description:
      "Llavero con tejido en espiral, ligero y resistente para tus llaves o bolso.",
  },
  {
    id: 9,
    name: "Collar para Mascota Gato",
    price: 35000,
    category: "Collar Mascota",
    status: "bajo_encargo",
    images: [
      "/productos/collares-gato.jpeg",
      "/productos/collares-gato-2.jpeg",
      "/productos/gato-collar.jpeg",
      "/productos/gato-collar-2.jpeg",
    ],
    description:
      "Collar tejido a mano súper resistente, cómodo y hecho a la medida de tu mascota.",
  },
  {
    id: 10,
    name: "Aretes 4,5cm",
    price: 25000,
    category: "Aretes",
    status: "bajo_encargo",
    images: [
      "/productos/aretes-4.5.jpeg",
      "/productos/aretes-colores-4.5.jpeg",
    ],
    description:
      "Aretes artesanales grandes, ligeros y elegantes para cualquier ocasión.",
  },
  {
    id: 11,
    name: "Aretes 2,5cm",
    price: 20000,
    category: "Aretes",
    status: "bajo_encargo",
    images: ["/productos/aretes-2.5.jpeg"],
    description:
      "Aretes artesanales pequeños, ligeros y elegantes para cualquier ocasión.",
  },
  {
    id: 12,
    name: "Aretes Diamante",
    price: 40000,
    category: "Aretes",
    status: "bajo_encargo",
    images: [
      "/productos/aretes-diamante.jpeg",
      "/productos/aretes-diamante-2.jpeg",
    ],
    description:
      "Aretes artesanales con diseño geométrico diamante, ligeros y elegantes.",
  },
  {
    id: 13,
    name: "Aretes Plumas",
    price: 25000,
    category: "Aretes",
    status: "bajo_encargo",
    images: [
      "/productos/aretes-plumas.jpeg",
      "/productos/aretes-plumas-2.jpeg",
    ],
    description:
      "Aretes artesanales estilo pluma, ligeros y con caída natural.",
  },
];