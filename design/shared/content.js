/* Same copy for the three proposals, so only the design changes between them. */
const LINKS = {
  email: 'jr.alexis.cruz.2003@gmail.com',
  phone: '3873597373',
  phoneHref: 'tel:+543873597373',
  linkedin: 'https://www.linkedin.com/in/jr-alexis-cruz',
  github: 'https://github.com/alexiscruz1403',
};
const PROJECT_META = {
  ruta: { name: 'Ruta Nacional', demo: 'https://rutanacional.alexis-cruz.website', repo: 'https://github.com/alexiscruz1403/sistema-boleteria', stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Mercado Pago'], w: 1280, h: 800 },
  tano: { name: 'Bodegón Tano', demo: 'https://bodegontano.alexis-cruz.website', repo: 'https://github.com/alexiscruz1403/sistema-gestion-gastronomico', stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Socket.IO'], w: 1280, h: 720 },
  mesa: { name: 'Mesa de ayuda', demo: 'https://mesadeayuda.alexis-cruz.website', repo: 'https://github.com/alexiscruz1403/sistema-soporte', stack: ['Next.js', 'Express', 'PostgreSQL', 'Redis', 'Socket.IO'], w: 1280, h: 800 },
};
const SKILLS = {
  frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  backend: ['Node.js', 'Express', 'NestJS', 'PHP', 'Laravel'],
  database: ['PostgreSQL', 'MySQL'],
  tools: ['Git', 'GitHub', 'VS Code', 'Claude Code', 'Postman'],
};
const CONTENT = {
  es: {
    nav: { projects: 'Proyectos', about: 'Acerca de mí', skills: 'Skills', path: 'Experiencia', contact: 'Contacto' },
    ui: { skip: 'Saltar al contenido', menu: 'Secciones', theme: 'Cambiar tema', lang: 'English', langLabel: 'Ver en inglés', demo: 'Ver demo', code: 'Ver código', photo: 'Foto de Alexis Cruz (pendiente)', shot: 'Captura de', copy: 'Copiar', copied: 'Copiado', builtWith: 'Construido con' },
    hero: { hi: 'Hola, soy Alexis Cruz', role: 'Full Stack Web Developer', text: 'Construyo aplicaciones responsivas y amigables con el usuario.', projects: 'Ver proyectos', contact: 'Contactame' },
    projects: {
      title: 'Proyectos', intro: 'Tres sistemas en línea. De cada uno, el problema que más importaba y qué decidí.',
      labels: { problem: 'El problema', thinking: 'Cómo lo pensé', decision: 'Qué decidí', result: 'El resultado' },
      items: {
        ruta: {
          tag: 'Venta de pasajes y operación para una empresa de micros de larga distancia.',
          headline: 'Un asiento nunca se vende dos veces',
          problem: 'Dos personas quieren el mismo asiento en el mismo instante. Y ese asiento, vendido hasta Rosario, tiene que poder venderse de nuevo desde Rosario.',
          thinking: 'Mirar si está libre y después guardar deja un hueco entre los dos pasos. Con la web y la ventanilla vendiendo a la vez, ese hueco son dos pasajeros para un solo asiento.',
          decision: 'Que lo garantice la base de datos: cada boleto ocupa un rango de paradas y PostgreSQL rechaza dos que se pisan. Descarté controlarlo solo en la API, porque cualquier canal de venta nuevo podría olvidarse de hacerlo.',
          result: 'De 20 reservas simultáneas del mismo asiento, una gana y 19 reciben un aviso. Un test lo comprueba en cada cambio.',
        },
        tano: {
          tag: 'Pedidos, salón, caja y cocina en tiempo real para un restaurante con varias sucursales.',
          headline: 'Cuatro pantallas, un solo pedido',
          problem: 'Un pedido pasa por el cliente, la caja, la cocina y el mostrador. Si cada pantalla entiende su estado a su manera, la comida se enfría o se entrega dos veces.',
          thinking: 'Lo difícil no era avisar rápido, era que todos hablaran del mismo pedido. Un aviso veloz con un dato equivocado solo reparte el error.',
          decision: 'Una única definición de los estados y de cuál puede seguir a cuál, compartida por el servidor y las pantallas. El aviso sale recién cuando el cambio quedó guardado. Descarté depender de consultas cada tantos segundos: siempre habría alguien mirando algo viejo.',
          result: 'Un pedido recorre cuatro pantallas sin recargar ninguna. Si la cocina se queda sin internet, sigue trabajando y se pone al día sola.',
        },
        mesa: {
          tag: 'Soporte al cliente con portal, chat y email, y una bandeja compartida para el equipo.',
          headline: 'Ningún ticket vence en silencio',
          problem: 'Un ticket sin dueño puede vencer sin que nadie lo note. El cliente se entera antes que el equipo.',
          thinking: 'Un plazo de cuatro horas que empieza un viernes a las 17 no vence a las 21. Para avisar a tiempo, primero había que definir el tiempo: horas hábiles, feriados y pausas mientras se espera al cliente.',
          decision: 'Guardar en cada ticket su vencimiento ya calculado, revisarlo cada minuto y asignar cada ticket nuevo de forma automática. Descarté calcular el plazo al abrir la pantalla: solo avisaría a quien ya está mirando.',
          result: 'El equipo recibe el aviso antes del vencimiento y un urgente vencido puede pasar solo a otro agente. Dos tickets que llegan juntos no toman el mismo turno.',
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
      learning: 'Aprendiendo actualmente', learningItems: 'Docker y MongoDB',
    },
    skills: { title: 'Skills y tech stack', groups: { frontend: 'Frontend', backend: 'Backend', database: 'Base de datos', tools: 'Herramientas' } },
    path: {
      title: 'Experiencia y educación', experience: 'Experiencia', education: 'Educación', certs: 'Certificaciones',
      job: { title: 'Colaboración profesional', when: 'Enero a junio de 2026', text: 'Colaboración con un desarrollador senior en proyectos web con Angular en el frontend y Express.js en el backend. Participé en la construcción de interfaces, el desarrollo de endpoints REST, el procesamiento de archivos Excel para cargas masivas y los módulos de administración con acceso por roles y permisos. Trabajamos con reuniones de seguimiento, revisión de tareas y mejora continua del código, dentro de plazos definidos.' },
      edu: [
        { title: 'Técnico Universitario en Desarrollo Web', place: 'Universidad Nacional del Comahue', when: '2023 a 2025' },
        { title: 'Técnico en Electrónica', place: 'E.E.T. N°3113 Francisco Tobar', when: '2016 a 2021' },
      ],
      cert: [
        { title: 'Advanced Full Stack Developer Certification', place: 'ITBA', when: '2025' },
        { title: 'English B2 Level', place: 'Anglia Examinations', when: '2021' },
      ],
    },
    contact: { title: 'Contacto', text: 'Estoy buscando mi próximo equipo, remoto o en Salta Capital. Escribime y conversamos.', email: 'Correo', phone: 'Teléfono', cv: 'Descargar CV' },
  },
  en: {
    nav: { projects: 'Projects', about: 'About me', skills: 'Skills', path: 'Experience', contact: 'Contact' },
    ui: { skip: 'Skip to content', menu: 'Sections', theme: 'Switch theme', lang: 'Español', langLabel: 'View in Spanish', demo: 'View demo', code: 'View code', photo: 'Photo of Alexis Cruz (pending)', shot: 'Screenshot of', copy: 'Copy', copied: 'Copied', builtWith: 'Built with' },
    hero: { hi: "Hi, I'm Alexis Cruz", role: 'Full Stack Web Developer', text: 'I build responsive, user-friendly applications.', projects: 'View projects', contact: 'Contact me' },
    projects: {
      title: 'Projects', intro: 'Three live systems. For each one, the problem that mattered most and what I decided.',
      labels: { problem: 'The problem', thinking: 'How I thought about it', decision: 'What I decided', result: 'The result' },
      items: {
        ruta: {
          tag: 'Ticket sales and operations for a long-distance bus company.',
          headline: 'A seat is never sold twice',
          problem: 'Two people want the same seat at the same instant. And that seat, sold as far as Rosario, must be available again from Rosario onwards.',
          thinking: 'Checking that it is free and then saving leaves a gap between the two steps. With the website and the box office selling at once, that gap means two passengers for one seat.',
          decision: 'Let the database guarantee it: each ticket takes a range of stops and PostgreSQL rejects any two that overlap. I ruled out checking only in the API, because any new sales channel could forget to do it.',
          result: 'Out of 20 simultaneous bookings for the same seat, one wins and 19 are told it is taken. A test checks it on every change.',
        },
        tano: {
          tag: 'Real-time orders, floor, cashier and kitchen for a restaurant with several branches.',
          headline: 'Four screens, one order',
          problem: 'An order goes through the customer, the cashier, the kitchen and the counter. If each screen reads its status its own way, food goes cold or gets handed over twice.',
          thinking: 'The hard part was not notifying fast, it was having everyone talk about the same order. A quick alert with the wrong data only spreads the mistake.',
          decision: 'A single definition of the statuses and which one can follow which, shared by the server and the screens. The alert goes out only once the change is saved. I ruled out relying on checks every few seconds: someone would always be looking at old data.',
          result: 'One order moves through four screens without reloading any of them. If the kitchen loses its connection, it keeps working and catches up on its own.',
        },
        mesa: {
          tag: 'Customer support by portal, chat and email, with a shared inbox for the team.',
          headline: 'No ticket expires in silence',
          problem: 'A ticket with no owner can miss its deadline without anyone noticing. The customer finds out before the team does.',
          thinking: 'A four-hour deadline that starts on Friday at 5 pm does not end at 9 pm. To warn people in time, I first had to define time: business hours, holidays and pauses while waiting for the customer.',
          decision: 'Store each ticket\'s deadline already calculated, check it every minute and assign every new ticket automatically. I ruled out working it out when the screen opens: it would only warn whoever is already looking.',
          result: 'The team is warned before the deadline, and an overdue urgent ticket can move to another agent on its own. Two tickets arriving together never take the same turn.',
        },
      },
    },
    about: {
      title: 'About me',
      paragraphs: [
        'Junior Full Stack Web Developer with a university degree in Web Development. I work on both frontend and backend, with hands-on experience in React, Next.js, Express, NestJS and TypeScript, on databases such as PostgreSQL and MySQL.',
        'I stand out for my capacity for continuous learning and for adapting quickly to agile, collaborative ways of working.',
        'I am looking to join a team as a Junior Full Stack Web Developer, remotely or on site in Salta, Argentina, where I can keep growing and add real value from day one.',
      ],
      learning: 'Currently learning', learningItems: 'Docker and MongoDB',
    },
    skills: { title: 'Skills and tech stack', groups: { frontend: 'Frontend', backend: 'Backend', database: 'Databases', tools: 'Tools' } },
    path: {
      title: 'Experience and education', experience: 'Experience', education: 'Education', certs: 'Certifications',
      job: { title: 'Professional collaboration', when: 'January to June 2026', text: 'Collaborated with a senior developer on web projects using Angular on the frontend and Express.js on the backend. Directly involved in building user interfaces, developing REST endpoints, processing Excel files for bulk data uploads, and building administration modules with role- and permission-based access control. Work was coordinated through regular follow-up meetings, task reviews and continuous code improvement, within defined delivery timelines.' },
      edu: [
        { title: 'University Technician in Web Development', place: 'Universidad Nacional del Comahue', when: '2023 to 2025' },
        { title: 'Electronics Technician', place: 'E.E.T. N°3113 Francisco Tobar', when: '2016 to 2021' },
      ],
      cert: [
        { title: 'Advanced Full Stack Developer Certification', place: 'ITBA', when: '2025' },
        { title: 'English B2 Level', place: 'Anglia Examinations', when: '2021' },
      ],
    },
    contact: { title: 'Contact', text: "I'm looking for my next team, remote or in Salta, Argentina. Write to me and let's talk.", email: 'Email', phone: 'Phone', cv: 'Download CV' },
  },
};
