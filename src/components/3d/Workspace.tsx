import * as THREE from "three"
import { useGLTF } from "@react-three/drei"
import { useEffect } from "react"

interface WorkspaceProps {
    ref: React.Ref<THREE.Group>
}

export default function Workspace({ ref }: WorkspaceProps) {
    const { scene } = useGLTF('/models/workspace.glb')

    useEffect(() => {
        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                child.castShadow = true
                child.receiveShadow = true
            }
        })
    }, [scene])

    return (
        <group ref={ref} scale={0}>
            <primitive object={scene} />
        </group>
    )
}

useGLTF.preload('/models/workspace.glb')