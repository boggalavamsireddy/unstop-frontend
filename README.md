# Flowbit AOI Creation – Assignment

## How to Run
1. npm install
2. npm run dev
3. npx playwright test

## Tech Stack
- React
- TypeScript
- Vite
- Tailwind CSS
- Playwright
- Leaflet (React Leaflet)

## Map Library Choice
I used Leaflet + React Leaflet because it is simple, easy with React, has good support, and works well with WMS maps.  
Other options: MapLibre, OpenLayers, react-map-gl.

## Architecture
- App.tsx → Page layout  
- Sidebar.tsx → AOI options and inputs  
- AoiMap.tsx → Map + WMS layer  
- tests/ → Playwright tests

## Performance
For many points/polygons:
- Use clustering
- Simplify polygons
- Debounce map events
- Lazy load layers
- Load only visible data

## Testing
Used Playwright.  
Tests:
1. App loads + map visible  
2. User can type in input  

## Tradeoffs
- Simple state (no Redux)
- Limited AOI logic because of time
- Focused on clean UI + working map

## Production Ready Ideas
- Add environment variables
- Add error boundaries
- Add logging (Sentry)
- Add CI for tests
- Add accessibility

## Time Spent
- Setup: 1 hour
- Map + UI: 3 hours
- Tests: 1 hour
- README + Video: 1 hour

## Data Model (ER)
AOI:
- id
- label
- lat
- lon
- type (point/polygon)

## API
Frontend route:
- GET / → loads the app

WMS API:
https://www.wms.nrw.de/geobasis/wms_nw_dop

## Demo Video
https://drive.google.com/file/d/1jZO7Taph8Xk-EzRQvkRvap0yuEVID39m/view?usp=sharing&t=33
