import { SECTION_HEIGHTS } from "../../config/scrollConfig"

export function Hero() {
    return(
        <section className="section-base section-right"
         style={{height: `${SECTION_HEIGHTS.like}vh`}}>
            <div className="w-full max-w-lg">
                HENRIQUE
            </div>
        </section>
    )
}