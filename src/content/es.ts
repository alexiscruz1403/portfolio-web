import type { Content } from './types';

export const es: Content = {
  meta: {
    title: 'Alexis Cruz | Full Stack Web Developer',
    description:
      'Portfolio de Alexis Cruz, desarrollador web full stack junior de Salta, Argentina. Tres sistemas en línea, con el problema que resuelve cada uno y las decisiones detrás.',
  },
  nav: {
    projects: 'Proyectos',
    about: 'Acerca de mí',
    skills: 'Skills',
    experience: 'Experiencia',
    contact: 'Contacto',
  },
  ui: {
    skip: 'Saltar al contenido',
    sections: 'Secciones',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    theme: 'Cambiar tema',
    otherLanguage: 'English',
    demo: 'Ver demo',
    code: 'Ver código',
    newTab: '(se abre en otra pestaña)',
    photo: 'Foto de Alexis Cruz',
    screenshot: 'Captura de',
  },
  hero: {
    greeting: 'Hola, soy Alexis Cruz',
    role: 'Full Stack Web Developer',
    text: 'Convierto problemas reales en aplicaciones web fáciles de usar y difíciles de romper.',
    projects: 'Ver proyectos',
    contact: 'Contactame',
  },
  projects: {
    title: 'Proyectos',
    intro: 'Tres sistemas en línea. De cada uno, el problema que más importaba y qué decidí.',
    labels: {
      problem: 'El problema',
      thinking: 'Cómo lo pensé',
      decision: 'Qué decidí',
      result: 'El resultado',
    },
    items: {
      ruta: {
        headline: 'Un asiento nunca se vende dos veces',
        summary: 'Venta de pasajes y operación para una empresa de micros de larga distancia.',
        problem:
          'Dos personas quieren el mismo asiento en el mismo instante. Y ese asiento, vendido hasta Rosario, tiene que poder venderse de nuevo desde Rosario.',
        thinking:
          'Mirar si está libre y después guardar deja un hueco entre los dos pasos. Con la web y la ventanilla vendiendo a la vez, ese hueco son dos pasajeros para un solo asiento.',
        decision:
          'Que lo garantice la base de datos: cada boleto ocupa un rango de paradas y PostgreSQL rechaza dos que se pisan. Descarté controlarlo solo en la API, porque cualquier canal de venta nuevo podría olvidarse de hacerlo.',
        result:
          'De 20 reservas simultáneas del mismo asiento, una gana y 19 reciben un aviso. Un test lo comprueba en cada cambio.',
      },
      tano: {
        headline: 'Cuatro pantallas, un solo pedido',
        summary:
          'Pedidos, salón, caja y cocina en tiempo real para un restaurante con varias sucursales.',
        problem:
          'Un pedido pasa por el cliente, la caja, la cocina y el mostrador. Si cada pantalla entiende su estado a su manera, la comida se enfría o se entrega dos veces.',
        thinking:
          'Lo difícil no era avisar rápido, era que todos hablaran del mismo pedido. Un aviso veloz con un dato equivocado solo reparte el error.',
        decision:
          'Una única definición de los estados y de cuál puede seguir a cuál, compartida por el servidor y las pantallas. El aviso sale recién cuando el cambio quedó guardado. Descarté depender de consultas cada tantos segundos: siempre habría alguien mirando algo viejo.',
        result:
          'Un pedido recorre cuatro pantallas sin recargar ninguna. Si la cocina se queda sin internet, sigue trabajando y se pone al día sola.',
      },
      mesa: {
        headline: 'Ningún ticket vence en silencio',
        summary:
          'Soporte al cliente con portal, chat y email, y una bandeja compartida para el equipo.',
        problem:
          'Un ticket sin dueño puede vencer sin que nadie lo note. El cliente se entera antes que el equipo.',
        thinking:
          'Un plazo de cuatro horas que empieza un viernes a las 17 no vence a las 21. Para avisar a tiempo, primero había que definir el tiempo: horas hábiles, feriados y pausas mientras se espera al cliente.',
        decision:
          'Guardar en cada ticket su vencimiento ya calculado, revisarlo cada minuto y asignar cada ticket nuevo de forma automática. Descarté calcular el plazo al abrir la pantalla: solo avisaría a quien ya está mirando.',
        result:
          'El equipo recibe el aviso antes del vencimiento y un urgente vencido puede pasar solo a otro agente. Dos tickets que llegan juntos no toman el mismo turno.',
      },
    },
  },
  about: {
    title: 'Acerca de mí',
    paragraphs: [
      'Desarrollador Web Full Stack Junior con formación universitaria en Desarrollo Web. Trabajo tanto en frontend como en backend, con experiencia práctica en React, Next.js, Express, NestJS y TypeScript, sobre bases de datos como PostgreSQL y MySQL.',
      'Me destaco por mi capacidad de aprendizaje continuo y por adaptarme rápido a metodologías ágiles de trabajo colaborativo.',
      'Busco sumarme a un equipo como Desarrollador Web Full Stack Junior, en modalidad remota o presencial en Salta Capital, donde pueda seguir creciendo y aportar valor real desde el día uno.',
    ],
    learning: 'Aprendiendo actualmente',
    learningItems: 'Docker y MongoDB',
  },
  skills: {
    title: 'Skills y tech stack',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Base de datos',
      tools: 'Herramientas',
    },
  },
  experience: {
    title: 'Experiencia y educación',
    work: 'Experiencia',
    education: 'Educación',
    certifications: 'Certificaciones',
    workItems: [
      {
        title: 'Colaboración profesional',
        when: 'Enero a junio de 2026',
        text: 'Colaboración con un desarrollador senior en proyectos web con Angular en el frontend y Express.js en el backend. Participé en la construcción de interfaces, el desarrollo de endpoints REST, el procesamiento de archivos Excel para cargas masivas y los módulos de administración con acceso por roles y permisos. Trabajamos con reuniones de seguimiento, revisión de tareas y mejora continua del código, dentro de plazos definidos.',
      },
    ],
    educationItems: [
      {
        title: 'Técnico Universitario en Desarrollo Web',
        place: 'Universidad Nacional del Comahue',
        when: '2023 a 2025',
      },
      {
        title: 'Técnico en Electrónica',
        place: 'E.E.T. N°3113 Francisco Tobar',
        when: '2016 a 2021',
      },
    ],
    certificationItems: [
      {
        title: 'Advanced Full Stack Developer Certification',
        place: 'ITBA',
        when: '2025',
      },
      {
        title: 'English B2 Level',
        place: 'Anglia Examinations',
        when: '2021',
      },
    ],
  },
  contact: {
    title: 'Contacto',
    text: 'Estoy buscando mi próximo equipo, remoto o en Salta Capital. Escribime y conversamos.',
    cv: 'Descargar CV',
  },
  notFound: {
    title: 'Esta página no existe',
    text: 'Puede que el enlace haya cambiado o esté mal escrito.',
    home: 'Ir al inicio',
  },
};
