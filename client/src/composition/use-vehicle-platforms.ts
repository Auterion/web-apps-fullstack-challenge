import { ref, onMounted } from 'vue'
import type { VehiclePlatform } from '@/types'

export function useVehiclePlatforms() {
  const vehiclePlatforms = ref<VehiclePlatform[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  onMounted(async () => {
    try {
      const res = await fetch('/api/vehicle-platforms')
      if (!res.ok) throw new Error(`Failed to fetch vehicle platforms: ${res.status}`)
      vehiclePlatforms.value = await res.json()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
    } finally {
      loading.value = false
    }
  })

  return { vehiclePlatforms, loading, error }
}
