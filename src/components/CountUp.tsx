import { useEffect, useState } from 'react'
import { useInView } from './useInView.ts'

const format = new Intl.NumberFormat('fr-FR')

/** Nombre qui compte jusqu'à sa valeur quand il arrive à l'écran. Le lecteur d'écran lit directement la valeur. */
export function CountUp({ value, duration = 1400 }: { value: number; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [animate] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  // Affiche la vraie valeur par défaut : si l'animation ne tourne pas, le chiffre reste juste.
  const [shown, setShown] = useState(value)

  useEffect(() => {
    if (!inView || !animate) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setShown(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, animate, value, duration])

  return (
    <span ref={ref}>
      <span aria-hidden>{format.format(shown)}</span>
      <span className="visually-hidden">{format.format(value)}</span>
    </span>
  )
}
