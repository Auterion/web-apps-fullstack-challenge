import type { Request, Response } from 'express';
import * as vehicleService from '../services/vehicleService';

export async function getVehicles(_req: Request, res: Response) {
  const vehicles = vehicleService.findAll();
  res.send(vehicles);
}
