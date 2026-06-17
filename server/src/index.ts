import express from 'express';
import cors from 'cors';
import * as vehicleController from './controllers/vehicleController';
import * as vehiclePlatformController from './controllers/vehiclePlatformController';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/vehicles', vehicleController.getVehicles);
app.get('/api/vehicle-platforms', vehiclePlatformController.getVehiclePlatforms);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
