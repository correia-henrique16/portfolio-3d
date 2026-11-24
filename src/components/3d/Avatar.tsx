import * as THREE from "three"
import { useAnimations, useGLTF, useScroll } from "@react-three/drei"
import { useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { LIKE_END, TYPING_START } from "../../config/scrollConfig"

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

        // trocar de animação sem repetir código
        function changeTo ( newAnimation: THREE.AnimationAction) {
            if (currentAnimation.current == newAnimation) return
            
            // despausa a animação anterior para o fadeOut conseguir correr
            if (currentAnimation.current) {
                Object.assign(currentAnimation.current, { paused: true})
                currentAnimation.current.fadeOut(0.3)
            }

            Object.assign(newAnimation, { enabled: true, paused: false })
            newAnimation.reset().fadeIn(0.4).play()
            Object.assign(newAnimation, { paused: true }) // pausa para ser o scroll a mandar
            currentAnimation.current = newAnimation
        }

        // Avança o relógio da animação consoante o progresso (0 a 1) e velocidade
        function updateTime (animation: THREE.AnimationAction, progress: number, reps = 1) {
            const duracao = animation.getClip().duration
            const tempo = (progress * duracao * reps) % duracao
            Object.assign(animation, {time: tempo})
        }

        if (scroll.offset <= LIKE_END) {
            changeTo(like)
            updateTime(like, scroll.range(0, LIKE_END))
        } else if (scroll.offset <= TYPING_START) {
            changeTo(floating)
            updateTime(floating, scroll.range(LIKE_END, TYPING_START - LIKE_END))
        } else {
            changeTo(typing)
            updateTime(typing, scroll.range(TYPING_START, 1 - TYPING_START))
        }
    })

    return(
        <group ref={ref}>

            <primitive object={scene} />

        </group>
    )
}