import DevNotesLogo from "@/assets/projects/dev-notes/logo.png";
import WavifitLogo from "@/assets/projects/wavi-fit/logo.png";
import GymTrackerLogo from "@/assets/projects/gym-tracker/logo.png";


import DevNotesVideo from "@/assets/projects/dev-notes/video.mp4";
import WavifitVideo from "@/assets/projects/wavi-fit/video.mp4";
import GymTrackerVideo from "@/assets/projects/gym-tracker/video.mp4";


export const projects = [
    {
        name: "DevNotes",
        description: "Apontamentos para programadores, com tags e notas privadas, públicas ou partilhadas. Backend próprio em Fastify, com autenticação JWT feita de raiz, sem serviços externos.",
        projectTechs: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Fastify"],
        icon: DevNotesLogo,
        video: DevNotesVideo,
        githubUrl: "https://github.com/correia-henrique16/dev-notes",
        liveUrl: "https://dev-notes-nu-khaki.vercel.app"
    },
    {
        name: "Wavi-Fit",
        description: "Aplicação full-stack de acompanhamento nutricional e controlo de peso. Frontend e backend separados, ligados por uma API REST com validação de dados em Zod.",
        projectTechs: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
        icon: WavifitLogo,
        video: WavifitVideo,
        githubUrl: "https://github.com/correia-henrique16/wavi-fit",
        liveUrl: "https://wavi-fit.vercel.app"
    },
    {
        name: "Gym Tracker",
        description: "Registo e acompanhamento de treinos de musculação, para ver a evolução de forma simples. Cada utilizador só acede aos seus dados, garantido por políticas na base de dados.",
        projectTechs: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
        icon: GymTrackerLogo,
        video: GymTrackerVideo,
        githubUrl: "https://github.com/correia-henrique16/gym-tracker",
        liveUrl: "https://gym-tracker-mu-five.vercel.app/"
    },
]