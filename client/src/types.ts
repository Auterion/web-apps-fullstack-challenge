export type VehicleType = 'VTOL' | 'Quadcopter' | 'Fixed-wing'
export type VehicleStatus = 'online' | 'offline' | 'archived'

export interface VehiclePlatform {
  id: number
  name: string
  manufacturer: string
  type: VehicleType
}
