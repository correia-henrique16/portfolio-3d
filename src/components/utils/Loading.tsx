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
      className={`curtain-panel flex flex-col justify-between bg-background p-8 md:p-16
        ${ready ? 'curtain-open' : 'curtain-closed'}`}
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
            className="progress-bar-fill"
            style={{ width: `${value}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-text2 animate-pulse-slow">A carregar…</p>
    </div>
  )
}