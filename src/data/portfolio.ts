import type { ImageMetadata } from 'astro';

import Alfred from '../assets/images/alfred.png';
import AlfredApp from '../assets/images/alfredApp.webp';
import Jumbo from '../assets/images/jumbo.png';

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  english?: { description: string; summary: string; bullets: string[] };
  tech: string;
  image: string | ImageMetadata;
  details: {
    summary: string;
    technologies: string[];
    bullets: string[];
    gallery?: string[];
    liveUrl?: string;
    liveLabel?: string;
    videoUrl?: string;
  };
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'retgas',
    title: 'RETGAS',
    description: 'Inspecciones de gas sin señal, con planos de la red y cálculos de ventilación en campo.',
    english: {
      description: 'Offline gas inspections with on-site piping diagrams and ventilation calculations.',
      summary: 'As a co-founder of Beaver Soluciones Digitales, I work on the RETGAS web app with React and Next.js and on services with Node.js. Coordinators use the web app to schedule visits and review evidence from inspectors.',
      bullets: [
        'During a rural visit without coverage, inspectors save photos, measurements and signatures on the device.',
        'They draw an isometric piping diagram on screen, place valves and meters, and label each pipe segment with its dimensions.',
        'The app checks ventilation calculations. Once back online, inspectors can generate the PDF report.'
      ]
    },
    tech: 'React · Next.js · Material UI · Node.js',
    image: '/portfolio/retgas.svg',
    details: {
      summary: 'Como cofundador de Beaver Soluciones Digitales, trabajo en la aplicación web de RETGAS con React y Next.js y en servicios con Node.js. Desde la web, el coordinador programa las visitas y revisa las evidencias que envían los inspectores.',
      technologies: [
        'React',
        'Next.js',
        'Material UI',
        'Node.js'
      ],
      bullets: [
        'En una visita rural sin cobertura, el inspector guarda fotos, mediciones y firmas en el dispositivo.',
        'En la pantalla dibuja el plano isométrico de la red, ubica válvulas y medidores y anota las dimensiones de cada tramo.',
        'La aplicación comprueba los cálculos de ventilación. Cuando vuelve la conexión, el inspector puede generar el informe en PDF.'
      ],
      liveUrl: 'https://retgas.com/',
      liveLabel: 'Ver RETGAS'
    }
  },
  {
    id: 'kamplix',
    title: 'Kamplix',
    description: 'Un constructor web convierte formatos de papel en formularios móviles con fotos, tablas y firmas.',
    english: {
      description: 'A web form builder turns paper checklists into mobile forms with photos, tables and signatures.',
      summary: 'I worked on the Kamplix web app and coordinated the rollout of company registration and the free trial. I tested the full sign-up flow from the public website to account creation.',
      bullets: [
        'Coordinators design a form on the web. For example, they can add a table with one row per piece of equipment and columns for measurements.',
        'Technicians open the form on their phones, enter readings and attach photos and signatures, even without coverage.',
        'The app syncs the record when connectivity returns. The company can receive the PDF report and structured data through an API without retyping the results.'
      ]
    },
    tech: 'Next.js · Flutter · Go',
    image: '/portfolio/kamplix.svg',
    details: {
      summary: 'Trabajé en la aplicación web de Kamplix y coordiné la salida a producción del registro de empresas y la prueba gratuita. Verifiqué el recorrido completo desde la web pública hasta la creación de la cuenta.',
      technologies: [
        'Next.js',
        'Flutter',
        'Go'
      ],
      bullets: [
        'El coordinador diseña un formato en la web. Por ejemplo, puede crear una tabla con una fila por equipo y columnas para las mediciones de la visita.',
        'El técnico abre el formato en el móvil, registra las mediciones y adjunta fotos y firmas, incluso sin cobertura.',
        'Al recuperar la conexión, la app sincroniza el registro. La empresa puede recibir el informe en PDF y los datos por API sin transcribirlos.'
      ],
      liveUrl: 'https://kamplix.com/',
      liveLabel: 'Ver Kamplix'
    }
  },
  {
    id: 'residuos',
    title: 'Residuos App',
    description: 'Gestión de solicitudes de recolección de residuos.',
    tech: 'Next.js · TypeScript',
    image: '/portfolio/residuos.svg',
    details: {
      summary: 'Aplicación de gestión de residuos con un sitio público y un panel administrativo.',
      technologies: ['Next.js', 'TypeScript'],
      bullets: ['Separación de las reglas de negocio y la interfaz con arquitectura hexagonal.', 'Módulos de autenticación y gestión de solicitudes.'],
      liveUrl: 'https://github.com/hruiz13/residuos-app',
      liveLabel: 'GitHub'
    }
  },
  {
    id: 'alfred-app',
    title: 'Alfred App',
    description: 'Aplicación de Alfred',
    tech: 'Flutter',
    image: AlfredApp,
    details: {
      summary: 'Aplicación móvil de Alfred desarrollada con Flutter.',
      technologies: ['Flutter'],
      bullets: ['Interfaz móvil en Dart con widgets de Flutter.']
    }
  },
  {
    id: 'alfred-web',
    title: 'Alfred',
    description: 'Sitio oficial de Alfred',
    tech: 'React, Redux, html, material-ui',
    image: Alfred,
    details: {
      summary: 'Sitio web corporativo de Alfred.',
      technologies: ['React', 'Redux', 'HTML', 'Material UI'],
      bullets: ['Componentes de Material UI y gestión de estado con Redux.']
    }
  },
  {
    id: 'jumbo-vtex',
    title: 'Jumbo Colombia',
    description: 'Reconstruccion de la página totalmente con tecnología VTEX-IO',
    tech: 'VTEX-IO, React, Redux, html, typescript, GraphQL',
    image: Jumbo,
    details: {
      summary:
        'Proyecto de migración y renovacion total desde VTEX legacy hacia VTEX-IO para Tiendas Jumbo Colombia.',
      technologies: ['VTEX-IO', 'HTML', 'React', 'Redux', 'TypeScript', 'GraphQL'],
      bullets: [
        'Actualizar la página completamente, migrando desde VTEX legacy a VTEX-IO.',
        'Mejorar procesos de promociones y manejo de contenido dinámico.',
        'Componentizar secciones y personalizar checkout según necesidades corporativas.',
        'Trabajo en equipo de 3 desarrolladores, con rol de liderazgo técnico y estructuración de soluciones IO.'
      ],
      gallery: ['/portfolio/legacy/jumbo.png'],
      liveUrl: 'https://www.tiendasjumbo.co/',
      liveLabel: 'Ver sitio',
    }
  },
  {
    id: 'hotel-management',
    title: 'Hotel Management',
    description: 'Aplicación para administrar un hotel',
    tech: 'React, Redux, html, less, ant design, typescript, Node.js, supabase',
    image: '/portfolio/legacy/hot1.PNG',
    details: {
      summary:
        'Web app para administración hotelera con foco en flujo colaborativo, mejores prácticas y trabajo en equipo.',
      technologies: ['HTML', 'LESS', 'Ant Design', 'React', 'Redux', 'TypeScript', 'Supabase', 'NodeJS', 'PostgreSQL'],
      bullets: [
        'Construcción de una web app desde cero para gestión hotelera.',
        'Proyecto desarrollado en un equipo de 10 personas usando SCRUM.',
        'Trabajo por parejas con rotación de compañeros para colaborar con todo el equipo.',
        'Uso de Git y Airtable para organización de tareas y seguimiento del proyecto.'
      ],
      gallery: ['/portfolio/legacy/hot1.PNG', '/portfolio/legacy/hot2.PNG', '/portfolio/legacy/hot3.PNG'],
      videoUrl: 'https://www.youtube.com/embed/gpWuFmZhwfA'
    }
  },
  {
    id: 'country-app',
    title: 'Country app',
    description: 'Aplicación de actividades en países',
    tech: 'React, Redux, Node.js, PostgreSQL',
    image: '/portfolio/legacy/coun1.PNG',
    details: {
      summary:
        'Aplicación para guardar actividades en una lista de países usando una API externa y persistencia propia.',
      technologies: ['HTML', 'SASS', 'React', 'Redux', 'react-router-dom', 'NodeJS', 'PostgreSQL'],
      bullets: [
        'Consulta de países desde una API externa.',
        'Creación y almacenamiento de actividades internas asociadas a países.',
        'Frontend y backend conectados con base de datos PostgreSQL.'
      ],
      gallery: ['/portfolio/legacy/coun1.PNG'],
      liveUrl: 'https://ft-10-pi-countries-hruiz13.vercel.app/',
      liveLabel: 'Ver demo'
    }
  },
  {
    id: 'batalla-naval',
    title: 'Batalla Naval App',
    description: 'Juego en línea para 2',
    tech: 'React, Node.js, socket-io',
    image: '/portfolio/legacy/bn1.PNG',
    details: {
      summary:
        'Juego online para dos jugadores con comunicación en tiempo real usando sockets.',
      technologies: ['HTML', 'SASS', 'React', 'react-router-dom', 'NodeJS', 'Socket.IO'],
      bullets: [
        'Implementación del juego Batalla Naval en línea.',
        'Comunicación en tiempo real para dos jugadores.',
        'Experiencia interactiva soportada por Socket.IO.'
      ],
      gallery: ['/portfolio/legacy/bn1.PNG'],
      liveUrl: 'https://github.com/hruiz13/batalla-naval-v2',
      liveLabel: 'GitHub · v2'
    }
  },
  {
    id: 'calendar-app',
    title: 'Calendar App',
    description: 'Calendario',
    tech: 'React, Redux, router-dom, Node.js, MySQL, material-ui',
    image: '/portfolio/legacy/calendario.PNG',
    details: {
      summary:
        'Aplicación de calendario para manejo de actividades en parcelaciones.',
      technologies: ['HTML', 'CSS', 'React', 'Redux', 'react-router-dom', 'NodeJS', 'MySQL'],
      bullets: [
        'Calendario de actividades con enfoque administrativo.',
        'Interfaz basada en Material UI.',
        'Soporte backend para persistencia de eventos.'
      ],
      gallery: ['/portfolio/legacy/calendario.PNG']
    }
  },
  {
    id: 'e-commerce',
    title: 'E-commerce',
    description: 'Tienda virtual de productos.',
    tech: 'Laravel, MySQL, JavaScript, Mercadopago, Paypal',
    image: '/portfolio/legacy/hruiz1.PNG',
    details: {
      summary:
        'Plataforma e-commerce con flujo de compras, pagos y panel administrativo.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'JQuery', 'Laravel', 'PHP (MVC)', 'MySQL'],
      bullets: [
        'Registro de usuarios para compras.',
        'Pagos integrados con Mercadopago y PayPal.',
        'Carrito de compras con soporte para COP y USD.',
        'Panel administrativo para usuarios, categorías, productos y ventas.'
      ],
      gallery: [
        '/portfolio/legacy/hruiz1.PNG',
        '/portfolio/legacy/hruiz2.PNG',
        '/portfolio/legacy/hruiz3.PNG',
        '/portfolio/legacy/hruiz4.PNG'
      ],
      liveUrl: 'https://hruiz.com',
      liveLabel: 'Ver sitio'
    }
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description: 'Aplicación del tiempo.',
    tech: 'React, Redux, router-dom',
    image: '/portfolio/legacy/wapp1.PNG',
    details: {
      summary:
        'Aplicación para consultar el clima por ciudad con vista de detalle y conversión de temperatura.',
      technologies: ['HTML', 'CSS', 'React', 'Redux', 'react-router-dom'],
      bullets: [
        'Búsqueda por ciudad.',
        'Vista detallada por resultado.',
        'Cambio de unidades entre grados Celsius y Fahrenheit.'
      ],
      gallery: ['/portfolio/legacy/wapp1.PNG', '/portfolio/legacy/wapp2.PNG'],
      liveUrl: 'https://hruiz13.github.io/weather-app/',
      liveLabel: 'Ver demo'
    }
  },
  {
    id: 'country-react-native',
    title: 'Country App',
    description: 'Aplicación de actividades en países',
    tech: 'React Native, Node.js',
    image: '/portfolio/legacy/counat2.PNG',
    details: {
      summary:
        'Adaptación de Country App a React Native para experiencia móvil.',
      technologies: ['HTML', 'React Native', 'NodeJS', 'PostgreSQL'],
      bullets: [
        'Versión móvil de Country App.',
        'Consumo de API externa de countries.',
        'Base de datos para actividades internas.'
      ],
      gallery: ['/portfolio/legacy/counat.PNG', '/portfolio/legacy/counat2.PNG'],
      videoUrl: 'https://www.youtube.com/embed/wBQ7p7hVGH4'
    }
  },
  {
    id: 'aerolinea-virtual',
    title: 'Aerolínea Virtual',
    description: 'Página web de una aerolínea virtual.',
    tech: 'html, css, php, mysql',
    image: '/portfolio/legacy/ata1.PNG',
    details: {
      summary:
        'Plataforma web para administrar una aerolínea virtual regional.',
      technologies: ['HTML', 'CSS', 'PHP', 'MySQL'],
      bullets: [
        'Registro y login con base de datos MySQL.',
        'Gestión de pilotos, rangos, horas de vuelo y contratos.',
        'Administración de vuelos, noticias, aeronaves y procesos del staff.'
      ],
      gallery: ['/portfolio/legacy/ata1.PNG', '/portfolio/legacy/ata2.PNG', '/portfolio/legacy/ata3.PNG'],
      videoUrl: 'https://www.youtube.com/embed/I_KP_PFIsgA'
    }
  },
  {
    id: 'administracion-produccion',
    title: 'Gestión de producción',
    description: 'Página web de administración para empresa.',
    tech: 'PHP, MySQL, JavaScript, Socket.IO, Node.js, express',
    image: '/portfolio/legacy/al1.PNG',
    details: {
      summary:
        'Sistema para administrar proceso de producción, contabilidad y operación empresarial.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'JQuery', 'Bootstrap', 'PHP (MVC)', 'MySQL', 'Node', 'Express', 'Socket.IO'],
      bullets: [
        'Gestión de órdenes de producción, facturas, contabilidad y gráficos.',
        'Roles diferenciados para admin, producción y secretaria.',
        'Autenticación, vistas MVC y actualización de datos vía sockets.',
        'Montaje de servidor Linux con LAMP, Node, MySQL y RAID para la empresa.'
      ],
      gallery: ['/portfolio/legacy/al1.PNG', '/portfolio/legacy/al2.PNG'],
      videoUrl: 'https://www.youtube.com/embed/QToqOxNv2Mw'
    }
  },
  {
    id: 'peso-balance',
    title: 'Peso y balance',
    description: 'Página web para realizar peso y balance de un avion.',
    tech: 'html, css, php, mysql',
    image: '/portfolio/legacy/aaa1.PNG',
    details: {
      summary:
        'Sistema para calcular peso y balance de aeronaves de una escuela de aviación.',
      technologies: ['HTML', 'Photoshop', 'PHP', 'MySQL'],
      bullets: [
        'Selección de aeronave, combustible, pesos y destino.',
        'Consulta de destinos y tablas desde base de datos.',
        'Generación automática del balance y validación de aptitud para vuelo.',
        'Exportación de archivo para impresión y despacho.'
      ],
      gallery: ['/portfolio/legacy/aaa1.PNG', '/portfolio/legacy/aaa2.PNG', '/portfolio/legacy/aaa3.PNG'],
      videoUrl: 'https://www.youtube.com/embed/FLapgdf9iCM'
    }
  }
];
