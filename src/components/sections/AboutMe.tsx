import { SECTION_HEIGHTS } from "../../config/scrollConfig"

export function AboutMe() {
    return(
        <section id="about" className="section-base section-split max-w-full"
         style={{height: `${SECTION_HEIGHTS.floating}vh`}}>

            <div className="w-full md:max-w-sm text-right">
                <h2>Sobre <span>mim</span></h2>
            </div>
            
            <div className="w-full max-w-lg text-justify card">
                <p className="my-5">
                    Sou recém-licenciado em <span>Informática e Tecnologias Multimédia</span>, com interesse principal em desenvolvimento <span>Front-End</span> e <span>tecnologias web</span>. 
                </p>

                <p className="my-5">
                    Procuro uma oportunidade como Junior Developer onde possa <span>desenvolver</span> competências, <span>aprender</span> com uma equipa experiente 
                    e <span>contribuir</span> para projetos reais.
                </p>
                    
            </div>

        </section>
    )
}