import type { Content } from './types';

export const es: Content = {
  meta: {
    title: 'Alexis Cruz | Full Stack Web Developer',
    description:
      'Portfolio de Alexis Cruz, desarrollador web full stack junior de Salta, Argentina. Tres proyectos personales en línea, con el problema que resuelve cada uno y las decisiones detrás.',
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
    intro:
      'Tres proyectos personales en línea, hechos para empresas ficticias. De cada uno, el problema que más importaba y qué decidí.',
    labels: {
      problem: 'El problema',
      thinking: 'Cómo lo pensé',
      decision: 'Qué decidí',
      result: 'El resultado',
    },
    items: {
      ruta: {
        headline: 'Un asiento nunca se vende dos veces',
        summary: 'Venta de pasajes y operación para empresas de micros de larga distancia.',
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
        headline: 'La cocina no se detiene sin internet',
        summary:
          'Pedidos, salón, caja y cocina en tiempo real para restaurantes con varias sucursales.',
        problem:
          'Se corta internet en pleno servicio. La cocina sigue preparando y la caja sigue cobrando, mientras otros pueden cambiar esos mismos pedidos.',
        thinking:
          'Guardar los cambios para enviarlos después era la parte fácil. Lo difícil era la vuelta: para entonces, otra persona pudo cancelar el pedido o cobrarlo.',
        decision:
          'Cada cambio se envía en orden y con su hora real. Si contradice lo que ya pasó, o tiene más de 30 minutos, decide una persona. Descarté que gane el último cambio: con un cobro, eso es plata mal registrada.',
        result:
          'La cocina recarga sin conexión, termina un pedido y se sincroniza sola. Un cobro que otro ya registró queda para revisar. Hay tests de los dos casos.',
      },
      mesa: {
        headline: 'Ningún ticket vence en silencio',
        summary:
          'Soporte al cliente con portal, chat y email, y una bandeja compartida para el equipo.',
        problem:
          'Se prometió una respuesta en cuatro horas. Si nadie mira ese ticket, el equipo se entera cuando ya venció.',
        thinking:
          'Cuatro horas de atención no son cuatro horas de reloj. Un ticket del viernes a la tarde puede vencer el lunes, y el tiempo no corre mientras se espera al cliente.',
        decision:
          'Guardar el vencimiento al crear el ticket y moverlo solo si hay una pausa o cambia la prioridad. Así, revisar cada minuto es comparar fechas. Descarté recalcular el calendario de cada ticket en cada revisión.',
        result:
          'Avisa al 80 % del plazo y una sola vez, aunque la revisión se repita. Hay tests con feriados, fines de semana y pausas.',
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
    learningItems: 'Docker, GitHub Actions y MongoDB',
  },
  skills: {
    title: 'Skills y tech stack',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Base de datos',
      tools: 'Testing y tools',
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
        title: 'Certificación Avanzada en Full Stack Developer',
        place: 'ITBA',
        when: '2025',
      },
      {
        title: 'Inglés, nivel B2',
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
