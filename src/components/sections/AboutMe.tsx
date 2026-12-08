import { Children, cloneElement, isValidElement, type ReactNode } from "react"
import { SECTION_HEIGHTS } from "../../config/scrollConfig"

function splitIntoLetters(content: ReactNode, keyPrefix = "about"): ReactNode {
    return Children.map(content, (child, index) => {
        const key = `${keyPrefix}-${index}`

        if (typeof child === "string") {
            return Array.from(child).map((letter, letterIndex) => (
                <span className="about-letter" key={`${key}-${letterIndex}`}>
                    {letter}
                </span>
            ))
        }

        if (typeof child === "number") {
            return (
                <span className="about-letter" key={key}>
                    {child}
                </span>
            )
        }

        if (isValidElement<{ children?: ReactNode }>(child)) {
            return cloneElement(child, {
                children: splitIntoLetters(child.props.children, key),
            })
        }

        return child
    })
}

export function AboutMe() {
    return(
        <section id="about" className="section-base section-split max-w-full fixed inset-0 pointer-events-auto"
         style={{height: `${SECTION_HEIGHTS.floating}vh`}}>

            <div className="w-full md:max-w-sm text-right">
                <h2>{splitIntoLetters(<>Sobre <span>mim</span></>)}</h2>
            </div>
            
            <div className="w-full max-w-lg text-justify card">
                <p className="my-5">
                    {splitIntoLetters(<>Sou recém-licenciado em Informática e Tecnologias Multimédia e foco-me em <span>frontend</span>. Construo interfaces com React, Next.js e TypeScript.</>)}
                </p>

                <p className="my-5">
                    {splitIntoLetters(<>Estou também a aprender <span>backend</span>. No DevNotes, implementei a <span>autenticação</span> de raiz (registo, login com JWT e rotas protegidas) para perceber como funciona por baixo. Este portfólio, com <span>avatar 3D</span> incluído, nasceu para ter o primeiro contacto com <span>Three.js</span>.</>)}
                </p>

                <p className="my-5">
                    {splitIntoLetters(<>Procuro a minha <span>primeira oportunidade</span> como Frontend Developer. Se achas que me encaixo na tua equipa, <span>fala comigo</span>!</>)}
                </p>
                    
            </div>

        </section>
    )
}