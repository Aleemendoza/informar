export type JujuyWeatherSnapshot = {
  currentTime: string;
  currentLabel: string;
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
  weatherLabel: string;
  maxTemperature: number;
  minTemperature: number;
};

export type JujuyForecastDay = {
  date: string;
  weatherCode: number;
  weatherLabel: string;
  maxTemperature: number;
  minTemperature: number;
};

export type WeatherVisual = {
  symbol: string;
  accentClass: string;
};

const JUJUY_COORDINATES = {
  latitude: -24.1858,
  longitude: -65.2995
};

const weatherCodeMap: Record<number, string> = {
  0: "Cielo despejado",
  1: "Mayormente despejado",
  2: "Algo nublado",
  3: "Cubierto",
  45: "Neblina",
  48: "Neblina con escarcha",
  51: "Llovizna leve",
  53: "Llovizna",
  55: "Llovizna intensa",
  61: "Lluvia leve",
  63: "Lluvia moderada",
  65: "Lluvia intensa",
  71: "Nieve leve",
  73: "Nieve",
  75: "Nevada intensa",
  80: "Chaparrones leves",
  81: "Chaparrones",
  82: "Chaparrones intensos",
  95: "Tormentas",
  96: "Tormentas con granizo",
  99: "Tormentas fuertes"
};

function roundValue(value: number | undefined) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return 0;
  }

  return Math.round(value);
}

export function getWeatherVisual(weatherCode: number): WeatherVisual {
  if (weatherCode === 0 || weatherCode === 1) {
    return { symbol: "☀", accentClass: "weather-icon--sunny" };
  }

  if (weatherCode === 2 || weatherCode === 3 || weatherCode === 45 || weatherCode === 48) {
    return { symbol: "☁", accentClass: "weather-icon--cloudy" };
  }

  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode)) {
    return { symbol: "☂", accentClass: "weather-icon--rain" };
  }

  if ([71, 73, 75].includes(weatherCode)) {
    return { symbol: "❄", accentClass: "weather-icon--snow" };
  }

  if ([95, 96, 99].includes(weatherCode)) {
    return { symbol: "⚡", accentClass: "weather-icon--storm" };
  }

  return { symbol: "◌", accentClass: "weather-icon--soft" };
}

export async function getJujuyWeatherSnapshot(): Promise<JujuyWeatherSnapshot | null> {
  const params = new URLSearchParams({
    latitude: String(JUJUY_COORDINATES.latitude),
    longitude: String(JUJUY_COORDINATES.longitude),
    current: "temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
    daily: "temperature_2m_max,temperature_2m_min",
    timezone: "America/Argentina/Jujuy",
    forecast_days: "1"
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
    next: { revalidate: 1800 }
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const current = data.current;
  const daily = data.daily;

  if (!current || !daily) {
    return null;
  }

  const weatherCode = Number(current.weather_code ?? 0);
  const currentTime = String(current.time ?? "");
  const currentDate = currentTime ? new Date(currentTime) : new Date();
  const currentLabel = new Intl.DateTimeFormat("es-AR", {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Argentina/Jujuy"
  }).format(currentDate);

  return {
    currentTime,
    currentLabel,
    temperature: roundValue(current.temperature_2m),
    apparentTemperature: roundValue(current.apparent_temperature),
    windSpeed: roundValue(current.wind_speed_10m),
    precipitation: roundValue(current.precipitation),
    weatherCode,
    weatherLabel: weatherCodeMap[weatherCode] ?? "Condiciones variables",
    maxTemperature: roundValue(daily.temperature_2m_max?.[0]),
    minTemperature: roundValue(daily.temperature_2m_min?.[0])
  };
}

export async function getJujuyForecast(days = 5): Promise<JujuyForecastDay[]> {
  const params = new URLSearchParams({
    latitude: String(JUJUY_COORDINATES.latitude),
    longitude: String(JUJUY_COORDINATES.longitude),
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "America/Argentina/Jujuy",
    forecast_days: String(days)
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
    next: { revalidate: 1800 }
  });

  if (!response.ok) {
    return [];
  }

  const data = await response.json();
  const daily = data.daily;

  if (!daily?.time?.length) {
    return [];
  }

  return daily.time.map((date: string, index: number) => {
    const weatherCode = Number(daily.weather_code?.[index] ?? 0);

    return {
      date,
      weatherCode,
      weatherLabel: weatherCodeMap[weatherCode] ?? "Condiciones variables",
      maxTemperature: roundValue(daily.temperature_2m_max?.[index]),
      minTemperature: roundValue(daily.temperature_2m_min?.[index])
    };
  });
}
