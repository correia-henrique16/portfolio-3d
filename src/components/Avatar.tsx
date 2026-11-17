import * as THREE from "three"

interface AvatarProps{
    ref: React.Ref<THREE.Group>
}

export default function Avatar({ref}: AvatarProps) {
    
    return(
        <group ref={ref}>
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