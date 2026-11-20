import { useScroll } from "@react-three/drei"
import { useFrame, useThree } from "@react-three/fiber"
import { type RefObject, useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import * as THREE from "three"

interface SceneRefs {
    avatarRef: RefObject<THREE.Group | null>
    workspaceRef: RefObject<THREE.Group | null>
}

export function useSceneTimeline({ avatarRef, workspaceRef }: SceneRefs) {
    const timeLine = useRef<gsap.core.Timeline>(null)
    const smoothOffset = useRef(0)

    const scroll = useScroll()
    const { camera } = useThree()

    // Motor do Scroll
    useFrame((_, delta) => {
        if (!timeLine.current) return

        const maxScroll = scroll.el.scrollHeight - scroll.el.clientHeight
        const rawOffset = maxScroll > 0 ? scroll.el.scrollTop / maxScroll : 0

        // Aproxima smoothOffset de rawOffset suavemente (6 é a velocidade da suavização)
        smoothOffset.current = THREE.MathUtils.damp(smoothOffset.current, rawOffset, 6, delta)

        timeLine.current.seek(smoothOffset.current * timeLine.current.duration())

        if (workspaceRef?.current && avatarRef.current) {
            // 1. Cola a secretária exatamente na mesma posição e rotação do boneco
            workspaceRef.current.position.copy(avatarRef.current.position)
            workspaceRef.current.rotation.copy(avatarRef.current.rotation)

            // 2. Faz crescer suavemente quando o scroll passa dos 65%
            const targetScale = smoothOffset.current > 0.65 ? 1 : 0
            const nextScale = THREE.MathUtils.damp(
                workspaceRef.current.scale.x,
                targetScale,
                8, // velocidade da animação
                delta
            )

            workspaceRef.current.scale.setScalar(nextScale)
            workspaceRef.current.visible = nextScale > 0.005
        }
    })

    // Timeline
    useLayoutEffect(() => {
        if (!avatarRef.current) return

        timeLine.current = gsap.timeline({paused: true})
        avatarRef.current.position.set(-0.5, -0.8, 0);
        avatarRef.current.rotation.set(0, Math.PI / 8 , 0)
        camera.position.set(0, 0.5, 1.1)

        timeLine.current.to( avatarRef.current.position, {
            duration: 5,
            x: 0
        }, 0)

        timeLine.current.to( avatarRef.current.rotation, {
            duration: 5,
            y: 0
        }, 0)

        timeLine.current.to( camera.position, {
            duration: 5,
            y: 0,
            z: 2
        }, 0 )


        return () => {
            timeLine.current?.kill()
        }
    }, [avatarRef, workspaceRef, camera])
}