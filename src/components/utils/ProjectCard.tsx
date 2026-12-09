import { useEffect, useRef, useState } from "react"
import { techs } from "../../data/techs"

export interface ProjectInterface {
    id?: number
    name: string
    subtitle?: string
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

export default function ProjectCard({ project }: ProjectCardProps) {
    const { description, githubUrl, icon, liveUrl, name, subtitle, projectTechs, video } = project
    const videoRef = useRef<HTMLVideoElement>(null)
    
    const [active, setActive] = useState(false)
    const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

    useEffect(() => {
        const v = videoRef.current
        if (!v) return
        if (active) v.play().catch(() => {})
        else { v.pause(); v.currentTime = 0 }
    }, [active])

    const primaryLink = liveUrl || githubUrl

    return (
        <div
            onMouseEnter={() => canHover && setActive(true)}
            onMouseLeave={() => canHover && setActive(false)}
            onClick={() => !canHover && setActive(a => !a)}
            className="group flex flex-col justify-between w-full h-full rounded-2xl bg-[#181818] border border-neutral-800 hover:border-emerald-500/40 p-5 transition-all duration-300"
        >
            <div>
                <div className="relative h-52 w-full rounded-xl bg-cardBg border border-neutral-800/80 overflow-hidden flex items-center justify-center">
                    

                    <div className={`flex items-center justify-center transition-all duration-300 ${video ? "group-hover:opacity-0 group-hover:scale-95" : ""}`}>
                        <div className="w-30 h-30 rounded-2xl overflow-hidden border border-neutral-700/80 shadow-lg flex items-center justify-center">
                            <img
                                src={icon}
                                alt={`${name}-logo`}
                                className={`flex items-center justify-center transition-all duration-300 ${video && active ? "opacity-0 scale-95" : ""}`}
                            />
                        </div>
                    </div>

                    {video && (
                        <video
                            ref={videoRef}
                            src={video}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}
                        />
                    )}

                    {primaryLink && (
                        <a
                            onClick={(e) => e.stopPropagation()}
                            href={primaryLink}
                            target="_blank"
                            title={"Ver projeto"}
                            className="absolute bottom-3 right-3 z-10 w-10 h-10 rounded-full bg-[#181818]/90 border border-neutral-700 text-white flex items-center justify-center hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all duration-200"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                            </svg>
                        </a>
                    )}
                </div>

                <div className="mt-5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-white tracking-tight">
                            {name}
                        </h3>

                        {liveUrl && githubUrl && (
                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs text-neutral-400 hover:text-emerald-400 transition-colors"
                            >
                                GitHub ↗
                            </a>
                        )}
                    </div>

                    {subtitle && (
                        <p className="text-sm text-emerald-400/90 font-medium">
                            {subtitle}
                        </p>
                    )}

                    {/* altura fixa de 3 linhas */}
                    <p className="mt-3 text-xs text-neutral-400 leading-relaxed line-clamp-3 min-h-15">
                        {description}
                    </p>
                </div>
            </div>




            <div className="mt-6 pt-4 border-t border-neutral-800/80">
                <span className="project-techs-title">
                    Tecnologias
                </span>
                
                {/* reserva sempre 2 linhas */}
                <div className="grid grid-cols-4 gap-3 min-h-44 content-start">
                    {projectTechs.map((techName) => {
                        const techData = techs
                            .flatMap((category) => category.skills)
                            .find((t) => t.name.toLowerCase() === techName.toLowerCase())

                        return (
                            <div key={techName} className="flex flex-col items-center text-center gap-1.5">
                                <div className="w-10 h-10 rounded-lg bg-text1/5 border border-neutral-800 flex items-center justify-center p-2">
                                    {techData?.icon && (
                                        <img src={techData.icon} alt={techName} className="w-full h-full object-contain" />
                                    )}
                                </div>
                                <span className="project-tech">
                                    {techName}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}