import type { Request, Response } from 'express';
import * as vehiclePlatformService from '../services/vehiclePlatformService';

export async function getVehiclePlatforms(_req: Request, res: Response) {
  const vehiclePlatforms = vehiclePlatformService.findAll();
  res.send(vehiclePlatforms);
}
