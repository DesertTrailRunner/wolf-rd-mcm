<script setup lang="ts">
import { computed } from 'vue'
import PropertyGallery from './PropertyGallery.vue'
import { galleryCategories } from '../images'

const props = defineProps<{ area: string }>()

const photos = computed(
  () => galleryCategories[props.area]
)
console.log('area:', props.area)
console.log('photos:', photos.value)
</script>

<template>
  <PropertyGallery v-if="photos" :photos="photos" />
  <p v-else role="status" class="mx-auto max-w-6xl px-4 py-8 text-neutral-700">
    Photo area not found.
  </p>
</template>
