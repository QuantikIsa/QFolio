import type { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
    {
        id: 'simulab',
        title: 'SIMULAB: FÍSICA EN EL NAVEGADOR',
        shortDesc:
            'Laboratorio modular de física computacional con solvers en C ejecutándose en tiempo real mediante WebAssembly.',
        longDesc:
            'Plataforma modular que desacopla el núcleo numérico en C11 de la interfaz web en Astro. Incluye la simulación 2D de inestabilidades de Turing (modelo Brusselator) compilada a WebAssembly con controles interactivos, validación de estabilidad lineal en MATLAB/Python y pipeline de CI automático.',
        image: '/demo_simulab.webp',
        colorClass: 'bg-midnight-green',
        textClass: 'text-beige',
        tags: ['C11', 'WebAssembly', 'MATLAB', 'Astro'],
        github: 'https://github.com/QuantikIsa/Simulab',
        liveUrl: 'https://simulab-qisa.vercel.app/',
    },
    {
        id: 'slaysat',
        title: 'SLAYSAT: DOOM EN EL ESPACIO',
        shortDesc:
            'Convertimos una Raspberry Pi en un satélite para jugar a DOOM desde la Tierra. Houston, tenemos un juegazo.',
        longDesc:
            'Proyecto galardonado con el 2º Puesto en el HackUDC 2026 (Reto Alén Space). Consiste en un fork de chocolate-doom ejecutando el motor remoto en una Raspberry Pi (satélite) que emite telemetría ultra-comprimida a una estación de tierra que procesa los inputs, simulando comunicaciones espaciales con latencia y ancho de banda limitado.',
        image: '/slaysat.webp',
        colorClass: 'bg-moss-green',
        textClass: 'text-beige',
        tags: ['Raspberry Pi', 'C', 'Cliente-Servidor'],
        github: 'https://github.com/peprolinbot/chocolate-doom',
    },
];
