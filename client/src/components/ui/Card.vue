<script setup lang="ts">
defineProps<{
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <div class="rounded-lg border border-gray-200 bg-white p-6">
    <div v-if="title || subtitle" class="mb-4">
      <h3 v-if="title" class="text-base font-semibold text-gray-900">
        {{ title }}
      </h3>
      <p v-if="subtitle" class="text-sm text-gray-500 mt-0.5">
        {{ subtitle }}
      </p>
    </div>
    <slot />
  </div>
</template>
