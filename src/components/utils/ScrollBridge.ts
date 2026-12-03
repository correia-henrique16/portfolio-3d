import { useScroll } from '@react-three/drei'
import { useEffect } from 'react'

// live binding: quem importar vê sempre o valor atual
export let scrollState: ReturnType<typeof useScroll> | null = null

export function ScrollBridge() {
    const scroll = useScroll()

    useEffect(() => {
        scrollState = scroll
        return () => {
        scrollState = null
        }
    }, [scroll])

    return null
}