export const ADRESS = "Av. Nicolás Ayllón km 15.5, Mza. A Lote 23, Ate, Lima";
export const PHONE = "947674163";
export const BUSINESS_NAME = "FABRICACIÓN Y RECUPERACIÓN DE COMPONENTES MECÁNICOS";
export const ABBREVIATION_NAME = "FRECMEC S.A.C";
export const EMAIL = "frecmecsac@gmail.com";
export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/5sULmiafL6TfjGQJ8";
export const LOGO_URL = "";
/** Para usar otro brochure, reemplaza este archivo en /public. */
export const BROCHURE_URL = "/brochure-frecmec.pdf";

export const SCHEDULE = [
  { days: "Lunes a viernes", hours: "8:00 a. m. a 6:00 p. m." },
  { days: "Sábados", hours: "8:00 a. m. a 1:00 p. m." },
];

export const NAV_LINKS = [
  { label: "Servicios", href: "/servicios" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export const CUSTOMERS: { name: string; website_url?: string }[] = [
  { name: "Frumsa S.R.L.", website_url: "https://frumsaperu.com" },
  { name: "Jebes y Anexos S.R.Ltda." },
  { name: "R&CH Mecánica Industrial y Proyectos S.A.C.", website_url: "https://rych.com.pe" },
  { name: "Manufactura Tecni Style E.I.R.L.", website_url: "https://tecni-style.com" },
  { name: "West Ingeniería y Construcción S.A.C.", website_url: "https://www.westingenieros.com/" },
  { name: "Industrial Beta S.A." },
  { name: "Intech S.A.", website_url: "https://www.intech-sa.com" },
];

export type Photo = { src: string; width: number; height: number };

export type Service = {
  id: number;
  title: string;
  slug: string;
  description: string;
  images: Photo[];
  /** Diámetro del tramo (en %) dentro del eje de fotos. */
  diameter: number;
  /** Encuadre de la primera foto en los tramos angostos. */
  focus?: string;
};

const photo = (src: string, width: number, height: number): Photo => ({ src, width, height });

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Rectificado de precisión",
    slug: "rectificado-de-precision",
    description:
      "Rectificado de piezas con tratamiento térmico, garantizando acabados superficiales de alta calidad y tolerancias dimensionales exactas.",
    images: [
      photo("/services/1/image2.jpeg", 649, 384),
      photo("/services/1/rectificado-torno.jpeg", 690, 1241),
    ],
    diameter: 46,
  },
  {
    id: 2,
    title: "Tallado de engranajes",
    slug: "tallado-de-engranajes",
    description:
      "Especialistas en el tallado de todo tipo de engranajes, poleas dentadas, sistemas de sin fin y corona para transmisión de potencia.",
    images: [
      photo("/services/2/engranaje-helicoidal.jpeg", 690, 916),
      photo("/services/2/image4.jpeg", 368, 490),
      photo("/services/2/image5.jpeg", 421, 749),
    ],
    diameter: 66,
    focus: "66% 50%",
  },
  {
    id: 3,
    title: "Servicio de mandrinado",
    slug: "servicio-de-mandrinado",
    description: "Mecanizado y recuperación de agujeros interiores de alta precisión.",
    images: [photo("/services/3/mandrinado.jpeg", 690, 1241)],
    diameter: 84,
  },
  {
    id: 4,
    title: "Mantenimiento y reparación",
    slug: "mantenimiento-y-reparacion",
    description:
      "Mantenimiento y reparación de componentes mecánicos de gran tamaño, garantizando su óptimo funcionamiento y evitando paradas inesperadas en la producción.",
    images: [
      photo("/services/4/image11.jpeg", 1280, 720),
      photo("/services/4/image12.jpeg", 720, 1280),
    ],
    diameter: 66,
    focus: "62% 50%",
  },
  {
    id: 5,
    title: "Recuperación de componentes",
    slug: "recuperacion-de-componentes",
    description:
      "Restauración de componentes mecánicos desgastados o fracturados mediante técnicas avanzadas de injerto y mecanizado de alta precisión.",
    images: [
      photo("/services/5/image10.jpeg", 1600, 900),
      photo("/services/5/image9.jpeg", 326, 581),
      photo("/services/5/image8.jpeg", 248, 392),
    ],
    diameter: 100,
    focus: "48% 50%",
  },
  {
    id: 6,
    title: "Suministros industriales",
    slug: "suministros-industriales",
    description:
      "Provisión de mangueras hidráulicas, abrazaderas especiales, válvulas de bola en acero inoxidable, niples, retenes y rodamientos.",
    images: [
      photo("/services/6/image13.jpeg", 599, 450),
      photo("/services/6/image14.png", 800, 800),
    ],
    diameter: 72,
  },
  {
    id: 7,
    title: "Fabricación metalmecánica",
    slug: "fabricacion-metalmecanica",
    description:
      "Diseño y fabricación de repuestos industriales de acuerdo al plano, cumpliendo con los requerimientos específicos de cada proyecto.",
    images: [
      photo("/services/7/image15.jpeg", 1599, 899),
      photo("/services/7/image18.jpeg", 263, 468),
    ],
    diameter: 88,
    focus: "26% 50%",
  },
  {
    id: 8,
    title: "Procesos de metalizado",
    slug: "procesos-de-metalizado",
    description:
      "Aplicación de recubrimientos metálicos para restaurar dimensiones, dejando la tolerancia adecuada según tabla.",
    images: [
      photo("/services/8/image21.jpeg", 403, 716),
      photo("/services/8/image20.jpeg", 899, 1599),
      photo("/services/8/image19.jpeg", 297, 527),
    ],
    diameter: 58,
  },
  {
    id: 9,
    title: "Soldadura eléctrica",
    slug: "soldadura-electrica",
    description:
      "Servicios de soldadura profesional para uniones altamente resistentes y duraderas en diversos tipos de aleaciones y metales estructurales.",
    images: [photo("/services/9/image22.png", 1047, 571)],
    diameter: 40,
    focus: "52% 50%",
  },
];

/** Actualizar cada año: se muestra en Inicio y Nosotros. */
export const YEARS_OF_EXPERIENCE = 3;

export const ABOUT_DATA = {
  description:
    "Somos una empresa especializada, eficiente y experimentada en reparación, mejoras y fabricación de componentes mecánicos. Nuestro objetivo es cumplir con los más altos estándares de calidad, puntualidad y seguridad.",
  mission:
    "Brindar soluciones integrales en fabricación, recuperación y reparación de componentes mecánicos, aplicando altos estándares de calidad y precisión, para garantizar la seguridad, eficiencia y satisfacción del cliente.",
  vision:
    "Consolidarnos como una empresa líder y referente en el sector metalmecánico, reconocida por su calidad, innovación constante, cumplimiento y compromiso con la excelencia.",
  aim: "Cumplir con los requerimientos de nuestros clientes mediante soluciones eficientes para satisfacer sus necesidades garantizando altos estándares de calidad, puntualidad, seguridad en los servicios que ofrecemos.",
  values: [
    { title: "Calidad y precisión", description: "Cumplimos con estrictas tolerancias en la fabricación de cada pieza." },
    { title: "Puntualidad", description: "Respetamos los tiempos de entrega para no detener tu producción." },
    { title: "Seguridad", description: "Garantizamos operaciones seguras y confiables en todos nuestros servicios." },
    { title: "Innovación", description: "Mejoramos continuamente nuestros procesos metalmecánicos." },
  ],
};

export const MACHINES_DATA: { name: string; spec?: string }[] = [
  { name: "Torno", spec: "1½ m - 2 m" },
  { name: "Cepillo de codo", spec: "350 mm de carrera" },
  { name: "Fresadora", spec: "n.º 2 - 3" },
  { name: "Generadora" },
  { name: "Rectificadora cilíndrica" },
  { name: "Máquina de soldar" },
];

export const MATERIALS_DATA = [
  "Acero inoxidable", "Acero al carbono", "Fundición gris", "Bronce", "Aluminio",
  "Baquelita", "Nylon", "Fibra de vidrio", "Caucho",
];

export const PIECES_DATA = [
  "Engranajes", "Ejes estriados", "Coronas", "Acoples", "Poleas dentadas", "Poleas en V",
  "Polines", "Bujes cónicos", "Bridas", "Piñones de cadena", "Injertos",
];
