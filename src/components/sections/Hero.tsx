import { SECTION_HEIGHTS } from "../../config/scrollConfig"
import { scrollToSection } from "../utils/scrollToSection"
import { ScrollHint } from "../utils/ScrollHint"

export function Hero() {


    return(
        <section id="hero" className="section-base section-right fixed inset-0 pointer-events-auto"
         style={{height: `${SECTION_HEIGHTS.like}vh`}}>
            <div className="hero-card w-full max-w-xl card">
                <h1 className="hero-item">
                    Olá! <span>Chamo-me Henrique!</span>
                </h1>

                <p className="hero-item subtitle-principal text-text2">
                    Frontend Developer
                </p>

                <p className="hero-item subtitle text-lg text-text2">
                    Next.js · TypeScript · React
                </p>

                <div className="hero-item mt-10 flex flex-wrap gap-4">
                    <button
                        onClick={() => scrollToSection('projects')}
                        className="cursor-pointer rounded-lg bg-highlight px-5 py-2.5 font-texts text-base font-bold text-background transition hover:brightness-110"
                    >
                        Ver projetos
                    </button>

                    <a
                        href="https://github.com/correia-henrique16/portfolio-3d/releases/download/cv-latest/CV_Henrique_Correia.pdf"
                        download
                        target="_blank"
                        className="rounded-lg border border-highlight px-5 py-2.5 font-texts text-base font-bold text-highlight transition hover:bg-highlight/10"
                    >
                        CV ↓
                    </a>
                </div>
            </div>

            <ScrollHint />
        </section>
    )
}