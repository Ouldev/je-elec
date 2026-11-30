<script setup lang="ts">
const { title = 'JE ELEC', description = 'Électricien à Givet et dans la Pointe des Ardennes', tag = 'Électricité générale' } = defineProps<{
  title?: string
  description?: string
  tag?: string
}>()
</script>

<template>
  <div class="flex h-full w-full flex-col justify-between p-[72px]" style="background-color: #121315; font-family: Outfit">
    <div class="flex items-center">
      <div class="flex text-[40px] font-bold" style="color: #ffffff">
        <span>JE</span><span class="ml-3" style="color: #f8b923">ELEC</span>
      </div>
      <div class="ml-6 flex rounded-full px-5 py-2 text-[22px]" style="background-color: rgba(248,185,35,0.15); color: #f8b923">
        {{ tag }}
      </div>
    </div>
    <div class="flex flex-col">
      <div class="text-[68px] leading-[1.08] font-bold" style="color: #ffffff">
        {{ title }}
      </div>
      <div class="mt-6 text-[30px]" style="color: #b0b2b7">
        {{ description }}
      </div>
    </div>
    <div class="flex items-center justify-between text-[26px]" style="color: #d5d6d9">
      <div class="flex">06 71 76 87 79 · Devis gratuit</div>
      <div class="flex" style="color: #f8b923">je-elec.fr</div>
    </div>
  </div>
</template>
