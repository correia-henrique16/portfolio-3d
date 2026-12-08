import * as THREE from "three"
import { useAnimations, useGLTF, useScroll } from "@react-three/drei"
import { useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { getPageFactor } from "../../config/constant"

interface AvatarProps{
    ref: React.Ref<THREE.Group>
    // actionsRef: RefObject<Record<string, THREE.AnimationAction | null>>
}

export default function Avatar({ref}: AvatarProps) {

    const { scene, animations } = useGLTF('/models/avatar.glb')
    const { actions } = useAnimations(animations, scene)

    const scroll = useScroll() // acesso ao progresso do scroll (vai de 0 no topo até 1 no fundo)
    const currentAnimation = useRef<THREE.AnimationAction | null>(null) // guarda qual animação está ativa agora, para não a reiniciar 60x por segundo

    useEffect(() => {
        const like = actions['Like']
        if (like) {
            like.reset().play()
            Object.assign(like, {paused: true})
            currentAnimation.current = like
        }
        
        return () => {
            actions['Like']?.fadeOut(0.5)
        }
        
    }, [actions])
    
    useFrame(() => {
        const like = actions['Like']
        const floating = actions['Floating']
        const typing = actions['Typing']
        if (!like || !floating || !typing) return

        function changeTo(newAnimation: THREE.AnimationAction) {
            if (currentAnimation.current === newAnimation) return

            if (currentAnimation.current) {
                Object.assign(currentAnimation.current, { paused: true })
                currentAnimation.current.fadeOut(0.3)
            }

            Object.assign(newAnimation, { enabled: true, paused: false })
            newAnimation.reset().fadeIn(0.4).play()
            Object.assign(newAnimation, { paused: true })
            currentAnimation.current = newAnimation
        }

        function updateTime(animation: THREE.AnimationAction, progress: number, reps = 1) {
            const duracao = animation.getClip().duration
            const tempo = (progress * duracao * reps) % duracao
            Object.assign(animation, { time: tempo })
        }

        // Calcula a página atual (0 = Pág 1, 1 = Pág 2, 2 = Pág 3...)
        const h = scroll.el.clientHeight
        const factor = getPageFactor()
        const currentPage = h > 0 ? scroll.el.scrollTop / (h * factor) : 0

        if (currentPage <= 0.8) {
            // Pág 1 (0 -> 1): Hero
            changeTo(like)
            updateTime(like, THREE.MathUtils.clamp(currentPage, 0, 1))
        } else if (currentPage <= 2) {
            // Pág 2 (1 -> 2): Sobre Mim
            changeTo(floating)
            updateTime(floating, THREE.MathUtils.clamp(currentPage - 1, 0, 1))
        } else if (currentPage <= 3){
            // Pág 3+ (2 -> 3): Tecnologias e saída de cena
            changeTo(typing)
            updateTime(typing, THREE.MathUtils.clamp(currentPage - 2, 0, 1))
        }
    })

    return(
        <group ref={ref}>

            <primitive object={scene} />

        </group>
    )
}