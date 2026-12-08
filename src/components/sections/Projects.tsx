import { projects } from "../../data/projects"
import ProjectCard from "../utils/ProjectCard"

export default function Projects() {
    return(
        <section id="projects" className="w-full mx-auto min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 pointer-events-auto">
            <h2 className="text-center mb-12 md:mb-16">
                Proje<span>tos</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full auto-rows-fr">

                {projects.map((project) => (
                    <div key={project.name}>
                        <ProjectCard project={project} />
                    </div>
                ))}
                
            </div>
                
            
        </section>
    )
}