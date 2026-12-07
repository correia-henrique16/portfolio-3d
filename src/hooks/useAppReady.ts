import { useProgress } from "@react-three/drei"
import { useEffect, useState } from "react"

export function useAppReady() {
  const { active, progress } = useProgress()
  const [fontsReady, setFontsReady] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => { document.fonts.ready.then(() => setFontsReady(true)) }, [])

  useEffect(() => {
    if (ready || active || progress < 100 || !fontsReady) return
    const t = setTimeout(() => setReady(true), 300) // debounce
    return () => clearTimeout(t)
  }, [active, progress, fontsReady, ready])

  return ready
}

