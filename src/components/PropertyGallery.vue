<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import PhotoSwipeLightbox from 'photoswipe/lightbox'
import 'photoswipe/style.css'

const props = defineProps({
  photos: {
    type: Array,
    required: true,
    // Expected shape: [{ src, width, height, title, caption }]
  },
})

const galleryRef = ref(null)
let lightbox = null

onMounted(() => {
  lightbox = new PhotoSwipeLightbox({
    gallery: galleryRef.value,
    children: 'a.pswp-item',
    pswpModule: () => import('photoswipe'),
    padding: { top: 24, bottom: 80, left: 24, right: 24 },
  })

  // Inject the title + caption into the PhotoSwipe fullscreen view
  lightbox.on('uiRegister', () => {
    lightbox.pswp.ui.registerElement({
      name: 'custom-caption',
      order: 9,
      isButton: false,
      appendTo: 'root',
      html: '',
      onInit: (el, pswp) => {
        lightbox.pswp.on('change', () => {
          const currSlideEl = pswp.currSlide.data.element
          const captionEl = currSlideEl?.closest('figure')?.querySelector('figcaption')
          el.innerHTML = captionEl ? captionEl.innerHTML : ''
        })
      },
    })
  })

  lightbox.init()
})

onUnmounted(() => {
  if (lightbox) {
    lightbox.destroy()
    lightbox = null
  }
})
</script>

<template>
  <div ref="galleryRef" class="mx-auto max-w-6xl space-y-12 px-4 py-8">
    <figure
      v-for="(photo, index) in photos"
      :key="index"
      class="group"
    >
      <a
        :href="photo.src"
        :data-pswp-width="photo.width"
        :data-pswp-height="photo.height"
        class="pswp-item block overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          :src="photo.src"
          :alt="photo.title"
          loading="lazy"
          class="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      </a>

      <figcaption class="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <span class="text-base font-medium tracking-tight text-neutral-900">
          {{ photo.title }}
        </span>
        <span class="text-sm text-neutral-600">
          {{ photo.caption }}
        </span>
      </figcaption>
    </figure>
  </div>
</template>

<style>
/* Style the fullscreen PhotoSwipe caption bar */
.pswp__custom-caption {
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(6px);
  color: #fff;
  font-size: 0.95rem;
  max-width: 720px;
  padding: 10px 18px;
  border-radius: 8px;
  position: absolute;
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  text-align: center;
}
.pswp__custom-caption .text-neutral-900,
.pswp__custom-caption .text-neutral-600 {
  color: #fff;
}
</style>