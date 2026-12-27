<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { galleryCategories } from '../images'
import PropertyGallery from './PropertyGallery.vue';

const categoryNames = Object.keys(galleryCategories)
</script>
<template>
  <nav aria-label="Choose an area" class="mx-auto max-w-6xl px-4 py-6">
    <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      <li v-for="categoryName in categoryNames" :key="categoryName">
        <RouterLink
          :to="{ name: 'area', params: { name: categoryName } }"
          class="flex min-h-11 items-center justify-center rounded-lg border border-neutral-300
                 bg-white px-4 py-3 text-center font-medium text-neutral-800
                 transition hover:border-neutral-900 hover:bg-neutral-50
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900
                 [&.router-link-active]:border-neutral-900
                 [&.router-link-active]:bg-neutral-900
                 [&.router-link-active]:text-white"
        >
        {{ categoryName }}
        </RouterLink>
      </li>
    </ul>
  </nav>

  <RouterView />
</template>