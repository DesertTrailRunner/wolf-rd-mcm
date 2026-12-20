<template>
  <header class="mx-auto max-w-6xl px-4 pt-12 pb-6">
    <!-- Optional subtle label (status / neighborhood) -->
    <p class="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
      For Sale · Mid Century Modern
    </p>

    <!-- Main heading: the property address -->
    <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 class="font-serif text-4xl font-light tracking-tight text-neutral-900 sm:text-5xl">
          29523 Wolf Rd
        </h1>
        <p class="mt-1 text-lg text-neutral-600">
          Bay Village, OH 44140
        </p>
      </div>

      <!-- Price & quick specs (separate from <h1> for clean SEO) -->
      <div class="md:text-right">
        <p class="text-2xl font-medium tracking-tight text-neutral-900 sm:text-3xl">
          $1,200,000
        </p>
        <p class="mt-1 text-sm text-neutral-600">
          3 Beds · 2.5 Baths · 2,300 Sq Ft
        </p>
      </div>
    </div>
  </header>
</template>