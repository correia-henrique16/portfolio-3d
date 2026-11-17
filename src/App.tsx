import { Canvas } from '@react-three/fiber'
import './App.css'
import Experience from './components/Experience'
import { ScrollControls } from '@react-three/drei'

function App() {

  return (
    <div className='h-screen w-screen'>
      <Canvas camera={{
        fov: 64,
        position: [0, 0, 5]
      }}
      >

        <ScrollControls pages={4}>
          <Experience />
        </ScrollControls>
        
      </Canvas>
    </div>
    
  )
}

export default App
