<script setup lang="ts">
/**
 * 4 tuiles disposées en losange, comme le logo JE ELEC
 * (haut gris · gauche/droite jaunes · bas gris). Mobile : grille 2×2 classique.
 */
defineProps<{
  items: [Tile, Tile, Tile, Tile]
  /** Courant rétabli (schéma du hero) : le logo s'illumine, tuile par tuile */
  lit?: boolean
}>()

interface Tile { icon: string, title: string, text: string }

// Ordre visuel : haut, gauche, droite, bas (comme le logo)
const tones = ['ink', 'brand', 'brand', 'ink'] as const
</script>

<template>
  <div>
    <!-- Desktop : composition en losange -->
    <div class="relative mx-auto hidden aspect-square w-full max-w-[500px] lg:block">
      <!-- Halo -->
      <div class="pointer-events-none absolute inset-[8%] rounded-full bg-brand-400 blur-[70px] transition-opacity duration-1000" :class="lit ? 'opacity-45' : 'opacity-0'" aria-hidden="true" />
      <ul class="absolute inset-[11%] grid rotate-45 grid-cols-2 gap-4">
        <!-- grille 2×2 pivotée de 45° : cellule haut-gauche → haut, haut-droite → droite, bas-gauche → gauche, bas-droite → bas -->
        <li
          v-for="(idx, cell) in [0, 2, 1, 3]"
          :key="cell"
          class="group relative rounded-[18%] shadow-xl transition-[transform,background-color,box-shadow] duration-500 hover:scale-[1.04]"
          :class="[
            tones[idx] === 'brand' ? 'bg-brand-400 shadow-brand-400/30' : (lit ? 'bg-ink-300 shadow-ink-900/30' : 'bg-ink-500 shadow-ink-900/30'),
            lit && 'scale-[1.03] !shadow-[0_0_45px_rgba(248,185,35,0.65)]',
          ]"
          :style="{ transitionDelay: lit ? `${[0, 1, 1, 2][idx]! * 140}ms` : '0ms' }"
        >
          <div class="absolute inset-0 m-auto flex size-[72%] -rotate-45 flex-col items-center justify-center text-center">
            <Icon :name="items[idx]!.icon" class="size-7 transition-colors duration-500" :class="tones[idx] === 'brand' || lit ? 'text-ink-950' : 'text-white'" />
            <p class="mt-2 font-display text-[15px] leading-tight font-semibold transition-colors duration-500" :class="tones[idx] === 'brand' || lit ? 'text-ink-950' : 'text-white'">
              {{ items[idx]!.title }}
            </p>
            <p class="mt-1 text-xs leading-snug transition-colors duration-500" :class="tones[idx] === 'brand' || lit ? 'text-ink-800' : 'text-ink-100'">
              {{ items[idx]!.text }}
            </p>
          </div>
        </li>
      </ul>
    </div>

    <!-- Mobile / tablette -->
    <ul class="grid gap-4 sm:grid-cols-2 lg:hidden">
      <li v-for="(item, i) in items" :key="item.title" class="flex items-center gap-4 rounded-2xl border border-ink-200 bg-ink-50 p-5">
        <DiamondIcon :icon="item.icon" :tone="tones[i] === 'brand' ? 'brand' : 'ink'" />
        <div>
          <p class="font-display font-semibold text-ink-900">
            {{ item.title }}
          </p>
          <p class="text-sm text-ink-600">
            {{ item.text }}
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>
