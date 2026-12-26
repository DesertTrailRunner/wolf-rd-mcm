<script setup lang="ts">
import MainHeader from './components/MainHeader.vue'
import PropertyGallery from './components/PropertyGallery.vue'
import HomeDescription from './components/HomeDescription.vue'
import HeroImage from './components/HeroImage.vue'

import { listingPhotos } from './images'

</script>

<template>
  <MainHeader />
  <main class="min-h-screen bg-white">
    <HeroImage />
    <HomeDescription />
    <PropertyGallery :photos="listingPhotos" />
  </main>
</template>

<style scoped></style>
