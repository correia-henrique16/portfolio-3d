import { scrollState } from "../utils/ScrollBridge"

const links = [
    { id: 'hero', label: 'Início' },
    { id: 'about', label: 'Sobre mim' },
    { id: 'techs', label: 'Techs' },
    { id: 'projects', label: 'Projetos' },
    { id: 'contacts', label: 'Contactos' },
]

export function Navbar() {
    const goTo = (id: string) => {
        const target = document.getElementById(id)
        if (!scrollState || !target) return

        const { el, pages } = scrollState

        // posição pretendida dentro do HTML (secção centrada no ecrã)
        const wanted = target.offsetTop + target.offsetHeight / 2 - el.clientHeight / 2

        // converte para scroll real, desfazendo o fator (pages - 1) / pages
        const top = (wanted * pages) / (pages - 1)

        el.scrollTo({ top, behavior: 'smooth' })
    }

    return (
        <nav className='fixed top-0 left-0 z-10 flex w-full justify-end gap-8 border-b border-highlight/20 bg-background/50 px-8 py-4 backdrop-blur md:px-16'>
            {links.map(({ id, label }) => (
                <button
                key={id}
                onClick={() => goTo(id)}
                className='font-texts md:text-base text-sm text-text2 transition-colors hover:text-highlight cursor-pointer'
                >
                    {label}
                </button>
            ))}
        </nav>
    )
}