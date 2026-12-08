import { scrollState } from "./ScrollBridge"
import { getPageFactor } from "../../config/constant"

// Tempos exatos onde cada secção fixa está 100% visível
const FIXED_SECTION_TIMES: Record<string, number> = {
  hero: 0,
  about: 1.15,
  techs: 2.3,
}

export function scrollToSection(id: string) {
  if (!scrollState?.el) return

  const el = scrollState.el
  const factor = getPageFactor()

  // Se for uma das secções fixas, salta para o tempo correspondente na timeline
  if (id in FIXED_SECTION_TIMES) {
    const targetTop = FIXED_SECTION_TIMES[id] * el.clientHeight * factor
    el.scrollTo({ top: targetTop, behavior: "smooth" })
    return
  }

  // Se for Projects ou Contacts (dentro do <Scroll html>), usa a posição real no DOM
  const target = document.getElementById(id)
  if (target) {
    const scrollRange = el.scrollHeight - el.clientHeight
    const contentRange = el.clientHeight * (scrollState.pages - 1)
    const targetTop = contentRange > 0
      ? target.offsetTop * scrollRange / contentRange
      : target.offsetTop
    el.scrollTo({ top: targetTop, behavior: "smooth" })
  }
}