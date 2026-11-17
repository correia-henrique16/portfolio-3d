import { Canvas } from '@react-three/fiber'
import './App.css'
import Experience from './components/Experience'

function App() {

  return (
    <div className='h-screen w-screen'>
      <Canvas camera={{
        fov: 64,
        position: [0, 0, 5]
      }}
      >
        <Experience />
      </Canvas>
    </div>
    
  )
}

export default App
