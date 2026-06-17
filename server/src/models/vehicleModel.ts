import vehiclesData from '../data/vehicles.json';
import type { Vehicle, VehicleStatus } from '../types';

const vehicles: Vehicle[] = vehiclesData as Vehicle[];

export function findAll(): Vehicle[] {
  return vehicles;
}

export function update(id: number, status: VehicleStatus): Vehicle | null {
  const vehicle = vehicles.find(v => v.id === id);
  if (!vehicle) return null;
  vehicle.status = status;
  return vehicle;
}
