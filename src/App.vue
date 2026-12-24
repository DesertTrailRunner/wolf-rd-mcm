<script setup lang="ts">
import MainHeader from './components/MainHeader.vue'
import PropertyGallery from './components/PropertyGallery.vue'

import { listingPhotos } from './images'

</script>

<template>
  <MainHeader />
  <main class="min-h-screen bg-white">
    <PropertyGallery :photos="listingPhotos" />
  </main>
</template>

<style scoped></style>
