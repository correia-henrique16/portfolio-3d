import { useProgress } from '@react-three/drei'
import { useState } from 'react'

export function Loading({ ready }: { ready: boolean }) {
  const { progress } = useProgress()
  const [gone, setGone] = useState(false)

  if (gone) return null

  const value = ready ? 100 : Math.round(progress)

  return (
    <div
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && e.propertyName === 'transform') setGone(true)
      }}
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-background p-8 md:p-16
        transition-transform duration-700 ease-in-out
        ${ready ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <p className="text-sm uppercase tracking-widest text-text2">
        Henrique Correia · Portfólio
      </p>

      <div>
        <p className="loading-number">
          {value}<span className="text-[6vw]">%</span>
        </p>
        <div className="mt-6 h-1 w-full overflow-hidden rounded bg-text2/20">
          <div
            className="h-full bg-highlight transition-[width] duration-300 ease-out"
            style={{ width: `${value}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-text2">A carregar…</p>
    </div>
  )
}