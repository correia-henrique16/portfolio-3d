import * as THREE from "three"
import { useAnimations, useGLTF, useScroll } from "@react-three/drei"
import { useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"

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
        const idle = actions['Idle']
        if (idle) {
            idle.reset().play()
            Object.assign(idle, {paused: true})
            currentAnimation.current = idle
        }
        
        return () => {
            actions['Idle']?.fadeOut(0.5)
        }
        
    }, [actions])
    
    useFrame(() => {
        const idle = actions['Idle']
        const floating = actions['Floating']
        const typing = actions['Typing']
        if (!idle || !floating || !typing) return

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

        // primeiro quarto da página (0% a 25% do scroll)
        if (scroll.offset <= 0.25) {
            
            changeTo(idle)
            updateTime(idle, scroll.range(0, 0.25))

        // passou dos 25% do scroll
        } else if (scroll.offset <= 0.65) {

            changeTo(floating)
            // range(inicio = 0.25, tamanho = 0.40) -> vai de 0.25 até 0.65
            updateTime(floating, scroll.range(0.25, 0.40))

        } else {
            changeTo(typing)
            // range(inicio = 0.65, tamanho = 0.35) -> vai de 0.65 até 1.00
            updateTime(typing, scroll.range(0.65, 0.35))
        }
    })

    return(
        <group ref={ref}>

            <primitive object={scene} />

        </group>
    )
}