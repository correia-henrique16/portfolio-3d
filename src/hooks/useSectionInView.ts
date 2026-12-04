import { useEffect, useState } from 'react'

export function useSectionInView(id: string) {
    const [inView, setInView] = useState(false)

    useEffect(() => {
        let observer: IntersectionObserver | undefined
        let raf = 0

        const attach = () => {
        const el = document.getElementById(id)
        if (!el) {
            raf = requestAnimationFrame(attach)
            return
        }
        observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin: '-70% 0px -30% 0px' }
        )
        observer.observe(el)
        }
        attach()

        return () => {
        cancelAnimationFrame(raf)
        observer?.disconnect()
        }
    }, [id])

    return inView
}