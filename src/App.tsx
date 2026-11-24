import { Canvas } from '@react-three/fiber'
import './App.css'
import Experience from './components/Experience'
import { Scroll, ScrollControls } from '@react-three/drei'
import { SECTION_HEIGHTS, TOTAL_PAGES } from "./config/scrollConfig"

function App() {

  return (
    <div className='h-screen w-screen'>
      <Canvas camera={{
        fov: 64,
        position: [0, 0, 5]
      }}
      >

        <ScrollControls pages={TOTAL_PAGES}>
          <Experience />

          <Scroll html style={{ width: "100%" }}>
            <section style={{ height: `${SECTION_HEIGHTS.like}vh` }}>...</section>
            <section style={{ height: `${SECTION_HEIGHTS.floating}vh` }}>...</section>
            <section style={{ height: `${SECTION_HEIGHTS.typing}vh` }}>...</section>
          </Scroll>
        </ScrollControls>
        
      </Canvas>
    </div>
    
  )
}

export default App
