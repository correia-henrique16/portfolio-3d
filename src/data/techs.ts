import ReactLogo from "@/assets/skills/react.svg";
import NextLogo from "@/assets/skills/nextjs.svg";
import TypeScriptLogo from "@/assets/skills/typeScript.svg";
import JavaScriptLogo from "@/assets/skills/javaScript.svg";
import TailwindLogo from "@/assets/skills/tailwind.svg";
import HtmlLogo from "@/assets/skills/html5.svg";
import CssLogo from "@/assets/skills/css3.svg";
import NodeLogo from "@/assets/skills/nodejs.svg";
import FastifyLogo from "@/assets/skills/fastify.svg";
import PythonLogo from "@/assets/skills/python.svg";
import SupabaseLogo from "@/assets/skills/supabase.svg";
import GitLogo from "@/assets/skills/git.svg";

export const techs = [
    {
        title: "Frontend",
        skills: [
            { name: "React", icon: ReactLogo },
            { name: "Next.js", icon: NextLogo },
            { name: "TypeScript", icon: TypeScriptLogo },
            { name: "JavaScript", icon: JavaScriptLogo },
            { name: "Tailwind CSS", icon: TailwindLogo },
            { name: "HTML5", icon: HtmlLogo },
            { name: "CSS3", icon: CssLogo },
        ],
    },
    {
        title: "Backend",
        skills: [
            { name: "Node.js", icon: NodeLogo },
            { name: "Fastify", icon: FastifyLogo },
            { name: "Python", icon: PythonLogo },
            { name: "Supabase", icon: SupabaseLogo },
        ],
    },
    {
        title: "Ferramentas",
        skills: [
            { name: "Git", icon: GitLogo }
        ],
    },
]