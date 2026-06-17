import vehiclePlatforms from '../data/vehiclePlatforms.json';
import type { VehiclePlatform } from '../types';

export function findAll(): VehiclePlatform[] {
  return vehiclePlatforms as VehiclePlatform[];
}
