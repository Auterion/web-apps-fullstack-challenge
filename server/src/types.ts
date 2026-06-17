export type VehicleType = 'VTOL' | 'Quadcopter' | 'Fixed-wing';
export type VehicleStatus = 'online' | 'offline' | 'archived';

export interface VehiclePlatform {
  id: number;
  name: string;
  manufacturer: string;
  type: VehicleType;
}

export interface Vehicle {
  id: number;
  name: string;
  platform: string;
  type: VehicleType;
  status: VehicleStatus;
  lastSeen: string;
  serialNumber: string;
}
