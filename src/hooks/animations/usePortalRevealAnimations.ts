import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import type { useScroll } from '@react-three/drei'

type ScrollState = ReturnType<typeof useScroll>

interface RevealState {
    contentTop: number
    previousTop: number
    revealed: boolean
    animation: gsap.core.Tween
}

interface RevealTarget {
    trigger: HTMLElement
    motion: HTMLElement
    group: string
    top: number
    left: number
}

const REVEAL_LINE = 0.82
const ROW_STAGGER = 0.12

export function usePortalRevealAnimations(
    scroll: ScrollState,
    content: HTMLDivElement | null
) {
    const revealStates = useRef<RevealState[]>([])
    const previousOffset = useRef(scroll.offset)

    useEffect(() => {
        if (!content) return

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
        const triggers = Array.from(
            content.querySelectorAll<HTMLElement>('[data-scroll-reveal]')
        )
        const targets: RevealTarget[] = triggers.flatMap((trigger) => {
            const group = trigger.dataset.scrollReveal
            const motion = trigger.matches('[data-scroll-reveal-motion]')
                ? trigger
                : trigger.querySelector<HTMLElement>('[data-scroll-reveal-motion]')

            if (!motion || (group !== 'projects' && group !== 'contacts')) return []

            const rect = trigger.getBoundingClientRect()
            return [{ trigger, motion, group, top: rect.top, left: rect.left }]
        })

        if (prefersReducedMotion) {
            revealStates.current = []
            return
        }

        const viewportHeight = scroll.el.clientHeight
        const contentTravel = viewportHeight * (scroll.pages - 1)
        const triggerLine = viewportHeight * REVEAL_LINE
        const states = targets.map((target) => {
            const rowIndex = targets.filter((other) =>
                other.group === target.group &&
                Math.abs(other.top - target.top) < 2 &&
                other.left < target.left
            ).length
            const animation = gsap.fromTo(
                target.motion,
                { autoAlpha: 0, y: 20 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.42,
                    delay: rowIndex * ROW_STAGGER,
                    ease: 'power2.out',
                    paused: true,
                }
            )
            const contentTop = target.top + scroll.offset * contentTravel
            const revealed = target.top <= triggerLine

            if (revealed) animation.progress(1).pause()

            return {
                contentTop,
                previousTop: target.top,
                revealed,
                animation,
            }
        })

        revealStates.current = states
        previousOffset.current = scroll.offset

        let frame = 0
        const updatePositions = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                const height = scroll.el.clientHeight
                const travel = height * (scroll.pages - 1)

                states.forEach((state, index) => {
                    const rect = targets[index].trigger.getBoundingClientRect()
                    state.contentTop = rect.top + scroll.offset * travel
                    state.previousTop = rect.top
                })
            })
        }

        const observer = new ResizeObserver(updatePositions)
        observer.observe(content)
        targets.forEach(({ trigger }) => observer.observe(trigger))
        window.addEventListener('resize', updatePositions)

        return () => {
            cancelAnimationFrame(frame)
            observer.disconnect()
            window.removeEventListener('resize', updatePositions)
            states.forEach(({ animation }) => animation.kill())
            revealStates.current = []
        }
    }, [content, scroll])

    useFrame(() => {
        const states = revealStates.current
        if (states.length === 0) return

        const offset = scroll.offset
        const direction = Math.sign(offset - previousOffset.current)
        if (direction === 0) return

        const height = scroll.el.clientHeight
        const travel = height * (scroll.pages - 1)
        const triggerLine = height * REVEAL_LINE

        states.forEach((state) => {
            const currentTop = state.contentTop - offset * travel
            const crossedForward = state.previousTop > triggerLine && currentTop <= triggerLine
            const crossedBack = state.previousTop <= triggerLine && currentTop > triggerLine

            if (direction > 0 && crossedForward && !state.revealed) {
                state.animation.play()
                state.revealed = true
            } else if (direction < 0 && crossedBack && state.revealed) {
                state.animation.reverse()
                state.revealed = false
            }

            state.previousTop = currentTop
        })

        previousOffset.current = offset
    })
}
