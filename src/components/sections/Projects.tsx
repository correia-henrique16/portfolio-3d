import { projects } from "../../data/projects"
import ProjectCard from "../utils/ProjectCard"

export default function Projects() {
    return(
        <section className="w-full max-w-6xl mx-auto min-h-screen px-6 md:px-12 py-24">
            <h2>Proje<span>tos</span></h2>

            <div className="w-full max-w-lg text-center card">
                {projects.map((project) => (
                    <div key={project.name} className="w-full m-2">
                        <ProjectCard project={project} />
                    </div>
                    
                ))}
                
            </div>
        </section>
    )
}