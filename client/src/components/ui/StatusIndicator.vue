<script setup lang="ts">
import type { VehicleStatus } from '@/types'

defineProps<{
  status: VehicleStatus
}>()

const dotClass: Record<VehicleStatus, string> = {
  online: 'bg-green-500',
  offline: 'bg-gray-400',
  archived: 'bg-amber-500',
}
</script>

<template>
  <span class="inline-flex items-center gap-1.5 text-sm text-gray-600">
    <span class="size-2 rounded-full" :class="dotClass[status]"></span>
    {{ status }}
  </span>
</template>
