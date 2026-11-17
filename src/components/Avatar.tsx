import { useScroll } from "@react-three/drei";
import { useFrame , useThree} from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import * as THREE from "three"

export default function Avatar() {
    const avatarRef = useRef<THREE.Group>(null);
    const timeLine = useRef<gsap.core.Timeline>(null)
    const { camera } = useThree()

    const scroll = useScroll()
    const smoothOffset = useRef(0)

    useFrame((_, delta) => {
        if (!timeLine.current) return

        const maxScroll = scroll.el.scrollHeight - scroll.el.clientHeight
        const rawOffset = maxScroll > 0 ? scroll.el.scrollTop / maxScroll : 0

        // Aproxima smoothOffset de rawOffset suavemente (6 = velocidade da suavização)
        smoothOffset.current = THREE.MathUtils.damp(smoothOffset.current, rawOffset, 6, delta)

        timeLine.current.seek(smoothOffset.current * timeLine.current.duration())

    })

    useLayoutEffect(() => {
        if (!avatarRef.current) return

        timeLine.current = gsap.timeline({paused: true})
        avatarRef.current.position.set(-0.5, 0, 0);
        avatarRef.current.rotation.set(0, Math.PI / 15 , 0)
        camera.position.set(0, 0.5, 1.5)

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
    }, [])

    return(
        <group ref={avatarRef}>
            {/* Corpo (retângulo alto) */}
            <mesh>
                <boxGeometry args={[0.8, 1.8, 0.5]} />
                <meshStandardMaterial color="#3B82F6" />
            </mesh>

            {/* "Cara" (cubo pequeno à frente para saberes para onde ele está virado!) */}
            <mesh position={[0, 0.6, 0.3]}>
                <boxGeometry args={[0.3, 0.3, 0.2]} />
                <meshStandardMaterial color="#facc15" />
            </mesh>
        </group>
    )
}