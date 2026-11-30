<script setup lang="ts">
import { business, mailHref, telHref } from '~/data/business'
import { services } from '~/data/services'

const props = defineProps<{ defaultService?: string, defaultMessage?: string }>()

const { public: { web3formsKey } } = useRuntimeConfig()
const { trackLead, trackCall } = useTracking()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  city: '',
  service: '',
  message: '',
  consent: false,
  botcheck: false,
})

// Site statique : la query n'existe qu'au client → préremplissage après hydratation.
function prefill() {
  if (props.defaultService)
    form.service = props.defaultService
  if (props.defaultMessage)
    form.message = props.defaultMessage
}
onMounted(prefill)
watch(() => [props.defaultService, props.defaultMessage], prefill)

const consentError = ref(false)
const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')

const mailtoFallback = computed(() => {
  const body = [
    `Nom : ${form.name}`,
    `Téléphone : ${form.phone}`,
    `E-mail : ${form.email}`,
    `Commune : ${form.city}`,
    `Prestation : ${form.service}`,
    '',
    form.message,
  ].join('\n')
  return `${mailHref}?subject=${encodeURIComponent(`Demande de devis – ${form.service || 'JE ELEC'}`)}&body=${encodeURIComponent(body)}`
})

async function submit() {
  if (form.botcheck)
    return
  consentError.value = !form.consent
  if (consentError.value)
    return
  // Sans clé Web3Forms configurée : on ouvre le client mail pré-rempli.
  if (!web3formsKey) {
    window.location.href = mailtoFallback.value
    trackLead(form.service)
    return
  }
  status.value = 'sending'
  try {
    const res = await $fetch<{ success: boolean }>('https://api.web3forms.com/submit', {
      method: 'POST',
      body: {
        access_key: web3formsKey,
        subject: `Nouvelle demande de devis – ${form.service || 'site je-elec.fr'}`,
        from_name: 'Site je-elec.fr',
        name: form.name,
        phone: form.phone,
        email: form.email,
        replyto: form.email,
        commune: form.city,
        prestation: form.service,
        message: form.message,
      },
    })
    if (!res.success)
      throw new Error('Web3Forms error')
    status.value = 'success'
    trackLead(form.service)
  }
  catch {
    status.value = 'error'
  }
}

const field = 'mt-1.5 block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-400/30 focus:outline-none'
const label = 'text-sm font-medium text-ink-800'
</script>

<template>
  <div class="rounded-3xl border border-ink-200 bg-white p-6 shadow-sm sm:p-8">
    <div v-if="status === 'success'" class="py-10 text-center" role="status">
      <Icon name="lucide:circle-check" class="mx-auto size-14 text-green-600" />
      <p class="mt-4 font-display text-2xl font-semibold text-ink-900">
        Merci, votre demande est envoyée !
      </p>
      <p class="mt-2 text-ink-600">
        Jordan vous recontacte au plus vite. Pour une urgence, appelez directement le
        <a :href="telHref" class="font-semibold text-ink-900 underline" @click="trackCall('form_success')">{{ business.phone.display }}</a>.
      </p>
    </div>

    <form v-else class="grid gap-5 sm:grid-cols-2" @submit.prevent="submit">
      <div>
        <label for="cf-name" :class="label">Nom et prénom *</label>
        <input id="cf-name" v-model.trim="form.name" :class="field" type="text" name="name" autocomplete="name" required>
      </div>
      <div>
        <label for="cf-phone" :class="label">Téléphone *</label>
        <input id="cf-phone" v-model.trim="form.phone" :class="field" type="tel" name="phone" autocomplete="tel" inputmode="tel" required>
      </div>
      <div>
        <label for="cf-email" :class="label">E-mail *</label>
        <input id="cf-email" v-model.trim="form.email" :class="field" type="email" name="email" autocomplete="email" required>
      </div>
      <div>
        <label for="cf-city" :class="label">Commune *</label>
        <input id="cf-city" v-model.trim="form.city" :class="field" type="text" name="city" autocomplete="address-level2" placeholder="Givet, Fumay…" required>
      </div>
      <div class="sm:col-span-2">
        <label id="cf-service-label" :class="label">Type de travaux</label>
        <SelectRoot v-model="form.service" name="service">
          <SelectTrigger
            aria-labelledby="cf-service-label"
            :class="[field, 'flex items-center justify-between gap-2 text-left data-[placeholder]:text-ink-400']"
          >
            <SelectValue placeholder="Choisir une prestation" />
            <Icon name="lucide:chevron-down" class="size-4 shrink-0 text-ink-500" />
          </SelectTrigger>
          <SelectPortal>
            <SelectContent
              position="popper"
              :side-offset="6"
              class="z-[90] max-h-[min(var(--reka-select-content-available-height),22rem)] w-[var(--reka-select-trigger-width)] overflow-hidden rounded-xl border border-ink-200 bg-white shadow-xl data-[state=open]:animate-pop-in"
            >
              <SelectViewport class="p-1.5">
                <SelectItem
                  v-for="opt in [...services.map(s => ({ value: s.name, icon: s.icon })), { value: 'Autre', icon: 'lucide:circle-help' }]"
                  :key="opt.value"
                  :value="opt.value"
                  class="relative flex cursor-pointer items-center gap-3 rounded-lg py-2.5 pr-9 pl-3 text-sm text-ink-800 outline-none select-none data-[highlighted]:bg-brand-50 data-[state=checked]:font-semibold"
                >
                  <Icon :name="opt.icon" class="size-4 text-brand-500" />
                  <SelectItemText>{{ opt.value }}</SelectItemText>
                  <SelectItemIndicator class="absolute right-3">
                    <Icon name="lucide:check" class="size-4 text-brand-600" />
                  </SelectItemIndicator>
                </SelectItem>
              </SelectViewport>
            </SelectContent>
          </SelectPortal>
        </SelectRoot>
      </div>
      <div class="sm:col-span-2">
        <label for="cf-message" :class="label">Votre projet *</label>
        <textarea id="cf-message" v-model.trim="form.message" :class="field" name="message" rows="5" required placeholder="Décrivez vos travaux ou votre panne…" />
      </div>

      <!-- Honeypot anti-spam -->
      <input v-model="form.botcheck" type="checkbox" name="botcheck" class="hidden" tabindex="-1" autocomplete="off">

      <div class="flex items-start gap-3 text-sm text-ink-600 sm:col-span-2">
        <CheckboxRoot
          id="cf-consent"
          v-model="form.consent"
          name="consent"
          required
          class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border border-ink-300 bg-white data-[state=checked]:border-brand-500 data-[state=checked]:bg-brand-400"
        >
          <CheckboxIndicator>
            <Icon name="lucide:check" class="size-3.5 text-ink-950" />
          </CheckboxIndicator>
        </CheckboxRoot>
        <label for="cf-consent" :class="{ 'text-red-600': consentError }">J'accepte que mes données soient utilisées pour être recontacté au sujet de ma demande. <NuxtLink to="/confidentialite" class="underline">Politique de confidentialité</NuxtLink></label>
      </div>

      <div class="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" class="btn btn-primary" :disabled="status === 'sending'">
          <Icon :name="status === 'sending' ? 'lucide:loader-circle' : 'lucide:send'" class="size-4" :class="{ 'animate-spin': status === 'sending' }" />
          Envoyer ma demande
        </button>
        <p v-if="status === 'error'" class="text-sm text-red-600" role="alert">
          L'envoi a échoué. Appelez le {{ business.phone.display }} ou écrivez à {{ business.email }}.
        </p>
      </div>
    </form>
  </div>
</template>
