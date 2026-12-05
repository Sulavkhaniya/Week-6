// Open-Meteo: free REST API, no API key required.
const BASE_URL = "https://api.open-meteo.com/v1/forecast";

const CONDITIONS = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Rime fog",
  51: "Light drizzle", 53: "Drizzle", 55: "Dense drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain",
  71: "Light snow", 73: "Snow", 75: "Heavy snow",
  80: "Rain showers", 81: "Heavy showers", 82: "Violent showers",
  95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Severe thunderstorm with hail",
};

export async function fetchWeather({ lat, lon }, signal) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,relative_humidity_2m,weather_code",
    timezone: "auto",
  });

  const res = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!res.ok) throw new Error(`Weather service returned ${res.status}`);

  const data = await res.json();
  const c = data.current;
  return {
    temperatureC: c.temperature_2m,
    humidity: c.relative_humidity_2m,
    condition: CONDITIONS[c.weather_code] ?? "Unknown",
    updatedAt: c.time,
  };
}