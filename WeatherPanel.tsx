import { useState, useEffect } from 'react';
import { CloudRain, Droplets, Wind, Eye, Sunrise, Sunset, MapPin, Navigation, Cloud, Sun, CloudSnow, CloudLightning } from 'lucide-react';

interface WeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    rain: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    weather_code: number;
    visibility: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    precipitation_probability_max: number[];
    weather_code: number[];
    sunrise: string[];
    sunset: string[];
  };
}

function getWeatherDescription(code: number): string {
  const codes: Record<number, string> = {
    0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
    45: 'Foggy', 48: 'Depositing Rime Fog', 51: 'Light Drizzle', 53: 'Moderate Drizzle', 55: 'Dense Drizzle',
    61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain',
    71: 'Slight Snow', 73: 'Moderate Snow', 75: 'Heavy Snow',
    80: 'Slight Rain Showers', 81: 'Moderate Rain Showers', 82: 'Violent Rain Showers',
    95: 'Thunderstorm', 96: 'Thunderstorm with Hail', 99: 'Thunderstorm with Heavy Hail',
  };
  return codes[code] || 'Unknown';
}

function getWeatherIcon(code: number) {
  if (code <= 1) return Sun;
  if (code <= 3) return Cloud;
  if (code <= 48) return Cloud;
  if (code <= 67) return CloudRain;
  if (code <= 77) return CloudSnow;
  if (code <= 82) return CloudRain;
  if (code <= 99) return CloudLightning;
  return Cloud;
}

function getWindDirection(degrees: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(degrees / 45) % 8];
}

interface WeatherPanelProps {
  city: string;
}

export default function WeatherPanel({ city }: WeatherPanelProps) {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cityName, setCityName] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        // Geocode the city
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
          setError('City not found. Try a different city name.');
          setLoading(false);
          return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];
        setCityName(`${name}, ${country}`);

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,wind_speed_10m,wind_direction_10m,weather_code,visibility&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code,sunrise,sunset&hourly=temperature_2m,precipitation_probability&timezone=auto&forecast_days=7`;
        const res = await fetch(weatherUrl);
        const data = await res.json();

        setWeather(data);
      } catch (err) {
        setError('Failed to fetch weather data. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded-lg w-48" />
          <div className="h-24 bg-gray-200 rounded-xl" />
          <div className="grid grid-cols-3 gap-3">
            <div className="h-20 bg-gray-200 rounded-xl" />
            <div className="h-20 bg-gray-200 rounded-xl" />
            <div className="h-20 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="text-center py-8">
          <CloudLightning className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">{error}</p>
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const { current, daily } = weather;
  const CurrentIcon = getWeatherIcon(current.weather_code);
  const rainRisk = current.precipitation > 20 ? 'high' : current.precipitation > 10 ? 'moderate' : 'low';
  const rainRiskColor = rainRisk === 'high' ? 'text-red-600 bg-red-50 border-red-300' : rainRisk === 'moderate' ? 'text-yellow-600 bg-yellow-50 border-yellow-300' : 'text-green-600 bg-green-50 border-green-300';
  const rainRiskLabel = rainRisk === 'high' ? 'High Rainfall Risk' : rainRisk === 'moderate' ? 'Moderate Rainfall Risk' : 'Low Rainfall Risk';

  // Current conditions available in the current object

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/80">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{cityName || city}</span>
          </div>
          <Navigation className="w-4 h-4 text-blue-200" />
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div className="flex items-center gap-4">
            <CurrentIcon className="w-16 h-16 text-yellow-300" />
            <div>
              <p className="text-5xl font-bold text-white">{Math.round(current.temperature_2m)}°C</p>
              <p className="text-blue-100 mt-1">{getWeatherDescription(current.weather_code)}</p>
              <p className="text-blue-200 text-sm">Feels like {Math.round(current.apparent_temperature)}°C</p>
            </div>
          </div>
          <div className={`px-3 py-1.5 rounded-full border text-xs font-bold ${rainRiskColor}`}>
            {rainRiskLabel}
          </div>
        </div>
      </div>

      {/* Weather Details */}
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: Droplets, label: 'Humidity', value: `${current.relative_humidity_2m}%`, color: 'text-blue-600 bg-blue-50' },
            { icon: CloudRain, label: 'Precipitation', value: `${current.precipitation}mm`, color: 'text-cyan-600 bg-cyan-50' },
            { icon: Wind, label: 'Wind', value: `${Math.round(current.wind_speed_10m)} km/h ${getWindDirection(current.wind_direction_10m)}`, color: 'text-teal-600 bg-teal-50' },
            { icon: Eye, label: 'Visibility', value: `${(current.visibility / 1000).toFixed(1)} km`, color: 'text-indigo-600 bg-indigo-50' },
          ].map((item, i) => (
            <div key={i} className={`rounded-xl p-3 ${item.color}`}>
              <item.icon className="w-5 h-5 mb-1 opacity-70" />
              <p className="text-xs opacity-70">{item.label}</p>
              <p className="font-bold text-sm">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Sunrise/Sunset */}
        <div className="mt-4 flex items-center justify-around bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <Sunrise className="w-5 h-5 text-amber-500" />
            <div>
              <p className="text-xs text-gray-500">Sunrise</p>
              <p className="text-sm font-bold text-gray-800">{daily.sunrise[0]?.slice(11, 16) || '--:--'}</p>
            </div>
          </div>
          <div className="w-px h-8 bg-orange-200" />
          <div className="flex items-center gap-2">
            <Sunset className="w-5 h-5 text-orange-500" />
            <div>
              <p className="text-xs text-gray-500">Sunset</p>
              <p className="text-sm font-bold text-gray-800">{daily.sunset[0]?.slice(11, 16) || '--:--'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Forecast */}
      <div className="px-4 pb-4">
        <h3 className="text-sm font-bold text-gray-700 mb-3">7-Day Forecast</h3>
        <div className="space-y-2">
          {daily.time.slice(0, 7).map((day, i) => {
            const ForecastIcon = getWeatherIcon(daily.weather_code[i]);
            const precipRisk = daily.precipitation_sum[i] > 25 ? 'high' : daily.precipitation_sum[i] > 10 ? 'moderate' : 'low';
            const precipColor = precipRisk === 'high' ? 'bg-red-400' : precipRisk === 'moderate' ? 'bg-yellow-400' : 'bg-green-400';
            return (
              <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 min-w-[120px]">
                  <ForecastIcon className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {i === 0 ? 'Today' : new Date(day + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <p className="text-xs text-gray-400">{getWeatherDescription(daily.weather_code[i])}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs text-blue-500">
                    <CloudRain className="w-3 h-3" />
                    <span>{daily.precipitation_sum[i]}mm</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-bold">
                    <span className="text-gray-800">{Math.round(daily.temperature_2m_max[i])}°</span>
                    <span className="text-gray-400">/</span>
                    <span className="text-gray-400">{Math.round(daily.temperature_2m_min[i])}°</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${precipColor}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
