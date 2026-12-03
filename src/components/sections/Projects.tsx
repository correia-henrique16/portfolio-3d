import { projects } from "../../data/projects"
import ProjectCard from "../utils/ProjectCard"

export default function Projects() {
    return(
        <section id="projects" className="w-full mx-auto min-h-screen px-6 md:px-12 py-24">
            <h2>Proje<span>tos</span></h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">

                {projects.map((project) => (
                    <div key={project.name} className="w-full m-2">
                        <ProjectCard project={project} />
                    </div>
                    
                ))}
            </div>
                
            
        </section>
    )
}