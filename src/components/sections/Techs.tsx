import { SECTION_HEIGHTS } from "../../config/scrollConfig"
import { techs } from "../../data/techs"
import TechSkills from "../utils/TechSkills"

export function Techs() {


    return(
        <section id="techs" className="section-base section-split max-w-full fixed inset-0 pointer-events-auto"
         style={{height: `${SECTION_HEIGHTS.typing}vh`}}>

            <div className="w-full md:max-w-sm text-right">
                <h2>Tecno<span>logias</span></h2>
            </div>
            
            <div className="w-full max-w-lg text-center card">
                {techs.map((tech) => (
                    <div key={tech.title} className="w-full m-2">
                        <TechSkills title={tech.title} skills={tech.skills} />
                    </div>
                    
                ))}
                
            </div>
        </section>
    )
}