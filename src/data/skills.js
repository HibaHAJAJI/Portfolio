/** Groupes de compétences techniques, catégorisés. */
export const SKILL_GROUPS = [
  {
    id: "langages",
    title: "Langages",
    icon: "code",
    skills: [
      { label: "Java", key: "java" },
      { label: "JavaScript", key: "javascript" },
      { label: "SQL", key: "sql" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Architecture",
    icon: "backend",
    skills: [
      { label: "Spring Boot", key: "springboot" },
      { label: "Spring Security", key: "springsecurity" },
      { label: "Hibernate", key: "hibernate" },
      { label: "API REST", key: "restapi" },
      { label: "Architecture MVC", key: "mvc" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "frontend",
    skills: [
      { label: "React", key: "react" },
      { label: "Tailwind CSS", key: "tailwind" },
      { label: "Figma", key: "figma" },
      { label: "HTML5", key: "html5" },
      { label: "CSS3", key: "css3" },
    ],
  },
  {
    id: "api-tests",
    title: "API & Tests",
    icon: "tests",
    skills: [
      { label: "Postman", key: "postman" },
      { label: "Swagger", key: "swagger" },
      { label: "JUnit 5", key: "junit5" },
      { label: "Mockito", key: "mockito" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Outils",
    icon: "devops",
    skills: [
      { label: "Docker", key: "docker" },
      { label: "Docker Compose", key: "dockercompose" },
      { label: "CI/CD", key: "cicd" },
      { label: "GitHub Actions", key: "githubactions" },
      { label: "Linux", key: "linux" },
      { label: "Git", key: "git" },
      { label: "GitHub", key: "github" },
      { label: "Maven", key: "maven" },
    ],
  },
  {
    id: "database",
    title: "Base de données",
    icon: "database",
    skills: [
      { label: "MySQL", key: "mysql" },
      { label: "Conception relationnelle", key: "relationnel" },
      { label: "Redis", key: "redis" },
      { label: "Caching", key: "caching" },
      { label: "Flyway", key: "flyway" },
    ],
  },
  {
    id: "project",
    title: "Gestion de projet",
    icon: "project",
    skills: [
      { label: "Jira", key: "jira" },
      { label: "Trello", key: "trello" },
      { label: "Méthodologies Agiles", key: "agiles" },
    ],
  },
];
