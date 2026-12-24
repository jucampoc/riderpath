'use client'

import { useEffect, useId, useRef, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import gsap from 'gsap'
import { getTheme, setTheme, subscribeTheme, type Theme } from '@/lib/theme'

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315]

const getServerTheme = (): Theme => 'dark'

export function ThemeToggle() {
  const theme     = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const cancelRef = useRef<(() => void) | null>(null)
  const maskId    = useId()

  useEffect(() => () => cancelRef.current?.(), [])

  const handleClick = () => {
    const button = buttonRef.current
    if (!button) return

    const next: Theme = getTheme() === 'light' ? 'dark' : 'light'

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cancelRef.current?.()
      setTheme(next)
      return
    }

    const root  = document.documentElement
    const parts = Array.from(button.querySelectorAll<HTMLElement | SVGElement>('[data-part]'))
    const pick  = (name: string) => parts.filter((el) => el.dataset.part === name)

    // Se leen antes de cancelar: un clic a mitad de animación parte de ahí
    const progress = parts.map((el) => getComputedStyle(el).getPropertyValue('--p').trim())
    cancelRef.current?.()
    parts.forEach((el, i) => el.style.setProperty('--p', progress[i]))

    const to = next === 'light' ? 1 : 0
    const tl = gsap.timeline({ paused: true })
      .to(button, { scale: 0.92, duration: 0.12, ease: 'power2.out' }, 0)
      .to(button, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, 0.12)
      .to(pick('wheel'), { '--p': to, duration: 0.75, ease: 'back.out(1.2)' }, 0)
      .to(pick('road'), { '--p': to, duration: 0.75, ease: 'power3.out' }, 0)
      .to([...pick('core'), ...pick('cut')], { '--p': to, duration: 0.5, ease: 'power3.inOut' }, 0.05)
      .to(
        pick('ray'),
        { '--p': to, duration: to ? 0.4 : 0.2, stagger: to ? 0.035 : 0.01, ease: to ? 'back.out(2)' : 'power2.in' },
        to ? 0.35 : 0,
      )

    // flushSync: la vista nueva debe capturarse con React ya actualizado
    const applyTheme = () => flushSync(() => setTheme(next))

    let transition: ViewTransition | null = null

    const cleanup = () => {
      tl.kill()
      transition?.skipTransition()
      parts.forEach((el) => el.style.removeProperty('--p'))
      gsap.set(button, { clearProps: 'transform' })
      root.removeAttribute('data-theme-switching')
      ;['--rp-reveal', '--rp-reveal-x', '--rp-reveal-y'].forEach((name) => root.style.removeProperty(name))
      cancelRef.current = null
    }
    cancelRef.current = cleanup
    tl.eventCallback('onComplete', cleanup)

    if (!document.startViewTransition) {
      applyTheme()
      tl.play()
      return
    }

    const box    = button.getBoundingClientRect()
    const x      = box.left + box.width / 2
    const y      = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const reveal = { r: 0 }

    root.setAttribute('data-theme-switching', '')
    root.style.setProperty('--rp-reveal', '0px')
    root.style.setProperty('--rp-reveal-x', `${x}px`)
    root.style.setProperty('--rp-reveal-y', `${y}px`)

    tl.to(reveal, {
      r:        radius,
      duration: 0.9,
      ease:     'power2.inOut',
      onUpdate: () => root.style.setProperty('--rp-reveal', `${reveal.r}px`),
    }, 0)

    transition = document.startViewTransition(applyTheme)
    // Si el navegador omite la transición (pestaña oculta), el botón se anima igual
    transition.ready.catch(() => {}).then(() => {
      if (cancelRef.current === cleanup) tl.play()
    })
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={theme === 'light'}
      aria-label="Modo claro"
      title={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
      className="rp-theme-toggle"
      onClick={handleClick}
    >
      <span className="rp-theme-toggle-track" aria-hidden="true">
        <span className="rp-theme-toggle-road" data-part="road" />
        <span className="rp-theme-toggle-wheel" data-part="wheel">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <rect width="24" height="24" fill="white" />
              <circle className="rp-theme-toggle-cut" data-part="cut" cx="17" cy="7.5" r="7" fill="black" />
            </mask>
            <g mask={`url(#${maskId})`}>
              <circle className="rp-theme-toggle-core" data-part="core" cx="12" cy="12" r="5" fill="currentColor" />
            </g>
            {RAYS.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 12 12)`}>
                <line
                  className="rp-theme-toggle-ray"
                  data-part="ray"
                  x1="12"
                  y1="1.5"
                  x2="12"
                  y2="4"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </svg>
        </span>
      </span>
    </button>
  )
}
