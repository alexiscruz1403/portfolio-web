import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Alexis Cruz | Full Stack Web Developer',
    description:
      'Portfolio of Alexis Cruz, junior full stack web developer from Salta, Argentina. Three live personal projects, with the problem each one solves and the decisions behind it.',
  },
  nav: {
    projects: 'Projects',
    about: 'About me',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
  },
  ui: {
    skip: 'Skip to content',
    sections: 'Sections',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    theme: 'Switch theme',
    otherLanguage: 'Español',
    demo: 'View demo',
    code: 'View code',
    newTab: '(opens in a new tab)',
    photo: 'Photo of Alexis Cruz',
    screenshot: 'Screenshot of',
  },
  hero: {
    greeting: "Hi, I'm Alexis Cruz",
    role: 'Full Stack Web Developer',
    text: 'I turn real problems into web applications that are easy to use and hard to break.',
    projects: 'View projects',
    contact: 'Contact me',
  },
  projects: {
    title: 'Projects',
    intro:
      'Three live personal projects, built for fictional companies. For each one, the problem that mattered most and what I decided.',
    labels: {
      problem: 'The problem',
      thinking: 'How I thought about it',
      decision: 'What I decided',
      result: 'The result',
    },
    items: {
      ruta: {
        headline: 'A seat is never sold twice',
        summary: 'Ticket sales and operations for long-distance bus companies.',
        problem:
          'Two people want the same seat at the same instant. And that seat, sold as far as Rosario, must be available again from Rosario onwards.',
        thinking:
          'Checking that it is free and then saving leaves a gap between the two steps. With the website and the box office selling at once, that gap means two passengers for one seat.',
        decision:
          'Let the database guarantee it: each ticket takes a range of stops and PostgreSQL rejects any two that overlap. I ruled out checking only in the API, because any new sales channel could forget to do it.',
        result:
          'Out of 20 simultaneous bookings for the same seat, one wins and 19 are told it is taken. A test checks it on every change.',
      },
      tano: {
        headline: 'The kitchen keeps going without internet',
        summary:
          'Real-time orders, floor, cashier and kitchen for restaurants with several branches.',
        problem:
          'The internet goes down in the middle of service. The kitchen keeps cooking and the cashier keeps charging, while others may change those same orders.',
        thinking:
          'Saving the changes to send them later was the easy part. The hard part was coming back: by then, someone else may have cancelled the order or charged it.',
        decision:
          'Each change is sent in order, with the time it really happened. If it contradicts what already happened, or is over 30 minutes old, a person decides. I ruled out letting the last change win: with a payment, that means money recorded wrong.',
        result:
          'The kitchen reloads offline, finishes an order and syncs on its own. A payment someone else already recorded is held for review. Tests cover both cases.',
      },
      mesa: {
        headline: 'No ticket expires in silence',
        summary: 'Customer support by portal, chat and email, with a shared inbox for the team.',
        problem:
          'A reply was promised within four hours. If nobody looks at that ticket, the team finds out once it is already late.',
        thinking:
          'Four hours of support are not four hours on the clock. A ticket from Friday afternoon may be due on Monday, and time stops while waiting for the customer.',
        decision:
          'Store the due date when the ticket is created and move it only after a pause or a change of priority. Checking every minute is then just comparing dates. I ruled out working through the calendar of every ticket on every check.',
        result:
          'It warns at 80% of the time allowed, and only once even if the check runs again. Tests cover holidays, weekends and pauses.',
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
    learning: 'Currently learning',
    learningItems: 'Docker, GitHub Actions and MongoDB',
  },
  skills: {
    title: 'Skills and tech stack',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Databases',
      tools: 'Testing and tools',
    },
  },
  experience: {
    title: 'Experience and education',
    work: 'Experience',
    education: 'Education',
    certifications: 'Certifications',
    workItems: [
      {
        title: 'Professional collaboration',
        when: 'January to June 2026',
        text: 'Collaborated with a senior developer on web projects using Angular on the frontend and Express.js on the backend. Directly involved in building user interfaces, developing REST endpoints, processing Excel files for bulk data uploads, and building administration modules with role- and permission-based access control. Work was coordinated through regular follow-up meetings, task reviews and continuous code improvement, within defined delivery timelines.',
      },
    ],
    educationItems: [
      {
        title: 'University Technician in Web Development',
        place: 'Universidad Nacional del Comahue',
        when: '2023 to 2025',
      },
      {
        title: 'Electronics Technician',
        place: 'E.E.T. N°3113 Francisco Tobar',
        when: '2016 to 2021',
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
    title: 'Contact',
    text: "I'm looking for my next team, remote or in Salta, Argentina. Write to me and let's talk.",
    cv: 'Download CV',
  },
  notFound: {
    title: 'This page does not exist',
    text: 'The link may have changed or may be misspelled.',
    home: 'Go to the home page',
  },
};
