import { useScroll } from "@react-three/drei"
import { useFrame, useThree } from "@react-three/fiber"
import { type RefObject, useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import * as THREE from "three"
import { getPageFactor } from "../config/constant"

interface SceneRefs {
    avatarRef: RefObject<THREE.Group | null>
    workspaceRef: RefObject<THREE.Group | null>
    isMobile: boolean
}

export function useSceneTimeline({ avatarRef, workspaceRef, isMobile }: SceneRefs) {
    const timeLine = useRef<gsap.core.Timeline>(null)
    const smoothOffset = useRef(0)

    const scroll = useScroll()
    const { camera } = useThree()

    

    // Motor do Scroll
    useFrame((_, delta) => {
        if (!timeLine.current) return

        const factor = getPageFactor()
        const h = scroll.el.clientHeight

        const maxT = timeLine.current.duration()
        const rawPage = h > 0
            ? THREE.MathUtils.clamp(scroll.el.scrollTop / (h * factor), 0, maxT)
            : 0

        smoothOffset.current = THREE.MathUtils.damp(smoothOffset.current, rawPage, 6, delta)

        timeLine.current.seek(smoothOffset.current)

        if (workspaceRef?.current && avatarRef.current) {
            workspaceRef.current.position.copy(avatarRef.current.position)
            workspaceRef.current.rotation.copy(avatarRef.current.rotation)
            workspaceRef.current.visible = workspaceRef.current.scale.x > 0.005
        }

    })

    // Timeline
    useLayoutEffect(() => {
        if (!avatarRef.current) return

        timeLine.current = gsap.timeline({paused: true})
        avatarRef.current.position.set(isMobile ? 0 : -0.5, isMobile ? 0 : -0.8, 0);
        avatarRef.current.rotation.set(0, isMobile ? 0 : Math.PI / 8, 0)
        avatarRef.current.scale.setScalar(1)
        camera.position.set(0, isMobile ? 0.1 : 0.6, isMobile ? 1.8 : 1.1)

        if (isMobile) {
            avatarRef.current.updateWorldMatrix(true, true)
            const avatarBounds = new THREE.Box3().setFromObject(avatarRef.current)
            const avatarCenter = avatarBounds.getCenter(new THREE.Vector3())
            avatarRef.current.position.x -= avatarCenter.x
            avatarRef.current.position.y -= avatarCenter.y
            avatarRef.current.rotation.set(Math.PI / 15, 0, 0)

            timeLine.current.to(avatarRef.current.rotation, {
                duration: 0.5,
                y: Math.PI / 4,
                x: 0
            }, 1.5)

            timeLine.current.to(avatarRef.current.position, {
                duration: 0.5,
                x: -0.4
            }, 1.5)

            timeLine.current.to(camera.position, {
                duration: 0.5,
                z: 3.2
            }, 1)

            timeLine.current.to(avatarRef.current.scale, {
                duration: 0.35,
                x: 0,
                y: 0,
                z: 0
            }, 3)
        } else {
            // da hero para o sobre mim
            timeLine.current.to( avatarRef.current.position, {
                duration: 0.75,
                x: 0
            }, 0.25)

            timeLine.current.to( avatarRef.current.rotation, {
                duration: 0.75,
                y: 0
            }, 0.25)

            timeLine.current.to( camera.position, {
                duration: 0.75,
                y: 0.2,
                z: 2.5
            }, 0.25 )

            // sobre mim para tecnologias
            timeLine.current.to( avatarRef.current.rotation, {
                duration: 0.5,
                y: Math.PI / 4
            }, 1.5)

            timeLine.current.to( avatarRef.current.position, {
                duration: 0.5,
                x: -0.5
            }, 1.5)

            timeLine.current.to( camera.position, {
                duration: 0.5,
                y: -0.15,
                z: 3
            }, 1.5 )

            timeLine.current.to(avatarRef.current.position, {
                duration: 1,
                y: 2,
            }, 3)
        }

        if (workspaceRef.current) {
            workspaceRef.current.scale.setScalar(0)
            timeLine.current.to(workspaceRef.current.scale, {
                duration: 0.3,
                x: 1,
                y: 1,
                z: 1,
                ease: "power2.out",
            }, 2)
            timeLine.current.to(workspaceRef.current.scale, {
                duration: 0.35,
                x: 0,
                y: 0,
                z: 0,
            }, 3)
        }


        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

        // ABOUT AND TECHS — add subtle depth when leaving each section.
        const sectionExit: gsap.TweenVars = {
            autoAlpha: 0,
            y: -30,
            duration: 0.35,
            ease: "power2.in",
            ...(prefersReducedMotion
                ? {}
                : { scale: 0.97, filter: "blur(6px)" }),
        }

        // MOSTRAR AS SECTIONS
        const showFixedSection = (
            tl: gsap.core.Timeline,
            selector: string,
            inAt: number,
            outAt: number
            ) => {
            tl.fromTo(
                selector,
                { autoAlpha: 0, y: 30 },
                { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" },
                inAt
            ).to(
                selector,
                sectionExit,
                outAt
            )
        }

        timeLine.current.fromTo(
            "#hero",
            { autoAlpha: 1, y: 0 },
            {
                autoAlpha: 0,
                y: -30,
                duration: 0.35,
                ease: "power2.in",
                immediateRender: false,
            },
            0.35
        )

        showFixedSection(timeLine.current, "#about", 0.75, 1.45)

        // ABOUT — revela as letras ao longo do progresso da secção
        const aboutLetters = gsap.utils.toArray<HTMLElement>("#about .about-letter")
        if (prefersReducedMotion) {
            gsap.set(aboutLetters, { opacity: 1 })
        } else {
            timeLine.current.fromTo(
                aboutLetters,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.001,
                    stagger: 0.0008,
                    ease: "none",
                },
                0.8
            )
        }

        showFixedSection(timeLine.current, "#techs", 1.85, 2.85)

        // TECHS — revela cada competência rapidamente
        const techItems = gsap.utils.toArray<HTMLElement>("#techs .tech-skill-reveal")
        if (prefersReducedMotion) {
            gsap.set(techItems, { clearProps: "all" })
        } else {
            timeLine.current.fromTo(
                techItems,
                { autoAlpha: 0, y: 12 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.06,
                    stagger: 0.025,
                    ease: "power2.out",
                },
                1.95
            )
        }

        const viewportHeight = scroll.el.clientHeight
        const currentPage = viewportHeight > 0
            ? scroll.el.scrollTop / (viewportHeight * getPageFactor())
            : 0
        smoothOffset.current = THREE.MathUtils.clamp(
            currentPage,
            0,
            timeLine.current.duration()
        )

        return () => {
            timeLine.current?.kill()
        }
    }, [avatarRef, workspaceRef, camera, isMobile, scroll])
}