<script setup lang="ts">
import { telHref } from '~/data/business'

const { trackCall } = useTracking()
</script>

<template>
  <div class="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink-950/95 p-3 backdrop-blur lg:hidden" style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom))">
    <div class="grid grid-cols-2 gap-2">
      <a :href="telHref" class="btn btn-primary !py-3" @click="trackCall('mobile_bar')">
        <Icon name="lucide:phone" class="size-4" /> Appeler
      </a>
      <AnchorLink to="/#contact" class="btn btn-ghost !py-3">
        <Icon name="lucide:file-text" class="size-4" /> Devis gratuit
      </AnchorLink>
    </div>
  </div>
</template>
