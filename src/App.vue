<script setup lang="ts">
import MainHeader from './components/MainHeader.vue'
import SectionGallery from './components/SectionGallery.vue'
import HomeDescription from './components/HomeDescription.vue'
import HeroImage from './components/HeroImage.vue'
</script>

<template>
  <MainHeader />
  <main class="min-h-screen bg-white">
    <HeroImage />
    <HomeDescription />
    <SectionGallery />
  </main>
</template>

<style scoped></style>
