export type Language = 'es' | 'en';

export interface LocalizedText {
    es: string;
    en: string;
}

export interface LocalizedList {
    es: string[];
    en: string[];
}

export interface Translations {
    meta: {
        title: string;
        metaDescription: string;
    };
    hero: {
        greeting: string;
        name: string;
        headline: string;
        introStart: string;
        introTech: string;
        introEnd: string;
        viewProjects: string;
        skills: string;
        education: string;
        contact: string;
        githubButton: string;
        githubTitle: string;
    };
    proyectos: {
        sectionTitle: string;
        loading: string;
        logoAltPrefix: string;
        interfaceAltPrefix: string;
        viewCaseStudy: string;
        githubTooltip: string;
        githubFrontendTooltip: string;
        githubBackendTooltip: string;
        backendBadge: string;
        visitWebsite: string;
    };
    habilidades: {
        sectionTitle: string;
        categories: {
            titulo: string;
            skills: string[];
        }[];
    };
    formacion: {
        sectionTitle: string;
        workTitle: string;
        educationTitle: string;
        experiences: {
            fecha: string;
            rol: string;
            lugar: string;
            descripcion: string;
        }[];
        education: {
            titulo: string;
            institucion: string;
            fecha: string;
            descripcion: string;
            destacado?: boolean;
        }[];
    };
    proyectoDetalle: {
        notFoundTitle: string;
        backHome: string;
        backToProjects: string;
        visitLiveSite: string;
        viewSource: string;
        viewCodeApp: string;
        viewCodeApi: string;
        heroAltPrefix: string;
        challengeTitle: string;
        architectureTitle: string;
        keyFeaturesTitle: string;
        backendTitle: string;
        screenshotAltPrefix: string;
    };
    footer: {
        heading: string;
        description: string;
        emailTitle: string;
        copyTitle: string;
        callTitle: string;
        github: string;
        linkedin: string;
        downloadCv: string;
        cvHref: string;
        cvDownload: string;
        copyright: string;
    };
    botonSubir: {
        ariaLabel: string;
    };
}

export interface LanguageContextValue {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Translations;
}
