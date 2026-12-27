<script setup lang="ts">
import { computed } from 'vue'
import PropertyGallery from './PropertyGallery.vue'
import { galleryCategories } from '../images'

const props = defineProps<{ category: string }>()

const photos = computed(
  () => Object.entries(galleryCategories).find(([category]) => category === props.category)?.[1],
)
</script>

<template>
  <PropertyGallery v-if="photos" :photos="photos" />
  <p v-else role="status" class="mx-auto max-w-6xl px-4 py-8 text-neutral-700">
    Photo category not found.
  </p>
</template>
