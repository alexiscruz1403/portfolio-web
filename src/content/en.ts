import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Alexis Cruz | Full Stack Web Developer',
    description:
      'Portfolio of Alexis Cruz, junior full stack web developer from Salta, Argentina. Three live systems, with the problem each one solves and the decisions behind it.',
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
    intro: 'Three live systems. For each one, the problem that mattered most and what I decided.',
    labels: {
      problem: 'The problem',
      thinking: 'How I thought about it',
      decision: 'What I decided',
      result: 'The result',
    },
    items: {
      ruta: {
        headline: 'A seat is never sold twice',
        summary: 'Ticket sales and operations for a long-distance bus company.',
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
        headline: 'Four screens, one order',
        summary:
          'Real-time orders, floor, cashier and kitchen for a restaurant with several branches.',
        problem:
          'An order goes through the customer, the cashier, the kitchen and the counter. If each screen reads its status its own way, food goes cold or gets handed over twice.',
        thinking:
          'The hard part was not notifying fast, it was having everyone talk about the same order. A quick alert with the wrong data only spreads the mistake.',
        decision:
          'A single definition of the statuses and which one can follow which, shared by the server and the screens. The alert goes out only once the change is saved. I ruled out relying on checks every few seconds: someone would always be looking at old data.',
        result:
          'One order moves through four screens without reloading any of them. If the kitchen loses its connection, it keeps working and catches up on its own.',
      },
      mesa: {
        headline: 'No ticket expires in silence',
        summary: 'Customer support by portal, chat and email, with a shared inbox for the team.',
        problem:
          'A ticket with no owner can miss its deadline without anyone noticing. The customer finds out before the team does.',
        thinking:
          'A four-hour deadline that starts on Friday at 5 pm does not end at 9 pm. To warn people in time, I first had to define time: business hours, holidays and pauses while waiting for the customer.',
        decision:
          "Store each ticket's deadline already calculated, check it every minute and assign every new ticket automatically. I ruled out working it out when the screen opens: it would only warn whoever is already looking.",
        result:
          'The team is warned before the deadline, and an overdue urgent ticket can move to another agent on its own. Two tickets arriving together never take the same turn.',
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
    learningItems: 'Docker and MongoDB',
  },
  skills: {
    title: 'Skills and tech stack',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Databases',
      tools: 'Tools',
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
