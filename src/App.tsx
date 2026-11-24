import { Canvas } from '@react-three/fiber'
import './App.css'
import Experience from './components/3d/Experience'
import { Scroll, ScrollControls } from '@react-three/drei'
import { TOTAL_PAGES } from "./config/scrollConfig"
import { Hero } from './components/sections/Hero'
import { AboutMe } from './components/sections/AboutMe'
import { Techs } from './components/sections/Techs'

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

            <Hero />
            <AboutMe />
            <Techs />

          </Scroll>

        </ScrollControls>
        
      </Canvas>
    </div>
    
  )
}

export default App
