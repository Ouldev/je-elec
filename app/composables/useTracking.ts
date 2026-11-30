/** Événements GA4 de conversion (sans effet tant que l'utilisateur n'a pas consenti). */
export function useTracking() {
  const route = useRoute()
  return {
    trackCall: (location: string) => useTrackEvent('click_to_call', { location, page_path: route.path }),
    trackEmail: (location: string) => useTrackEvent('click_email', { location, page_path: route.path }),
    trackLead: (service?: string) => useTrackEvent('generate_lead', { service, page_path: route.path }),
  }
}
