import { useScroll } from '@react-three/drei'
import { useEffect } from 'react'
import { SECTIONS } from '../../config/constant'
import { usePortalRevealAnimations } from '../../hooks/animations/usePortalRevealAnimations'

// live binding: quem importar vê sempre o valor atual
export let scrollState: ReturnType<typeof useScroll> | null = null

interface ScrollBridgeProps {
    content: HTMLDivElement | null
    factor: number
}

export function ScrollBridge({ content, factor }: ScrollBridgeProps) {
    const scroll = useScroll()
    usePortalRevealAnimations(scroll, content)
    // Drei's runtime scroll ref is not included in its public type.
    const scrollPosition = scroll as ReturnType<typeof useScroll> & {
        scroll: { current: number }
    }

    useEffect(() => {
        scrollState = scroll
        return () => {
        scrollState = null
        }
    }, [scroll])

    useEffect(() => {
        let firstRun = true
        const onScroll = () => {
            if (firstRun) return

            const threshold = scroll.el.scrollHeight - scroll.el.clientHeight
            scrollPosition.scroll.current =
                threshold > 0 ? scroll.el.scrollTop / threshold : 0
        }

        const frame = requestAnimationFrame(() => {
            firstRun = false
        })
        scroll.el.addEventListener('scroll', onScroll, { passive: true })

        const onWheel = (event: WheelEvent) => {
            if (event.ctrlKey) return
            scroll.el.scrollTop += event.deltaY
        }
        window.addEventListener('wheel', onWheel, { passive: true })

        return () => {
            cancelAnimationFrame(frame)
            scroll.el.removeEventListener('scroll', onScroll)
            window.removeEventListener('wheel', onWheel)
        }
    }, [scroll, scrollPosition])

    useEffect(() => {
        if (!content) return

        let frame = 0
        const updateRange = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                const height = scroll.el.clientHeight
                if (height <= 0) return

                const pages = Math.max(
                    SECTIONS * factor,
                    content.scrollHeight / height
                )
                scroll.pages = pages
                scroll.fill.style.height = `${pages * 100}%`
                scroll.el.dispatchEvent(new Event('scroll'))
            })
        }

        const observer = new ResizeObserver(updateRange)
        observer.observe(content)
        window.addEventListener('resize', updateRange)
        updateRange()

        return () => {
            cancelAnimationFrame(frame)
            observer.disconnect()
            window.removeEventListener('resize', updateRange)
        }
    }, [content, factor, scroll])

    return null
}