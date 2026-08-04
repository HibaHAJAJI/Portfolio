/**
 * Projets du portfolio.
 *
 * ⚠️ Les liens GitHub sont des placeholders ("#") — remplacer par les vraies
 * URLs de dépôts avant publication.
 */

export const PROJECTS = [
  {
    id: "healthcare",
    title: "HealthCare+",
    subtitle: "Application Web Full Stack de gestion médicale",
    description:
      "Application web Full Stack de gestion médicale avec backend Java/Spring Boot et frontend React.",
    featured: true,
    crud: ["Patients", "Médecins", "Rendez-vous"],
    features: [
      {
        group: "Backend",
        items: [
          "API REST sécurisée",
          "Authentification JWT",
          "Gestion des rôles",
          "Redis / Caching",
          "Pagination",
          "Génération de rapports PDF",
          "Tests unitaires JUnit",
        ],
      },
      {
        group: "Frontend",
        items: [
          "Interface React sécurisée",
          "Auth Guards",
          "Axios Interceptors",
          "Formulaires validés",
          "React Hook Form",
          "Yup",
          "CRUD complet",
        ],
      },
    ],
    stack: [
      { label: "Java 21", key: "java" },
      { label: "Spring Boot", key: "springboot" },
      { label: "Spring Security", key: "springsecurity" },
      { label: "JWT", key: "jwt" },
      { label: "React.js", key: "react" },
      { label: "React Router", key: "reactrouter" },
      { label: "Axios", key: "axios" },
      { label: "React Hook Form", key: "reacthookform" },
      { label: "Yup", key: "yup" },
      { label: "MySQL", key: "mysql" },
      { label: "Docker", key: "docker" },
      { label: "Redis", key: "redis" },
      { label: "JUnit", key: "junit5" },
      { label: "MapStruct", key: "mapstruct" },
    ],
    links: [
      // TODO: remplacer les "#" par les URLs des dépôts GitHub
      { label: "GitHub Backend", href: "#" },
      { label: "GitHub Frontend", href: "#" },
    ],
  },
  {
    id: "miniboutique",
    title: "Mini Boutique React",
    subtitle: "Front-End E-commerce",
    description:
      "Application e-commerce responsive avec catalogue, recherche, filtrage, panier d'achat et formulaires validés.",
    featured: false,
    features: [
      {
        group: "Fonctionnalités",
        items: [
          "Catalogue",
          "Recherche",
          "Filtrage",
          "Panier d'achat",
          "Formulaires validés",
          "Navigation avec React Router",
          "Gestion des données avec JSON local",
        ],
      },
    ],
    stack: [
      { label: "React.js", key: "react" },
      { label: "React Router DOM", key: "reactrouter" },
      { label: "React Hook Form", key: "reacthookform" },
      { label: "Yup", key: "yup" },
      { label: "JavaScript", key: "javascript" },
      { label: "HTML", key: "html5" },
      { label: "CSS", key: "css3" },
      { label: "JSON", key: "json" },
    ],
    links: [
      // TODO: remplacer le "#" par l'URL du dépôt GitHub
      { label: "GitHub", href: "#" },
    ],
  },
  {
    id: "fleetflow",
    title: "FleetFlow",
    subtitle: "API REST de gestion logistique",
    description:
      "API REST de gestion de flotte développée avec une architecture en couches.",
    featured: false,
    features: [
      {
        group: "Fonctionnalités",
        items: [
          "API REST",
          "Architecture en couches",
          "Migration de base de données avec Flyway",
          "Conteneurisation Docker",
          "Pipeline CI/CD",
          "Tests automatisés",
        ],
      },
    ],
    stack: [
      { label: "Java 21", key: "java" },
      { label: "Spring Boot", key: "springboot" },
      { label: "Spring Data JPA", key: "hibernate" },
      { label: "MySQL", key: "mysql" },
      { label: "Flyway", key: "flyway" },
      { label: "Docker", key: "docker" },
      { label: "GitHub Actions", key: "githubactions" },
      { label: "JUnit 5", key: "junit5" },
      { label: "Mockito", key: "mockito" },
      { label: "MapStruct", key: "mapstruct" },
    ],
    links: [
      // TODO: remplacer le "#" par l'URL du dépôt GitHub
      { label: "GitHub", href: "#" },
    ],
  },
];
