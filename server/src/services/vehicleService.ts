import * as vehicleModel from '../models/vehicleModel';
import type { Vehicle } from '../types';

export function findAll(): Vehicle[] {
  return vehicleModel.findAll();
}
