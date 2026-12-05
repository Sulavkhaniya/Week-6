# Skycast – Multi-Page Weather App

React app with client-side routing, live weather data and persistent settings.

## API choice
Open-Meteo (https://open-meteo.com/), a free REST API. It needs no API key and
supports direct browser requests, so no setup is required.

## Environment variables
None required.

## Local setup
```bash
git clone <your-repo-url>
cd weather-app
npm install
npm run dev     # http://localhost:5173
```

## Features
- Routes: `/` (dashboard), `/about`, `/contact` with a shared Navbar
- Weather fetched on mount and on every city change
- Theme (light/dark), unit (°C/°F) and last city saved in Local Storage