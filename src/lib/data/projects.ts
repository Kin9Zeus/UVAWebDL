export type Project = {
  id: string;
  name: string;
  description: string;
  images: string[];
  category?: string;
  /** Encuadre (object-position) de la portada cuando la foto no es apaisada, p. ej. "50% 20%". */
  featuredPosition?: string;
  /** Ficha técnica opcional: se muestra bajo la descripción. */
  details?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    id: "la-heroica-bar",
    name: "La Heroica Bar",
    description:
      "Un pedazo de Cartagena en el corazón de Pereira. La Heroica Bar trae el ambiente de la ciudad amurallada a la Avenida Circunvalar sin copiarla: la cuenta a través de la luz, el color y la materia.\n\nArcos color terracota enmarcan el acceso y la terraza abierta a la avenida. La barra, revestida en listones de madera con luz cálida indirecta en la base, organiza el espacio y lo convierte en el centro del encuentro.\n\nLas baldosas de patrones geométricos y las texturas de inspiración árabe recuerdan a los inmigrantes del Medio Oriente, los «turcos», que llegaron a la costa Caribe a comienzos del siglo XX. Murales con caligrafía, retratos de palenqueras y bombillas de filamento completan una atmósfera cálida que cobra vida al caer la noche.",
    images: [
      "/projects/La-Heroica-Bar/3.jpg",
      "/projects/La-Heroica-Bar/2.jpg",
      "/projects/La-Heroica-Bar/9.jpg",
      "/projects/La-Heroica-Bar/1.jpg",
      "/projects/La-Heroica-Bar/4.jpg",
      "/projects/La-Heroica-Bar/5.jpg",
      "/projects/La-Heroica-Bar/6.jpg",
      "/projects/La-Heroica-Bar/7.jpg",
      "/projects/La-Heroica-Bar/8.jpg",
      "/projects/La-Heroica-Bar/10.jpg",
      "/projects/La-Heroica-Bar/11.jpg",
      "/projects/La-Heroica-Bar/12.jpg",
      "/projects/La-Heroica-Bar/13.jpg",
      "/projects/La-Heroica-Bar/14.jpg",
      "/projects/La-Heroica-Bar/15.jpg",
      "/projects/La-Heroica-Bar/16.jpg",
      "/projects/La-Heroica-Bar/17.jpg",
    ],
    category: "hospitalidad",
    // La portada es la entrada (foto vertical): se encuadra para que entren el letrero y el arco.
    featuredPosition: "50% 20%",
    details: [
      { label: "Tipología", value: "Bar · interiorismo comercial" },
      { label: "Ubicación", value: "Av. Circunvalar, Pereira, Risaralda" },
      { label: "Año", value: "2018" },
      { label: "Diseño y ejecución", value: "UVA Arquitectura · Tofino Architecture" },
      { label: "Marca y comunicación", value: "Berkana Consultora" },
      { label: "Fotografía", value: "Sebastián Arias Duque" },
    ],
  },
  {
    id: "la-mahaus",
    name: "La Mahaus",
    description:
      "La Mahaus – Vivienda campestre de estilo industrial e integrada a la naturaleza. Las vistas exteriores muestran volúmenes de madera, concreto y metal en un entorno montañoso. Los interiores combinan materiales rústicos e industriales: vigas a la vista, muros de ladrillo, mesas de madera maciza y grandes ventanales hacia el bosque. Las habitaciones presentan iluminación cálida indirecta, paredes oscuras y vistas panorámicas; el baño integra madera y concreto con regadera y tina.",
    images: [
      "/projects/La-Mahaus/1.jpg",
      "/projects/La-Mahaus/2.jpg",
      "/projects/La-Mahaus/3.jpg",
      "/projects/La-Mahaus/4.jpg",
      "/projects/La-Mahaus/5.jpg",
      "/projects/La-Mahaus/6.jpg",
      "/projects/La-Mahaus/7.jpg",
      "/projects/La-Mahaus/9.jpg",
      "/projects/La-Mahaus/10.jpg",
      "/projects/La-Mahaus/11.jpg",
    ],
  },
  {
    id: "selva-negra",
    name: "SELVA NEGRA",
    description:
      "SELVA NEGRA – Proyecto de glamping con acabados y espacios de lujo, centrado en brindar una experiencia de alojamiento en la naturaleza sin renunciar al confort.",
    images: [
      "/projects/selva-negra/g1.jpg",
      "/projects/selva-negra/g2.jpg",
      "/projects/selva-negra/g3.jpg",
      "/projects/selva-negra/g4.jpg",
      "/projects/selva-negra/g5.jpg",
      "/projects/selva-negra/g6.jpg",
      "/projects/selva-negra/g7.jpg",
    ],
    category: "glamping",
  },
  {
    id: "apartamento-em",
    name: "Apartamento Em",
    description:
      "Remodelación total de apartamento contemporáneo. Los interiores muestran un ambiente sobrio con paleta de grises y beiges, pisos de madera y detalles en mármol. En las zonas sociales hay sofá gris, mesas de centro, plantas y luminarias; los dormitorios siguen la misma estética minimalista con mobiliario de líneas sencillas y grandes.",
    images: [
      "/projects/Apartamento-Em/1.jpg",
      "/projects/Apartamento-Em/2.jpg",
      "/projects/Apartamento-Em/3.jpg",
      "/projects/Apartamento-Em/4.jpg",
      "/projects/Apartamento-Em/5.jpg",
      "/projects/Apartamento-Em/6.jpg",
      "/projects/Apartamento-Em/7.jpg",
    ],
    // Puedes asignar una categoría si quieres mostrar la etiqueta
    // category: "residencial",
  },
  {
    id: "casa-lievano",
    name: "Casa Liévano",
    description:
      "Diseño y construcción de vivienda campestre nueva. Las fotos muestran una casa de un nivel con cubiertas planas, volúmenes de concreto claro y celosías. Hay un patio con piscina y un muro decorativo. Los interiores combinan sala con jardín, cocina con isla de mármol y dormitorio con cama tipo plataforma de madera.",
    images: [
      "/projects/Casa-Lievano/1.jpg",
      "/projects/Casa-Lievano/2.jpg",
      "/projects/Casa-Lievano/3.jpg",
      "/projects/Casa-Lievano/4.jpg",
      "/projects/Casa-Lievano/5.jpg",
      "/projects/Casa-Lievano/6.jpg",
      "/projects/Casa-Lievano/7.jpg",
      "/projects/Casa-Lievano/8.jpg",
      "/projects/Casa-Lievano/9.jpg",
    ],
  },
  {
    id: "fenat",
    name: "FENAT",
    description:
      "FENAT (Estudio Dental) – Diseño comercial odontológico. La fachada curva beige tiene ventanas redondas y la marca FENAT en gran formato. En el interior, la recepción emplea paredes onduladas, iluminación perimetral y un mostrador curvo. Las salas de consulta y tratamientos combinan muebles blancos, madera y techos con tragaluces circulares. Se incluyen áreas de oficinas y reuniones con separadores iluminados y mobiliario ergonómico.",
    images: [
      "/projects/FENAT/1.jpg",
      "/projects/FENAT/2.jpg",
      "/projects/FENAT/3.jpg",
      "/projects/FENAT/4.jpg",
      "/projects/FENAT/5.jpg",
      "/projects/FENAT/6.jpg",
      "/projects/FENAT/7.jpg",
      "/projects/FENAT/8.jpg",
    ],
  },
  
  {
    id: "residencia-lepore",
    name: "Residencia Lepore",
    description:
      "Residencia Lepore – Diseño de vivienda campestre con estilo brutalista, que sugiere uso de concreto expuesto y geometría fuerte",
    images: [
      "/projects/Residencia-Lepore/1.jpg",
      "/projects/Residencia-Lepore/2.jpg",
      "/projects/Residencia-Lepore/3.jpg",
      "/projects/Residencia-Lepore/4.jpg",
      "/projects/Residencia-Lepore/5.jpg",
      "/projects/Residencia-Lepore/6.jpg",
      "/projects/Residencia-Lepore/7.jpg",
      "/projects/Residencia-Lepore/8.jpg",
      "/projects/Residencia-Lepore/9.jpg",
      "/projects/Residencia-Lepore/10.jpg",
      "/projects/Residencia-Lepore/11.jpg",
      "/projects/Residencia-Lepore/12.jpg",
    ],
  },
  {
    id: "casa-de-las-arenas",
    name: "Casa de las Arenas",
    description:
      "Casa de las Arenas – Vivienda inspirada en la casa cafetera tradicional, con un carácter rústico y moderno. La cocina combina muebles de madera y encimeras negras, suelo de baldosas con patrones y ventanales de hierro. Los espacios se articulan alrededor de un patio interior ajardinado con luz cenital; la paleta mezcla ladrillo visto, concreto y azulejos hidráulicos creando un ambiente acogedor.",
    images: [
      "/projects/casa-de-las-arenas/2.jpg",
      "/projects/casa-de-las-arenas/3.jpg",
      "/projects/casa-de-las-arenas/4.jpg",
      "/projects/casa-de-las-arenas/5.jpg",
      "/projects/casa-de-las-arenas/6.jpg",
      "/projects/casa-de-las-arenas/7.jpg",
      "/projects/casa-de-las-arenas/8.jpg",
      "/projects/casa-de-las-arenas/C2.jpg",
    ],
  },
  {
    id: "doux",
    name: "Doux",
    description:
      "Diseño para Doux Depilación Médica – Diseño interior comercial para un centro de depilación. El vestíbulo utiliza mármol blanco, listones de madera y números grandes en azul para marcar las cabinas. Las salas de tratamiento son minimalistas, con camillas ajustables, superficies lisas y luminarias integradas. También se incluyen espacios de oficina y baño con estilo sobrio.",
    images: [
      "/projects/Doux/1.jpg",
      "/projects/Doux/2.jpg",
      "/projects/Doux/3.jpg",
      "/projects/Doux/4.jpg",
      "/projects/Doux/5.jpg",
      "/projects/Doux/6.jpg",
      "/projects/Doux/7.jpg",
      "/projects/Doux/8.jpg",
      "/projects/Doux/9.jpg",
      "/projects/Doux/10.jpg",
    ],
  },
  {
    id: "maracay-ciudad-campestre",
    name: "Maracay Ciudad Campestre",
    description:
      "Maracay Ciudad Campestre – Ampliación y remodelación de vivienda en un exclusivo condominio. Una de las imágenes muestra una casa contemporánea de un piso con muros blancos, base de piedra negra y balcón de vidrio rodeada de césped y bambú; con arquitectura que apunta a un diseño moderno en un entorno campestre.",
    images: [
      "/projects/Maracay-Ciudad-Campestre/1.jpg",
      "/projects/Maracay-Ciudad-Campestre/2.jpg",
      "/projects/Maracay-Ciudad-Campestre/3.jpg",
      "/projects/Maracay-Ciudad-Campestre/4.jpg",
      "/projects/Maracay-Ciudad-Campestre/5.jpg",
      "/projects/Maracay-Ciudad-Campestre/6.jpg",
      "/projects/Maracay-Ciudad-Campestre/7.jpg",
      "/projects/Maracay-Ciudad-Campestre/8.jpg",
      "/projects/Maracay-Ciudad-Campestre/9.jpg",
      "/projects/Maracay-Ciudad-Campestre/10.jpg",
    ],
  },
  {
    id: "restaurante-italiano",
    name: "Restaurante Italiano",
    description:
      "Restaurante italiano – Diseño de restaurante con mezcla de estilo mediterráneo, industrial y clásico; con un concepto que apunta a combinar materiales cálidos con elementos industriales.",
    images: [
      "/projects/Restaurante-italiano/1.jpg",
      "/projects/Restaurante-italiano/2.jpg",
      "/projects/Restaurante-italiano/3.jpg",
      "/projects/Restaurante-italiano/4.jpg",
      "/projects/Restaurante-italiano/5.jpg",
      "/projects/Restaurante-italiano/6.jpg",
      "/projects/Restaurante-italiano/7.jpg",
      "/projects/Restaurante-italiano/8.jpg",
      "/projects/Restaurante-italiano/9.jpg",
      "/projects/Restaurante-italiano/10.jpg",
    ],
  },
  {
    id: "megacentro-pinares",
    name: "Megacentro Pinares",
    description:
      "Megacentro Pinares, Pereira – Proyecto de mantenimiento y adecuaciones del centro hospitalario más grande de Pereira. Proyecto que se enfoca en la modernización de instalaciones médicas.",
    images: [
      "/projects/Megacentro-Pinares/1.jpg",
      "/projects/Megacentro-Pinares/2.jpg",
      "/projects/Megacentro-Pinares/3.jpg",
      "/projects/Megacentro-Pinares/4.jpg",
      "/projects/Megacentro-Pinares/5.jpg",
      "/projects/Megacentro-Pinares/6.jpg",
      "/projects/Megacentro-Pinares/7.jpg",
      "/projects/Megacentro-Pinares/8.jpg",
    ],
  },
  {
    id: "lagos-del-campestre",
    name: "Lagos del Campestre",
    description:
      "Remodelación Lagos del Campestre – Se trata de modernizar y actualizar espacios interiores de una vivienda; con un estilo que sigue líneas contemporáneas.",
    images: [
      "/projects/Lagos-del-Campestre/1.jpg",
      "/projects/Lagos-del-Campestre/2.jpg",
      "/projects/Lagos-del-Campestre/3.jpg",
      "/projects/Lagos-del-Campestre/4.jpg",
    ],
  },
];
