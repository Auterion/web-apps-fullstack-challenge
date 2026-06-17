import * as vehiclePlatformModel from '../models/vehiclePlatformModel';
import type { VehiclePlatform } from '../types';

export function findAll(): VehiclePlatform[] {
  return vehiclePlatformModel.findAll();
}
