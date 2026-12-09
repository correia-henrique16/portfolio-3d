import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import './style/App.css'
import Experience from './components/3d/Experience'
import { Scroll, ScrollControls } from '@react-three/drei'
import { Hero } from './components/sections/Hero'
import { AboutMe } from './components/sections/AboutMe'
import { Techs } from './components/sections/Techs'
import Projects from './components/sections/Projects'
import { getPageFactor, SECTIONS, T_PROJECTS_IN } from './config/constant'
import { Navbar } from './components/sections/NavBar'
import { ScrollBridge } from './components/utils/ScrollBridge'
import { Sidebar } from './components/sections/SideBar'
import { Contacts } from './components/sections/Contacts'
import { Loading } from './components/utils/Loading'
import { useAppReady } from './hooks/useAppReady'
import { useIntroAnimation } from './hooks/animations/useIntroAnimation'

function App() {
  const ready = useAppReady()
  const [factor, setFactor] = useState(getPageFactor)
  const [scrollContent, setScrollContent] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    const updateFactor = () => setFactor(getPageFactor())
    window.addEventListener('resize', updateFactor)
    return () => window.removeEventListener('resize', updateFactor)
  }, [])

  const SPACER_VH = (T_PROJECTS_IN + (factor > 1 ? 0.5 : 0)) * factor * 100

  useIntroAnimation(ready)

  return (
    <div className='h-screen w-screen'>
      <Loading ready={ready}/>

      <Navbar />
      <Sidebar />

      <div id="overlay" className="fixed inset-0 z-10 pointer-events-none">
        <Hero />
        <AboutMe />
        <Techs />
      </div>
      <Canvas camera={{
        fov: 64,
        position: [0, 0, 5]
      }}
      >

        <ScrollControls pages={SECTIONS} damping={0.2}>
          <ScrollBridge content={scrollContent} factor={factor} />
          <Suspense fallback={null}>
            <Experience isMobile={factor > 1} />
          </Suspense>

          <Scroll html>

            <div ref={setScrollContent} className='w-screen'>
              <div style={{ height: `${SPACER_VH}vh` }} aria-hidden="true" />

              <Projects />
              <Contacts />
            </div>

          </Scroll>

        </ScrollControls>
        
      </Canvas>
    </div>
    
  )
}

export default App
