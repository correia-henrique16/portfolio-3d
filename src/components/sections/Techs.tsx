import { SECTION_HEIGHTS } from "../../config/scrollConfig"

export function Techs() {
    return(
        <section className="section-base section-split max-w-full"
         style={{height: `${SECTION_HEIGHTS.typing}vh`}}>

            <div className="w-full md:max-w-sm text-right">
                <h2>Tecno<span>logias</span></h2>
            </div>
            
            <div className="w-full max-w-lg text-center">
                <p>React</p>
                <p>Next</p>
            </div>
        </section>
    )
}