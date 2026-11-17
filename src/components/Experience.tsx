import { ScrollControls } from "@react-three/drei"
import Avatar from "./Avatar"


export default function Experience() {
    
    
    return(
        <>  
            {/* para conseguir controlar a camera */}
            {/* <OrbitControls enableZoom={false}/>  */}

            <ambientLight intensity={1} />

            <ScrollControls pages={4}>
                <Avatar />
            </ScrollControls>

            
        </>
        
    )
}