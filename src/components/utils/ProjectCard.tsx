import { techs } from "../../data/techs"

interface ProjectInterface {
    name: string
    description: string
    projectTechs: string[]
    icon: string
    video: string
    githubUrl: string
    liveUrl: string
}

interface ProjectCardProps {
    project: ProjectInterface
}

export default function ProjectCard({project}: ProjectCardProps) {

    const { description, githubUrl, icon, liveUrl, name, projectTechs, video } = project

    return(
        <>
            <h3 className="h3-techs">
                {name}
            </h3>

            <div className="skill-badge">
                <img src={icon} alt={`${name}-logo`} className="w-7 h-7 object-contain" />
            </div>

            <div className="flex flex-wrap gap-5 justify-center">

                {projectTechs.map((techName) => {
                    const techData = techs.flatMap(category => category.skills)
                                        .find(t => t.name.toLowerCase() === techName.toLowerCase())
                    return (
                        <div
                            key={techName}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400"
                        >
                            {techData?.icon && (
                                <img src={techData.icon} alt={techName} className="w-4 h-4 object-contain" />
                            )}
                            <span>{techName}</span>
                        </div>
                    )
                })}

            </div>
        </>
    )
}