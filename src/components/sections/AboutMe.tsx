import { SECTION_HEIGHTS } from "../../config/scrollConfig"

export function AboutMe() {
    return(
        <section className="section-base section-split"
         style={{height: `${SECTION_HEIGHTS.floating}vh`}}>

            <div className="w-full md:max-w-sm">
                <h2>Sobre mim</h2>
            </div>
            
            <div className="w-full max-w-lg">
                eu sou fixe, tu nao
            </div>
        </section>
    )
}