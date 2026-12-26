import type {
  BrandShowcaseItem,
  Course,
  CourseCategory,
  FaqItem,
} from '../types/domain';

export const COURSE_CATEGORIES: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'robotica', label: 'Robótica y Lab' },
  { id: 'codigo', label: 'Código y Juegos' },
  { id: 'productividad', label: 'Ofimática e IA' },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'arduino-robotica',
    slug: 'electronica-y-robotica-arduino',
    title: 'Electrónica y Robótica con Arduino',
    shortTitle: 'Robótica Arduino',
    category: 'robotica',
    categoryLabel: 'Robótica y Lab',
    level: 'Inicial',
    ageRange: '12 a 25 años',
    durationWeeks: 8,
    durationHours: 32,
    monthlyPriceUsd: 22,
    summary: 'Arma circuitos reales, programa sensores y construye tu propio carrito robótico desde cero.',
    description:
      'Aprenderás los fundamentos de electrónica práctica y programación en Arduino usando kits reales en clase. Cada sesión combina teoría breve con montaje físico de sensores, LEDs, motores y automatización básica.',
    projectOutcome: 'Carrito robótico evasor de obstáculos programado por ti.',
    tools: ['Arduino Uno', 'Protoboard', 'Sensor ultrasónico', 'Motores DC'],
    syllabus: [
      'Seguridad eléctrica, protoboard y primeros circuitos con LED',
      'Programación básica en Arduino: variables, pines digitales y PWM',
      'Lectura de sensores ultrasónicos y control de distancia',
      'Control de motores y puente H para movimiento',
      'Integración final y demostración del carrito robótico',
    ],
    image: '/assets/course-arduino-car.webp',
    imageAlt: 'Carrito robótico Arduino evadiendo obstáculos mientras estudiantes lo prueban',
    featured: true,
    cohorts: [
      {
        id: 'ard-sab-am',
        label: 'Sábados mañana',
        schedule: 'Sáb · 8:30 a 11:30 a. m.',
        modality: 'presencial',
        startDate: '16 ene 2027',
        seatsTotal: 14,
        seatsRemaining: 5,
      },
      {
        id: 'ard-mie-pm',
        label: 'Miércoles tarde (Híbrido)',
        schedule: 'Mié · 3:00 a 5:00 p. m. + guía virtual',
        modality: 'hibrida',
        startDate: '20 ene 2027',
        seatsTotal: 14,
        seatsRemaining: 8,
      },
    ],
  },
  {
    id: 'desarrollo-web',
    slug: 'desarrollo-web-desde-cero',
    title: 'Desarrollo Web desde Cero',
    shortTitle: 'Desarrollo Web',
    category: 'codigo',
    categoryLabel: 'Código y Juegos',
    level: 'Básico',
    ageRange: '13 a 30 años',
    durationWeeks: 8,
    durationHours: 32,
    monthlyPriceUsd: 20,
    summary: 'Diseña y publica sitios web modernos adaptados a celular con HTML, CSS y JavaScript.',
    description:
      'Domina las bases del desarrollo front-end construyendo páginas reales que funcionan en teléfono y computadora. Ideal para estudiantes, futuros programadores y emprendedores que quieren su propia presencia digital.',
    projectOutcome: 'Portafolio o página web de emprendimiento publicada en internet.',
    tools: ['HTML5', 'CSS3 Responsive', 'JavaScript', 'Git y Vercel'],
    syllabus: [
      'Estructura semántica con HTML5 y buenas prácticas',
      'Diseño mobile-first, Flexbox y Grid con CSS moderno',
      'Interactividad práctica con JavaScript (eventos y formularios)',
      'Publicación real de tu sitio en la nube',
    ],
    image: '/assets/lab-coding-web.webp',
    imageAlt: 'Jóvenes colaborando en una laptop creando una página web moderna',
    featured: true,
    cohorts: [
      {
        id: 'web-sab-pm',
        label: 'Sábados tarde',
        schedule: 'Sáb · 1:30 a 4:30 p. m.',
        modality: 'hibrida',
        startDate: '16 ene 2027',
        seatsTotal: 15,
        seatsRemaining: 6,
      },
      {
        id: 'web-jue-pm',
        label: 'Jueves tarde',
        schedule: 'Jue · 3:00 a 5:00 p. m.',
        modality: 'presencial',
        startDate: '21 ene 2027',
        seatsTotal: 15,
        seatsRemaining: 9,
      },
    ],
  },
  {
    id: 'ofimatica-practica',
    slug: 'ofimatica-practica',
    title: 'Ofimática Práctica para Estudio y Empleo',
    shortTitle: 'Ofimática Práctica',
    category: 'productividad',
    categoryLabel: 'Ofimática e IA',
    level: 'Básico',
    ageRange: '12 años en adelante',
    durationWeeks: 6,
    durationHours: 24,
    monthlyPriceUsd: 25,
    summary: 'Domina documentos profesionales, hojas de cálculo con fórmulas y presentaciones de impacto.',
    description:
      'Pensado para destacar en el colegio, la universidad o el mercado laboral. Aprenderás atajos, formatos profesionales, presupuestos automatizados y trabajo colaborativo en la nube.',
    projectOutcome: 'Kit profesional: CV estructurado, control de presupuesto y presentación.',
    tools: ['Documentos', 'Hojas de cálculo', 'Presentaciones', 'Nube colaborativa'],
    syllabus: [
      'Documentos académicos, currículum y normas de presentación',
      'Fórmulas, funciones clave, filtros y gráficos en hojas de cálculo',
      'Presentaciones visuales claras y almacenamiento seguro en la nube',
      'Proyecto integrador aplicado a un caso escolar o de negocio',
    ],
    image: '/assets/course-ofimatica.webp',
    imageAlt: 'Estudiante trabajando con gráficos y hojas de cálculo en laptop durante el curso de ofimática',
    cohorts: [
      {
        id: 'ofi-mar-pm',
        label: 'Martes y jueves',
        schedule: 'Mar y Jue · 2:00 a 4:00 p. m.',
        modality: 'presencial',
        startDate: '19 ene 2027',
        seatsTotal: 16,
        seatsRemaining: 7,
      },
      {
        id: 'ofi-sab-am',
        label: 'Sábados intensivo',
        schedule: 'Sáb · 9:00 a. m. a 12:00 m.',
        modality: 'hibrida',
        startDate: '23 ene 2027',
        seatsTotal: 16,
        seatsRemaining: 10,
      },
    ],
  },
  {
    id: 'videojuegos-2d',
    slug: 'creacion-de-videojuegos-2d',
    title: 'Creación de Videojuegos 2D',
    shortTitle: 'Videojuegos 2D',
    category: 'codigo',
    categoryLabel: 'Código y Juegos',
    level: 'Inicial',
    ageRange: '11 a 22 años',
    durationWeeks: 8,
    durationHours: 32,
    monthlyPriceUsd: 20,
    summary: 'Convierte tu creatividad en lógica de programación creando un videojuego jugable desde cero.',
    description:
      'Una ruta dinámica para desarrollar pensamiento lógico, resolución de problemas y creatividad digital. Aprenderás físicas básicas, sprites, puntaje, niveles y exportación para compartir con amigos.',
    projectOutcome: 'Videojuego 2D original con niveles, sonido y sistema de puntaje.',
    tools: ['Lógica por bloques y código', 'Sprites 2D', 'Colisiones', 'Diseño de niveles'],
    syllabus: [
      'Fundamentos del diseño de juegos y mecánica de personaje',
      'Movimiento, gravedad, colisiones y animaciones',
      'Sistema de vidas, enemigos, puntuación y pantalla de inicio',
      'Pruebas con compañeros y presentación de tu demo jugable',
    ],
    image: '/assets/course-videojuegos.webp',
    imageAlt: 'Joven probando un videojuego 2D de plataformas con control en su laptop',
    cohorts: [
      {
        id: 'vg-vie-pm',
        label: 'Viernes tarde',
        schedule: 'Vie · 2:30 a 5:00 p. m.',
        modality: 'presencial',
        startDate: '22 ene 2027',
        seatsTotal: 12,
        seatsRemaining: 4,
      },
    ],
  },
  {
    id: 'impresion-3d-ar',
    slug: 'impresion-3d-y-realidad-aumentada',
    title: 'Taller de Impresión 3D y Realidad Aumentada',
    shortTitle: 'Impresión 3D y AR',
    category: 'robotica',
    categoryLabel: 'Robótica y Lab',
    level: 'Intermedio',
    ageRange: '13 a 30 años',
    durationWeeks: 4,
    durationHours: 16,
    monthlyPriceUsd: 24,
    summary: 'Diseña piezas funcionales en 3D, imprímelas en vivo y explora experiencias con gafas de AR.',
    description:
      'Laboratorio práctico donde pasarás de un boceto digital a una pieza física impresa en 3D, además de experimentar con aplicaciones educativas de realidad aumentada.',
    projectOutcome: 'Prototipo físico impreso en 3D y escena interactiva en AR.',
    tools: ['Modelado 3D', 'Slicer / Laminado', 'Impresora 3D', 'Gafas de Realidad Aumentada'],
    syllabus: [
      'Principios de diseño 3D y tolerancias para piezas funcionales',
      'Preparación de archivos (laminado), soportes y calibración',
      'Producción en impresora 3D y control de calidad',
      'Introducción práctica a experiencias de realidad aumentada',
    ],
    image: '/assets/lab-3d-arduino.webp',
    imageAlt: 'Estudiante sosteniendo un chasis impreso en 3D junto a Arduino e impresora 3D',
    featured: true,
    cohorts: [
      {
        id: 'lab3d-sab-pm',
        label: 'Sábados laboratorio',
        schedule: 'Sáb · 2:00 a 5:00 p. m.',
        modality: 'presencial',
        startDate: '30 ene 2027',
        seatsTotal: 10,
        seatsRemaining: 3,
      },
    ],
  },
  {
    id: 'ia-productiva',
    slug: 'inteligencia-artificial-productiva',
    title: 'Inteligencia Artificial Productiva',
    shortTitle: 'IA Productiva',
    category: 'productividad',
    categoryLabel: 'Ofimática e IA',
    level: 'Básico',
    ageRange: '14 años en adelante',
    durationWeeks: 4,
    durationHours: 16,
    monthlyPriceUsd: 20,
    summary: 'Usa herramientas de IA de forma ética y efectiva para estudiar mejor, crear contenido y emprender.',
    description:
      'Aprende a formular instrucciones claras (prompts), resumir información, diseñar recursos educativos y automatizar tareas cotidianas manteniendo pensamiento crítico y criterio humano.',
    projectOutcome: 'Flujo de trabajo personal o escolar apoyado con herramientas de IA.',
    tools: ['Asistentes de IA', 'Prompts efectivos', 'Diseño asistido', 'Ética digital'],
    syllabus: [
      'Cómo funciona la IA generativa y uso responsable en el aula',
      'Ingeniería básica de prompts para estudio y redacción clara',
      'Creación de material visual y apoyo para pequeños negocios',
      'Verificación de información, privacidad y ciudadanía digital',
    ],
    image: '/assets/course-ia.webp',
    imageAlt: 'Estudiantes colaborando con laptop y tablet diseñando flujos de trabajo con IA',
    cohorts: [
      {
        id: 'ia-lun-pm',
        label: 'Lunes y miércoles',
        schedule: 'Lun y Mié · 4:00 a 6:00 p. m.',
        modality: 'hibrida',
        startDate: '25 ene 2027',
        seatsTotal: 16,
        seatsRemaining: 11,
      },
    ],
  },
];

export const METHODOLOGY_PILLARS = [
  {
    id: 'equipos-reales',
    number: '01',
    title: 'Equipos reales desde el día uno',
    description:
      'Cada estudiante practica con laptops, kits Arduino, sensores, impresora 3D y gafas de realidad aumentada. Nada se queda solo en diapositivas.',
  },
  {
    id: 'aprender-haciendo',
    number: '02',
    title: 'Metodología basada en proyectos',
    description:
      'Cerramos cada curso con un resultado tangible: un robot funcional, un sitio web, un videojuego 2D o un prototipo impreso en 3D.',
  },
  {
    id: 'hibrido-ecologico',
    number: '03',
    title: 'Modelo híbrido y cero papel',
    description:
      'Combinamos talleres presenciales seguros con seguimiento virtual, guías digitales y cuidado responsable de los dispositivos electrónicos.',
  },
] as const;

export const EVALUATED_COMPETENCIES = [
  'Comprensión de conceptos tecnológicos',
  'Pensamiento lógico',
  'Resolución de problemas',
  'Creatividad',
  'Atención a instrucciones',
  'Trabajo en equipo',
] as const;

export const BRAND_SHOWCASE_ITEMS: BrandShowcaseItem[] = [
  {
    id: 'certificado',
    tag: 'Reconocimiento',
    title: 'Certificado de finalización',
    caption:
      'Al completar tu curso y proyecto práctico recibes tu certificado indicando el nivel alcanzado (Básico, Intermedio o Avanzado) y horas cursadas.',
    image: '/assets/brand-certificado.webp',
    imageAlt: 'Diseño oficial del certificado de Impulso Digital',
    fit: 'contain',
  },
  {
    id: 'evaluacion',
    tag: 'Seguimiento',
    title: 'Evaluación de competencias',
    caption:
      'Medimos el avance real en 6 criterios clave para brindar retroalimentación clara a estudiantes, padres de familia e instituciones.',
    image: '/assets/brand-evaluacion.webp',
    imageAlt: 'Hoja de evaluación de competencias de talleres Impulso Digital',
    fit: 'contain',
  },
  {
    id: 'carnet',
    tag: 'Equipo',
    title: 'Instructores identificados',
    caption:
      'Acompañamiento cercano y ambiente educativo seguro con instructores capacitados para escuelas y grupos juveniles.',
    image: '/assets/brand-carnet.webp',
    imageAlt: 'Carnet oficial de instructor de Impulso Digital',
    fit: 'contain',
  },
  {
    id: 'agenda',
    tag: 'Material',
    title: 'Identidad y recursos propios',
    caption:
      'Complementamos nuestros recursos digitales con guías organizadas para que cada proyecto avance paso a paso.',
    image: '/assets/brand-agenda.webp',
    imageAlt: 'Agenda institucional de Impulso Digital',
    fit: 'cover',
  },
  {
    id: 'comunidad',
    tag: 'Comunidad',
    title: 'Comunidad de aprendizaje',
    caption:
      'Uniformes e identidad pensada para ferias escolares, talleres demostrativos y retos de robótica en Cuscatlán Sur.',
    image: '/assets/brand-camiseta.webp',
    imageAlt: 'Camiseta oficial de la comunidad Impulso Digital',
    fit: 'contain',
  },
];

export const SCHOOL_TOPICS = [
  'Ofimática y productividad digital',
  'Robótica educativa con Arduino',
  'Programación y desarrollo web',
  'Creación de videojuegos 2D',
  'Impresión 3D y realidad aumentada',
  'Uso productivo de inteligencia artificial',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-experiencia',
    question: '¿Necesito experiencia previa o saber programar?',
    answer:
      'No. Todos nuestros cursos iniciales parten desde cero con explicaciones claras y práctica guiada paso a paso.',
  },
  {
    id: 'faq-equipo',
    question: '¿Tengo que llevar mi propia laptop o kit de Arduino?',
    answer:
      'Durante las clases presenciales contamos con equipo y kits de práctica compartidos. Si deseas llevar tu propia laptop para practicar tus proyectos en casa, ¡es bienvenida!',
  },
  {
    id: 'faq-edades',
    question: '¿Para qué edades están pensados los cursos?',
    answer:
      'Nuestro enfoque principal abarca estudiantes de 13 a 17 años y jóvenes de hasta 30 años, además de talleres de ofimática e IA abiertos a adultos y padres de familia. Si eres menor de 18 años, pedimos los datos de tu encargado al inscribirte.',
  },
  {
    id: 'faq-certificado',
    question: '¿Entregan certificado al finalizar?',
    answer:
      'Sí. Al concluir satisfactoriamente el curso y entregar el proyecto práctico, emitimos un certificado con el nombre del programa, nivel y duración en horas.',
  },
  {
    id: 'faq-pago',
    question: '¿Cómo se confirma el cupo y cuál es la forma de pago?',
    answer:
      'Primero llenas tu preinscripción en línea y recibes un código de referencia. Luego nos comunicamos por WhatsApp para confirmar horario, descuentos disponibles y el pago de inscripción o mensualidad.',
  },
  {
    id: 'faq-colegios',
    question: '¿Ofrecen talleres para centros educativos públicos o privados?',
    answer:
      'Sí. Podemos visitar tu institución en Tenancingo y municipios cercanos con talleres demostrativos o programas semestrales adaptados a cada grado, incluyendo evaluación de competencias.',
  },
];

export const MUNICIPALITIES_SUGGESTIONS = [
  'Tenancingo',
  'Cojutepeque',
  'El Carmen',
  'San Cristóbal',
  'San Pedro Perulapán',
  'Santa Cruz Michapa',
  'Suchitoto',
  'San Salvador',
] as const;
