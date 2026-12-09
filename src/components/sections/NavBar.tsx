import { scrollToSection } from "../utils/scrollToSection"

const links = [
    { id: 'hero', label: 'Início' },
    { id: 'about', label: 'Sobre mim' },
    { id: 'techs', label: 'Techs' },
    { id: 'projects', label: 'Projetos' },
    { id: 'contacts', label: 'Contactos' },
]

export function Navbar() {
    

    return (
        <nav className='mobile-nav fixed top-0 left-0 z-20 flex w-full justify-end gap-8 border-b border-highlight/20 bg-background/50 px-8 py-4 backdrop-blur md:px-16'>
            {links.map(({ id, label }) => (
                <button
                key={id}
                onClick={() => scrollToSection(id)}
                className='font-texts md:text-base text-xs text-text2 transition-colors hover:text-highlight cursor-pointer'
                >
                    {label}
                </button>
            ))}
        </nav>
    )
}