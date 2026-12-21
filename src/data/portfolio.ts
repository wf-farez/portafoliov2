// Todo el contenido editable del portafolio está aquí.
// Cambia textos, enlaces, proyectos o experiencia y la página se actualiza sola.

export interface Skill {
    name: string;
    iconUrl: string;
}

export interface Project {
    title: string;
    description: string;
    urlImg: string;
    link: string;
    linkLabel?: string;
    usedSkills: Skill[];
}

export interface Job {
    date: string;
    title: string;
    empresa: string;
    description: string;
}

export const PROFILE = {
    name: "Walter Farez",
    role: "FullStack Web Developer",
    headline: "Transformando ideas en código",
    intro: "Profesional en tecnología apasionado por crear soluciones digitales eficientes y funcionales: desde aplicaciones web hasta análisis de datos y sistemas ERP.",
    location: "Cuenca, Ecuador",
    email: "fabian.fp95@gmail.com",
    photo: "/perfil.jpg",
    linkedin: "https://ec.linkedin.com/in/walter-fabian-farez-plaza-66358931a",
    github: "https://github.com/wf-farez",
    about: [
        "Tengo experiencia en el soporte e implementación de sistemas ERP, incluyendo la adaptación de funcionalidades y la generación de reportes personalizados.",
        "También desarrollo aplicaciones web dinámicas y escalables con JavaScript, TypeScript, HTML5, CSS3 y TailwindCSS, con manejo de bases de datos como PostgreSQL y MySQL, y control de versiones con Git y Bitbucket.",
        "Esta combinación me permite aportar soluciones técnicas completas y orientadas a la mejora de procesos.",
    ],
};

const icon = (name: string, file: string): Skill => ({ name, iconUrl: `/icons/${file}` });

export const SKILLS: Skill[] = [
    icon("JavaScript", "javascript.png"),
    icon("TypeScript", "typescript.png"),
    icon("Angular", "angular.png"),
    icon("TailwindCSS", "tailwindcss.png"),
    icon("HTML5", "html.svg"),
    icon("CSS3", "css.svg"),
    icon("Python", "python.png"),
    icon("Spring", "spring.png"),
    icon("PostgreSQL", "postgresql.png"),
    icon("Firebase", "firebase.png"),
    icon("Git", "git.png"),
    icon("Pentaho", "pentaho.jpg"),
];

export const JOBS: Job[] = [
    {
        date: "Nov 2026 — Actualidad",
        title: "Técnico de investigacion",
        empresa: "Grupo de Investigación CITMOV",
        description:
"Responsable de la gestión de información y del soporte técnico del portal web del Grupo de Investigación CITMOV, asegurando la correcta organización, actualización y visibilidad de proyectos, publicaciones científicas y el directorio de miembros."    },{
        date: "Jul 2025 — Sep 2025",
        title: "Consultor Técnico",
        empresa: "Territorios Inteligentes",
        description:
            "Soporte a entidades públicas mediante la gestión y resolución de tickets, implementación de nuevas funcionalidades y reportes en Tryton ERP adaptados a cada institución, asegurando el correcto funcionamiento de la plataforma.",
    },
    {
        date: "2023",
        title: "Data Analyst & Software Developer",
        empresa: "Futura-Ec",
        description:
            "Migración de una base de datos heredada: corrección de errores y duplicados, scripts de migración en Python con Psycopg hacia una nueva estructura en PostgreSQL, validación y documentación del proceso.",
    },
    {
        date: "2023 — 2024",
        title: "Software Developer",
        empresa: "Universidad de Cuenca",
        description:
            "Participación en proyectos universitarios de desarrollo de software y análisis de datos, aplicando conceptos teóricos en soluciones prácticas.",
    },
];

export const PROJECTS: Project[] = [
    {
        title: "Frontend: Software para transporte de pasajeros",
        urlImg: "/project1.png",
        description:
            "Sistema administrador para el ingreso de información del servicio de transporte intercantonal e interprovincial en Ecuador.",
        link: "https://github.com/wf-farez/frontend_transporte",
        usedSkills: [icon("Angular", "angular.png"), icon("TypeScript", "typescript.png")],
    },
    {
        title: "Backend: Software para transporte de pasajeros",
        urlImg: "/project1.png",
        description:
            "API del sistema administrador de transporte intercantonal e interprovincial. Desarrollada en Spring con PostgreSQL y Firebase.",
        link: "https://github.com/wf-farez/backend_transporte",
        usedSkills: [
            icon("Spring", "spring.png"),
            icon("Firebase", "firebase.png"),
            icon("PostgreSQL", "postgresql.png"),
        ],
    },
    {
        title: "Detección de phishing en páginas web",
        urlImg: "/project3.jpg",
        description:
            "Modelo de aprendizaje automático en Python que clasifica páginas web como legítimas o fraudulentas a partir de características de la URL y enlaces sospechosos.",
        link: "https://github.com/wf-farez/Deteccion_pishing.git",
        usedSkills: [icon("Python", "python.png")],
    },
    {
        title: "Plataforma de Business Intelligence y Minería de Datos",
        urlImg: "/pentaho.jpg",
        description:
            "Plataforma de BI con Pentaho para el proceso ETL y modelos de minería de datos en RapidMiner para identificar patrones y tendencias.",
        link: "https://drive.google.com/drive/folders/1oY6FAfOS3Y_ngS8C-UMEmrHSFGiocBcL?usp=sharing",
        linkLabel: "Ver documentación",
        usedSkills: [icon("Pentaho", "pentaho.jpg"), icon("RapidMiner", "rapidminer.png")],
    },
    {
        title: "Aplicación web de cursos en línea",
        urlImg: "/curso.png",
        description:
            "Plataforma interactiva para crear, gestionar y ofrecer cursos educativos de manera fácil y accesible.",
        link: "https://github.com/wf-farez/cursos.git",
        usedSkills: [icon("HTML5", "html.svg"), icon("JavaScript", "javascript.png")],
    },
];
