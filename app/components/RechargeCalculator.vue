<script setup lang="ts">
/**
 * Estimation du temps de recharge à domicile (courant alternatif).
 * Puissance effective = min(puissance du point de charge, chargeur embarqué) × rendement.
 */
const EFFICIENCY = 0.9

const battery = ref([60])
const range = ref([20, 80])
const consumption = ref([17])
const onboard = ref('11')

const sources = [
  { id: 'domestique', label: 'Prise domestique', detail: '≈ 2,3 kW · usage occasionnel', kw: 2.3, icon: 'lucide:plug' },
  { id: 'greenup', label: 'Prise renforcée Green\'Up', detail: '≈ 3,2 kW', kw: 3.2, icon: 'lucide:plug-zap' },
  { id: 'wb7', label: 'Borne 7,4 kW', detail: 'monophasé 32 A', kw: 7.4, icon: 'lucide:battery-charging' },
  { id: 'wb11', label: 'Borne 11 kW', detail: 'triphasé 16 A', kw: 11, icon: 'lucide:battery-charging' },
  { id: 'wb22', label: 'Borne 22 kW', detail: 'triphasé 32 A', kw: 22, icon: 'lucide:battery-charging' },
]

const energy = computed(() => battery.value[0]! * Math.max(0, range.value[1]! - range.value[0]!) / 100)

const results = computed(() => {
  const obc = Number(onboard.value)
  const list = sources.map((s) => {
    const effective = Math.min(s.kw, obc)
    const hours = energy.value / (effective * EFFICIENCY)
    const kmPerHour = (effective * EFFICIENCY) / (consumption.value[0]! / 100)
    return { ...s, effective, hours, kmPerHour, limited: effective < s.kw }
  })
  const max = Math.max(...list.map(r => r.hours))
  return list.map(r => ({ ...r, ratio: max ? r.hours / max : 0 }))
})

const nightKm = computed(() => {
  const best = results.value.find(r => r.id === 'wb7')!
  return Math.round(Math.min(best.kmPerHour * 8, (battery.value[0]! / consumption.value[0]!) * 100))
})

function fmt(hours: number) {
  if (!Number.isFinite(hours) || hours <= 0)
    return '—'
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  if (m === 60)
    return `${h + 1} h`
  return h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`
}

const sliderRoot = 'relative flex h-6 w-full touch-none items-center select-none'
const sliderTrack = 'relative h-2 grow overflow-hidden rounded-full bg-ink-200'
const sliderRange = 'absolute h-full rounded-full bg-brand-400'
const sliderThumb = 'block size-6 rounded-[6px] rotate-45 border-2 border-ink-900 bg-brand-400 shadow-md outline-none focus-visible:ring-4 focus-visible:ring-brand-400/40'
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
    <!-- Paramètres -->
    <div class="space-y-7 rounded-3xl border border-ink-200 bg-white p-6 sm:p-8">
      <div>
        <div class="flex items-baseline justify-between">
          <span id="lbl-battery" class="font-semibold text-ink-900">Capacité de la batterie</span>
          <output class="font-mono text-lg font-bold text-ink-900">{{ battery[0] }} kWh</output>
        </div>
        <SliderRoot v-model="battery" :min="20" :max="110" :step="1" :class="[sliderRoot, 'mt-3']" aria-labelledby="lbl-battery">
          <SliderTrack :class="sliderTrack">
            <SliderRange :class="sliderRange" />
          </SliderTrack>
          <SliderThumb :class="sliderThumb" aria-label="Capacité de la batterie en kWh" />
        </SliderRoot>
        <p class="mt-2 text-xs text-ink-500">
          Citadine ≈ 40 kWh · compacte ≈ 60 kWh · SUV ≈ 80 kWh
        </p>
      </div>

      <div>
        <div class="flex items-baseline justify-between">
          <span id="lbl-range" class="font-semibold text-ink-900">Recharge de … à …</span>
          <output class="font-mono text-lg font-bold text-ink-900">{{ range[0] }} → {{ range[1] }} %</output>
        </div>
        <SliderRoot v-model="range" :min="0" :max="100" :step="5" :min-steps-between-thumbs="1" :class="[sliderRoot, 'mt-3']" aria-labelledby="lbl-range">
          <SliderTrack :class="sliderTrack">
            <SliderRange :class="sliderRange" />
          </SliderTrack>
          <SliderThumb :class="sliderThumb" aria-label="Niveau de départ en %" />
          <SliderThumb :class="sliderThumb" aria-label="Niveau d'arrivée en %" />
        </SliderRoot>
        <p class="mt-2 text-xs text-ink-500">
          Soit {{ energy.toFixed(1).replace('.', ',') }} kWh à recharger.
        </p>
      </div>

      <div>
        <p id="lbl-obc" class="font-semibold text-ink-900">
          Chargeur embarqué du véhicule
        </p>
        <ToggleGroupRoot :model-value="onboard" type="single" @update:model-value="v => { if (v) onboard = String(v) }" class="mt-3 grid grid-cols-3 gap-2" aria-labelledby="lbl-obc">
          <ToggleGroupItem
            v-for="v in ['7.4', '11', '22']"
            :key="v"
            :value="v"
            class="rounded-xl border border-ink-200 py-2.5 font-mono text-sm font-semibold text-ink-700 hover:border-brand-400 data-[state=on]:border-ink-900 data-[state=on]:bg-ink-900 data-[state=on]:text-brand-400"
          >
            {{ v.replace('.', ',') }} kW
          </ToggleGroupItem>
        </ToggleGroupRoot>
        <p class="mt-2 text-xs text-ink-500">
          Indiqué dans la fiche technique (« charge AC »). Il limite la puissance réellement utilisée.
        </p>
      </div>

      <div>
        <div class="flex items-baseline justify-between">
          <span id="lbl-conso" class="font-semibold text-ink-900">Consommation</span>
          <output class="font-mono text-lg font-bold text-ink-900">{{ consumption[0] }} kWh/100 km</output>
        </div>
        <SliderRoot v-model="consumption" :min="12" :max="28" :step="1" :class="[sliderRoot, 'mt-3']" aria-labelledby="lbl-conso">
          <SliderTrack :class="sliderTrack">
            <SliderRange :class="sliderRange" />
          </SliderTrack>
          <SliderThumb :class="sliderThumb" aria-label="Consommation en kWh pour 100 km" />
        </SliderRoot>
      </div>
    </div>

    <!-- Résultats -->
    <div class="rounded-3xl bg-ink-950 p-6 text-white sm:p-8" aria-live="polite">
      <p class="eyebrow !text-brand-400">
        Temps de recharge estimé
      </p>
      <ul class="mt-6 space-y-5">
        <li v-for="r in results" :key="r.id">
          <div class="flex items-center justify-between gap-4">
            <span class="flex items-center gap-2.5">
              <Icon :name="r.icon" class="size-5 shrink-0 text-brand-400" />
              <span>
                <span class="block font-semibold">{{ r.label }}</span>
                <span class="block text-xs text-ink-400">
                  {{ r.detail }}<template v-if="r.limited"> · limitée à {{ String(r.effective).replace('.', ',') }} kW par le véhicule</template>
                </span>
              </span>
            </span>
            <span class="shrink-0 text-right">
              <span class="block font-mono text-xl font-bold text-brand-400">{{ fmt(r.hours) }}</span>
              <span class="block text-xs text-ink-400">+{{ Math.round(r.kmPerHour) }} km / h</span>
            </span>
          </div>
          <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
            <div class="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400 transition-[width] duration-500 ease-out" :style="{ width: `${Math.max(4, r.ratio * 100)}%` }" />
          </div>
        </li>
      </ul>
      <div class="mt-8 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
        <p class="text-sm text-ink-300">
          Avec une borne 7,4 kW, une nuit (8 h) suffit pour récupérer environ
        </p>
        <p class="mt-1 font-display text-3xl font-bold text-white">
          {{ nightKm }} km <span class="text-base font-medium text-ink-400">d'autonomie</span>
        </p>
      </div>
      <p class="mt-5 text-xs leading-relaxed text-ink-500">
        Estimation avec un rendement de charge de 90 %. La recharge ralentit au-delà de 80 %, et la puissance réelle dépend
        de votre abonnement, de l'installation et de la température.
      </p>
    </div>
  </div>
</template>
