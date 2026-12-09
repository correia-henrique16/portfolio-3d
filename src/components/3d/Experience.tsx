import Avatar from "./Avatar"
import { useRef } from "react";
import * as THREE from "three"
import { useSceneTimeline } from "../../hooks/useSceneTimeline";
import Workspace from "./Workspace";


interface ExperienceProps {
    isMobile: boolean
}

export default function Experience({ isMobile }: ExperienceProps) {
    const avatarRef = useRef<THREE.Group>(null);
    const workspaceRef = useRef<THREE.Group>(null)
    
    useSceneTimeline({ avatarRef, workspaceRef, isMobile })

    return(
        <>  

            <ambientLight intensity={1} />
            <directionalLight position={[2, 4, 3]} intensity={1.5}/>

            <Avatar ref={avatarRef}/>
            <Workspace ref={workspaceRef} />
            
        </>
        
    )
}