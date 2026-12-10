import type { Locale } from "./locale-path";

export interface Project {
  id: number;
  title: string;
  description_en: string;
  description_de: string;
  cardImage: string;
  technologies: string;
  gitHubLink: string;
  demoLink: string;
  imagePath1: string;
  imagePath2: string;
}

export function projectDescription(project: Project, locale: Locale): string {
  return locale === "de" ? project.description_de : project.description_en;
}

export const ProjectsData: Project[] = [
  {
    id: 1,
    title: "QuickShop (React)",
    description_en: "QuickShop is a modern e-commerce frontend built with React and Vite. It integrates with a NestJS-based API to offer product browsing, filtering, favorite management, secure Stripe checkout, and user authentication via JWT or Google OAuth. Zustand manages state, and forms are validated with Zod and React Hook Form.",
    description_de: "QuickShop ist ein modernes E-Commerce-Frontend, entwickelt mit React und Vite. Es integriert sich in eine auf NestJS basierende API und bietet Produktansicht, Filterung, Favoritenverwaltung, sicheren Stripe-Checkout sowie Benutzeranmeldung via JWT oder Google OAuth. Zustand übernimmt das State-Management, Formulare werden mit Zod und React Hook Form validiert.",
    cardImage: "/projects/QuickShop.webp",
    technologies: "React, TypeScript, Zustand, Stripe, Google OAuth, CSS Modules",
    gitHubLink: "https://github.com/cezarszl/Quickshop-frontend-vite",
    demoLink: "https://quickshop-frontend-vite.vercel.app/",
    imagePath1: "/projects/project_details/quickshop1.webp",
    imagePath2: "/projects/project_details/quickshop2.webp"
  },
  {
    id: 2,
    title: "QuickShop API (NestJS)",
    description_en: "QuickShop API is a RESTful backend built with NestJS and Prisma ORM, using PostgreSQL in a Docker container. It supports full e-commerce features like user authentication (JWT & Google OAuth), product and cart management, order processing, and Stripe payment integration. The API is fully documented via Swagger.",
    description_de: "QuickShop API ist ein REST-Backend, entwickelt mit NestJS und Prisma ORM, das PostgreSQL in einem Docker-Container nutzt. Es unterstützt alle E-Commerce-Funktionen wie Benutzerauthentifizierung (JWT & Google OAuth), Produkt- und Warenkorbverwaltung, Bestellverarbeitung und Stripe-Zahlungsintegration. Die API ist vollständig mit Swagger dokumentiert.",
    cardImage: "/projects/QuickShopAPI.webp",
    technologies: "NestJS, PostgreSQL, Prisma ORM, Docker, Stripe, Swagger",
    gitHubLink: "https://github.com/cezarszl/QuickShopAPI",
    demoLink: "https://quickshopapi-844fd64d6465.herokuapp.com/api",
    imagePath1: "/projects/project_details/quickshopapi1.webp",
    imagePath2: "/projects/project_details/quickshopapi2.webp"
  }
  ,
  {
    id: 3,
    title: "MovieScope (React)",
    description_en: "MovieScope is an app built using ReactJS, leveraging previously designed server-side code (including a REST API and database). Users can register an account, log in, and access information on a variety of movies. Additionally, the app allows users to update their personal data and create a list of favorite movies.",
    description_de: "MovieScope ist eine App, die mit ReactJS entwickelt wurde und zuvor entworfenen Server-Code nutzt (einschließlich einer REST API und Datenbank). Nutzer können ein Konto registrieren, sich anmelden und Informationen über eine Vielzahl von Filmen abrufen. Zusätzlich ermöglicht die App den Nutzern, ihre persönlichen Daten zu aktualisieren und eine Liste ihrer Lieblingsfilme zu erstellen.",
    cardImage: "/projects/MovieScope.webp",
    technologies: "React, Redux, Bootstrap",
    gitHubLink: "https://github.com/cezarszl/MovieScope-client",
    demoLink: "https://cezarszl.netlify.app/",
    imagePath1: "/projects/project_details/myflixclient1.webp",
    imagePath2: "/projects/project_details/myflixclient2.webp",

  },
  {
    id: 4,
    title: "MovieScope API",
    description_en: "MovieScope API is a Node.js application that provides backend services for the MovieScope client. It enables operations such as user authentication, movie browsing by genre or director, and managing favorite movies lists.",
    description_de: "MovieScope API ist eine Node.js-Anwendung, die Backend-Dienste für den MovieScope-Client bereitstellt. Sie ermöglicht Operationen wie Benutzerauthentifizierung, Filmsuche nach Genre oder Regisseur und Verwaltung von Lieblingsfilmelisten.",
    cardImage: "/projects/MovieScopeAPI.webp",
    technologies: "Node.js, MongoDB, Express",
    gitHubLink: "https://github.com/cezarszl/MovieScope-API",
    demoLink: "https://cezarszlmyflix-0212aa467a8d.herokuapp.com/",
    imagePath1: "/projects/project_details/moviescopeapi1.webp",
    imagePath2: "/projects/project_details/moviescopeapi2.webp",
  },
  {
    id: 5,
    title: "Meet App",
    description_en: "Meet is a versatile events app that allows users to filter, explore, and visualize events effortlessly. Whether you're looking for local meetups or exploring events in different cities, Meet has you covered.",
    description_de: "Meet ist eine vielseitige Veranstaltungs-App, die es Nutzern ermöglicht, Veranstaltungen mühelos zu filtern, zu erkunden und zu visualisieren. Egal, ob Sie nach lokalen Meetups suchen oder Veranstaltungen in verschiedenen Städten erkunden wollen, Meet bietet Ihnen, was Sie brauchen.",
    cardImage: "/projects/MeetApp.webp",
    technologies: "React, AWS Lambda, OAuth, Google Calendar API",
    gitHubLink: "https://github.com/cezarszl/Meet-App",
    demoLink: "https://cezarszl.github.io/meet/",
    imagePath1: "/projects/project_details/meet1.webp",
    imagePath2: "/projects/project_details/meet2.webp",
  },
  {
    id: 6,
    title: "Chat App",
    description_en: "The Chat App is a mobile application built with React Native and Expo, providing a platform for users to engage in conversations by sending messages, images, and sharing their location. It is designed to be accessible and functional both online and offline.",
    description_de: "Die Chat-App ist eine mobile Anwendung, die mit React Native und Expo entwickelt wurde. Sie bietet eine Plattform für Benutzer, um Gespräche zu führen, indem sie Nachrichten und Bilder senden und ihren Standort teilen. Sie ist so gestaltet, dass sie sowohl online als auch offline zugänglich und funktionsfähig ist.",
    cardImage: "/projects/Chatapp.webp",
    technologies: "React Native, Expo, Google Firebase",
    gitHubLink: "https://github.com/cezarszl/chatapp",
    demoLink: "",
    imagePath1: "/projects/project_details/chatapp1.webp",
    imagePath2: "/projects/project_details/chatapp2.webp",
  },
  {
    id: 7,
    title: "MovieScope Client (Angular)",
    description_en: "MovieScope is an Angular-based application that serves as a movie database, allowing users to explore detailed information about movies, directors, and genres. Users can register to create profiles and save their favorite movies.",
    description_de: "MovieScope ist eine auf Angular basierende Anwendung, die als Filmdatenbank dient und es den Benutzern ermöglicht, detaillierte Informationen über Filme, Regisseure und Genres zu erkunden. Benutzer können sich registrieren, um Profile zu erstellen und ihre Lieblingsfilme zu speichern.",
    cardImage: "/projects/MovieScope_Angular.webp",
    technologies: "Angular, Angular Material, Node.js, TypeScript",
    gitHubLink: "https://github.com/cezarszl/MovieScope-client-Angular",
    demoLink: "https://cezarszl.github.io/MovieScope-client-Angular/",
    imagePath1: "/projects/project_details/myflixangular1.webp",
    imagePath2: "/projects/project_details/myflixangular2.webp",
  },
];
