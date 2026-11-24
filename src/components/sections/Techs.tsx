import { SECTION_HEIGHTS } from "../../config/scrollConfig"

export function Techs() {
    return(
        <section className="section-base section-split"
         style={{height: `${SECTION_HEIGHTS.typing}vh`}}>

            <div className="w-full md:max-w-sm">
                <h2>Tecnologias</h2>
            </div>
            
            <div className="w-full max-w-lg">
                <p>React</p>
                <p>Next</p>
            </div>
        </section>
    )
}