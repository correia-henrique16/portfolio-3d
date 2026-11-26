interface Skill {
    name: string
    icon: string
}

interface TechInterface {
    title: string,
    skills: Skill[]
}

export default function TechSkills({title, skills}: TechInterface) {
    return(
        <div className="w-full m-2">
            <h3 className="h3-techs">
                {title}
            </h3>

            <div className="flex flex-wrap gap-5 justify-center">
                {skills.map((skill) => (
                <div key={skill.name} className="skill-card group">

                    <div className="skill-badge">
                        <img src={skill.icon} alt={skill.name} className="w-7 h-7 object-contain"
                        />
                    </div>

                    <span className="span-skills">
                        {skill.name}
                    </span>

                </div>
                ))}
            </div>
            </div>
    )
}