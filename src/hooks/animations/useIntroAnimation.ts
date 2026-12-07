import { useEffect } from "react"
import gsap from "gsap"

export function useIntroAnimation(ready: boolean) {
  useEffect(() => {
    if (!ready) return

    let ctx: gsap.Context | null = null
    let intervalId: number | null = null

    const runAnimation = () => {
      // Garante que o portal <Scroll html> já montou o Hero no DOM
      if (!document.querySelector(".hero-card")) return false

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          delay: 0.4,
          defaults: { ease: "power3.out" },
        })

        tl.fromTo(
          ".hero-card",
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 0.8, clearProps: "transform" }
        )
          .fromTo(
            ".hero-item",
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15, clearProps: "transform" },
            "-=0.3"
          )
          .fromTo(
            ".sidebar-item",
            { autoAlpha: 0, x: -20 },
            { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.08, clearProps: "transform" },
            "<"
          )
          .fromTo(
            ".hero-hint",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.8 },
            "-=0.2"
          )
      })

      return true
    }

    // Tenta correr logo; se o <Scroll html> ainda não montou, verifica a cada 16ms
    if (!runAnimation()) {
      intervalId = window.setInterval(() => {
        if (runAnimation() && intervalId !== null) {
          clearInterval(intervalId)
        }
      }, 16)
    }

    return () => {
      if (intervalId !== null) clearInterval(intervalId)
      ctx?.revert()
    }
  }, [ready])
}