<script setup lang="ts">
import MainHeader from './components/MainHeader.vue'
import PropertyGallery from './components/PropertyGallery.vue'

const listingPhotos = [
  {
    src: 'images/front-at-dusk.jpg',
    width: 2400,
    height: 1500,
    title: 'Front of home',
    caption: 'Caption...',
  },
  {
    src: 'images/west-side-angle.jpg',
    width: 2400,
    height: 1500,
    title: '',
    caption: 'Caption...',
  },
]
</script>

<template>
  <MainHeader />
  <main class="min-h-screen bg-white">
    <PropertyGallery :photos="listingPhotos" />
  </main>
</template>

<style scoped></style>
