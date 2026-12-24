export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'rp-theme'
const LIGHT_QUERY = '(prefers-color-scheme: light)'

/**
 * Corre en <head> antes del primer paint: aplica la elección guardada o, si no
 * hay, la preferencia del sistema. Así no se ve un destello del tema contrario.
 */
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem('${STORAGE_KEY}')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('${LIGHT_QUERY}').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t)})()`

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark'
}

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isTheme(stored) ? stored : null
  } catch {
    return null // almacenamiento bloqueado (modo privado, políticas del navegador)
  }
}

function syncTheme() {
  const system: Theme = window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', readStoredTheme() ?? system)
}

/** El atributo en <html> es la única fuente de verdad del tema activo. */
export function getTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Sin almacenamiento el tema sigue funcionando, solo no se recuerda.
  }
}

/** Avisa de cualquier cambio: el botón, otra pestaña o el sistema operativo. */
export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  const media = window.matchMedia(LIGHT_QUERY)
  media.addEventListener('change', syncTheme)
  window.addEventListener('storage', syncTheme)

  return () => {
    observer.disconnect()
    media.removeEventListener('change', syncTheme)
    window.removeEventListener('storage', syncTheme)
  }
}
