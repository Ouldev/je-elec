type ConsentValue = 'granted' | 'denied'

const STORAGE_KEY = 'je-elec-consent-v1'

/**
 * Consentement mesure d'audience (GA4).
 * gtag.js n'est chargé qu'après acceptation explicite (recommandation CNIL).
 */
export function useConsent() {
  const value = useState<ConsentValue | null>('consent-value', () => null)
  const visible = useState('consent-visible', () => false)
  const { initialize, disableAnalytics } = useGtag()

  function read() {
    if (import.meta.server)
      return
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as ConsentValue | null
      value.value = stored
      visible.value = !stored
      if (stored === 'granted')
        initialize()
    }
    catch {
      visible.value = true
    }
  }

  function set(v: ConsentValue) {
    value.value = v
    visible.value = false
    try {
      localStorage.setItem(STORAGE_KEY, v)
    }
    catch {}
    if (v === 'granted')
      initialize()
    else
      disableAnalytics()
  }

  return {
    value,
    visible,
    read,
    accept: () => set('granted'),
    refuse: () => set('denied'),
    open: () => { visible.value = true },
  }
}
