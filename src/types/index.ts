export interface ExperienceItem {
    title: string;
    date: string;
    description: string;
    tags: string[];
}

export interface ProjectItem {
    id: string;
    title: string;
    shortDesc: string;
    longDesc: string;
    image: string;
    colorClass: string;
    textClass: string;
    tags: string[];
    github: string;
    liveUrl?: string;
}

export interface ContactLink {
    id: 'linkedin' | 'github' | 'email';
    platform: string;
    textLines: string[];
    buttonText?: string;
    buttonColorClass?: string;
    url?: string;
    copyValue?: string;
}

export interface TerminalTool {
    permissions: string;
    name: string;
    category: string;
    colorClass: string;
}
