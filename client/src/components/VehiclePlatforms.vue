<script setup lang="ts">
import { useVehiclePlatforms } from '@/composition/use-vehicle-platforms'
import Card from '@/components/ui/Card.vue'

const { vehiclePlatforms, loading, error } = useVehiclePlatforms()
</script>

<template>
  <section>
    <h2 class="text-lg font-semibold text-gray-900 mb-4">Available Platforms</h2>
    <div v-if="loading" class="text-sm text-gray-500">Loading…</div>
    <div v-else-if="error" class="text-sm text-red-700 bg-red-50 p-3 rounded">{{ error }}</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Card
        v-for="platform in vehiclePlatforms"
        :key="platform.id"
        :title="platform.name"
        :subtitle="platform.manufacturer"
      >
        <div class="text-sm text-gray-600">{{ platform.type }}</div>
      </Card>
    </div>
  </section>
</template>
