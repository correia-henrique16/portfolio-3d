import { scrollState } from "./ScrollBridge"

export const scrollToSection = (id: string) => {
    const target = document.getElementById(id)
    if (!scrollState || !target) return

    const { el, pages } = scrollState

    // posição pretendida dentro do HTML (secção centrada no ecrã)
    const wanted = target.offsetTop + target.offsetHeight / 2 - el.clientHeight / 2

    // converte para scroll real, desfazendo o fator (pages - 1) / pages
    const top = (wanted * pages) / (pages - 1)

    el.scrollTo({ top, behavior: 'smooth' })
}