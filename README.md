# Fleet Management Challenge

A short Vue 3 + TypeScript / Node + Express coding challenge.

## Challenge


### Step 1 — Display the vehicles list

The `GET /api/vehicles` endpoint exists. Build the frontend: a `useVehicles` composable that fetches the list, and a `Vehicles` section that renders the vehicles as cards. Follow the pattern set by `useVehiclePlatforms` / `VehiclePlatforms`.

### Step 2 — Toggle vehicle status

Operators need to take a vehicle offline (e.g. for maintenance) and bring it back online when ready. Add this capability:

- Each vehicle card has a way to toggle its status between `online` and `offline`.
- The change persists on the server — implement the missing endpoint.
- The model layer (`vehicleModel.update`) is already provided.

UX details (loading state, error handling, optimistic update vs. refetch) are your call.

### Step 3 — (stretch) Filter vehicles by platform

Make the Available Platforms cards clickable so clicking one filters the vehicle list to that platform. Clicking the active card again deselects. Client-side filtering is fine.

## Quick start

```bash
npm run install:all
npm run dev
```

- API: http://localhost:3001
- Web: http://localhost:5173

## Endpoints

- `GET /api/vehicles` — returns the seeded vehicles
- `GET /api/vehicle-platforms` — returns the seeded vehicle platforms

## Layout

```
.
├── server/                       # Node + Express + TS API
│   └── src/
│       ├── index.ts              # app + route mounts
│       ├── types.ts              # Vehicle, VehiclePlatform, enums
│       ├── controllers/          # HTTP handlers
│       │   ├── vehicleController.ts
│       │   └── vehiclePlatformController.ts
│       ├── services/             # business logic
│       │   ├── vehicleService.ts
│       │   └── vehiclePlatformService.ts
│       ├── models/               # data access (vehicleModel.update is pre-built)
│       │   ├── vehicleModel.ts
│       │   └── vehiclePlatformModel.ts
│       └── data/                 # seeded JSON
│           ├── vehicles.json
│           └── vehiclePlatforms.json
└── client/                       # Vue 3 + Vite + TS + Tailwind 4
    └── src/
        ├── App.vue
        ├── main.ts
        ├── style.css             # @import "tailwindcss";
        ├── types.ts
        ├── composition/          # fetch composables (suite-style)
        │   └── use-vehicle-platforms.ts
        └── components/
            ├── VehiclePlatforms.vue
            └── ui/               # reusable UI primitives
                ├── Card.vue
                └── StatusIndicator.vue
```

## Conventions

- **Server layering**: `controller → service → model → data`. Each HTTP route mounts a controller; controllers call services; services call models; models read the JSON.
- **Client layering**: section component → composable → fetch. Composables (`composition/use-*.ts`) return reactive refs; components render them.
- **Tailwind 4**, no config file. Utility classes inline; no `@apply`.
- **Vite dev proxy**: `/api/*` → `http://localhost:3001`, so the client uses relative URLs.
