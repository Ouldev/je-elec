let audio: AudioContext | undefined

/**
 * « Clac » mécanique synthétisé (pas de fichier audio) + micro-vibration.
 * À n'appeler que sur une action de l'utilisateur.
 */
export function clack(on = true, volume = 0.35) {
  if (import.meta.server)
    return
  navigator.vibrate?.(12)
  // Le son passe APRÈS l'affichage : créer l'AudioContext (1er clic) peut prendre ~50 ms,
  // et le retour visuel d'un disjoncteur doit être instantané.
  requestAnimationFrame(() => setTimeout(() => play(on, volume), 0))
}

function play(on: boolean, volume: number) {
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended')
      void audio.resume()
    const t = audio.currentTime
    const len = Math.floor(audio.sampleRate * 0.035)
    const buffer = audio.createBuffer(1, len, audio.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < len; i++)
      data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 4
    const src = audio.createBufferSource()
    src.buffer = buffer
    const filter = audio.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = on ? 2600 : 1700
    const gain = audio.createGain()
    gain.gain.setValueAtTime(volume, t)
    src.connect(filter).connect(gain).connect(audio.destination)
    src.start(t)
  }
  catch {}
}
