import type { ExperienceItem, ContactLink, TerminalTool } from '../types';

export const EXPERIENCES: ExperienceItem[] = [
    {
        title: 'HackUDC 2026 - 2º Puesto (Reto Alén Space)',
        date: '[2026]',
        description:
            'Desarrollo de una arquitectura cliente-servidor para ejecutar DOOM en un satélite simulado (Raspberry Pi), resolviendo desafíos de latencia, pérdida de paquetes y ancho de banda limitado en 36h.',
        tags: ['Hackathon', 'Arquitectura de Sistemas', 'Redes', 'Trabajo en equipo'],
    },
    {
        title: 'Concurso de Programación AdaByron',
        date: '[2025 - 2026]',
        description:
            'Clasificación para la fase nacional en ambas ediciones. En la fase regional gallega: 6ª posición global y 1º en Categoría A (2025); ganadores de la sede UDC y 4ª posición global (2026). Resolución intensiva de algoritmia bajo presión.',
        tags: ['Programación Competitiva', 'Python', 'C', 'C++', 'Algoritmia', 'Lógica'],
    },
    {
        title: 'Moderadora - Congreso Nacional Investiga I+D+i',
        date: '[2023 - 2025]',
        description:
            'Moderación y dinamización del congreso organizado por la Fundación San Patricio, fomentando el debate científico, la investigación y el desarrollo de habilidades comunicativas.',
        tags: ['Oratoria', 'Investigación', 'Divulgación Científica'],
    },
];

export const CONTACT_LINKS: ContactLink[] = [
    {
        id: 'linkedin',
        platform: 'LinkedIn',
        textLines: [
            'Registro: quantum_physicist_dev // Estado: ID_Verificado',
            '[Estado_Profesional: Observado]',
        ],
        buttonText: 'ESTABLECER COHERENCIA',
        buttonColorClass: 'bg-dark-green',
        url: 'https://www.linkedin.com/in/isavillar',
    },
    {
        id: 'github',
        platform: 'GitHub',
        textLines: [
            'Nodo: quantum_physicist_dev // Encriptación: Activa',
            '[Entrelazamiento: Activo]',
        ],
        buttonText: 'ENTRELAZAR REPOSITORIO',
        buttonColorClass: 'bg-rosy-brown',
        url: 'https://github.com/QuantikIsa',
    },
    {
        id: 'email',
        platform: 'Email',
        textLines: [
            'Comms: isavillar2006@gmail.com // Estado: Disponible',
            '[Interferencia_Canal: Medida]',
        ],
        buttonText: 'COPIAR CANAL',
        buttonColorClass: 'bg-midnight-green',
        copyValue: 'isavillar2006@gmail.com',
    },
];

export const TERMINAL_TOOLS: TerminalTool[] = [
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'Python', category: '(Científico)', colorClass: 'text-rosy-brown' },
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'C / C++', category: '(Núcleo)', colorClass: 'text-rosy-brown' },
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'MATLAB', category: '(Cálculo)', colorClass: 'text-rosy-brown' },
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'WebAssembly', category: '(Simulación)', colorClass: 'text-rosy-brown' },
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'R', category: '(Análisis_Datos)', colorClass: 'text-rosy-brown' },
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'Astro', category: '(Frontend)', colorClass: 'text-moss-green' },
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'JS / TS', category: '(Lógica_Web)', colorClass: 'text-moss-green' },
    { permissions: '-rwxr-xr-x  1 isa  isa', name: 'Linux / Git', category: '(Entorno_CI)', colorClass: 'text-moss-green' },
];
