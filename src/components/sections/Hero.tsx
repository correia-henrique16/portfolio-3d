import { SECTION_HEIGHTS } from "../../config/scrollConfig"

export function Hero() {
    return(
        <section id="hero" className="section-base section-right"
         style={{height: `${SECTION_HEIGHTS.like}vh`}}>
            <div className="w-full max-w-xl card">
                <h1>
                    Olá! <span className="span-highlight">Chamo-me Henrique!</span>
                </h1>

                <p className="subtitle text-3xl my-2">
                    Web Developer
                </p>

                <p className="subtitle text-lg">
                    Frontend / FullStack
                </p>
            </div>
        </section>
    )
}