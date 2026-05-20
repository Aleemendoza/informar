"use client";

import { useEffect, useMemo, useState } from "react";
import { getWeatherVisual } from "../../lib/weather";

type WeatherSnapshot = {
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
  weatherLabel: string;
  maxTemperature: number;
  minTemperature: number;
};

type ForecastDay = {
  date: string;
  weatherCode: number;
  maxTemperature: number;
  minTemperature: number;
};

type WeatherState = {
  snapshot: WeatherSnapshot | null;
  forecast: ForecastDay[];
};

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-24.1858&longitude=-65.2995&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America/Argentina/Jujuy&forecast_days=5";

const weatherCodeMap: Record<number, string> = {
  0: "Despejado",
  1: "Mayormente despejado",
  2: "Algo nublado",
  3: "Cubierto",
  45: "Neblina",
  48: "Neblina",
  51: "Llovizna leve",
  53: "Llovizna",
  55: "Llovizna intensa",
  61: "Lluvia leve",
  63: "Lluvia moderada",
  65: "Lluvia intensa",
  71: "Nieve leve",
  73: "Nieve",
  75: "Nevada",
  80: "Chaparrones",
  81: "Chaparrones",
  82: "Chaparrones fuertes",
  95: "Tormentas",
  96: "Tormentas",
  99: "Tormentas fuertes"
};

function roundValue(value: number | undefined) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return 0;
  }

  return Math.round(value);
}

function formatClock(date: Date) {
  return new Intl.DateTimeFormat("es-AR", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "America/Argentina/Jujuy"
  }).format(date);
}

function formatDayLabel(date: string) {
  return new Intl.DateTimeFormat("es-AR", {
    weekday: "short",
    timeZone: "America/Argentina/Jujuy"
  })
    .format(new Date(`${date}T12:00:00`))
    .replace(".", "")
    .toUpperCase();
}

export function WeatherRibbon() {
  const [isOpen, setIsOpen] = useState(false);
  const [clock, setClock] = useState(() => formatClock(new Date()));
  const [weather, setWeather] = useState<WeatherState>({ snapshot: null, forecast: [] });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(formatClock(new Date()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;

    const loadWeather = async () => {
      try {
        const response = await fetch(WEATHER_URL, { cache: "no-store" });

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        const current = data.current;
        const daily = data.daily;

        if (!active || !current || !daily?.time?.length) {
          return;
        }

        const snapshot: WeatherSnapshot = {
          temperature: roundValue(current.temperature_2m),
          apparentTemperature: roundValue(current.apparent_temperature),
          windSpeed: roundValue(current.wind_speed_10m),
          precipitation: roundValue(current.precipitation),
          weatherCode: Number(current.weather_code ?? 0),
          weatherLabel: weatherCodeMap[Number(current.weather_code ?? 0)] ?? "Variable",
          maxTemperature: roundValue(daily.temperature_2m_max?.[0]),
          minTemperature: roundValue(daily.temperature_2m_min?.[0])
        };

        const forecast: ForecastDay[] = daily.time.map((date: string, index: number) => ({
          date,
          weatherCode: Number(daily.weather_code?.[index] ?? 0),
          maxTemperature: roundValue(daily.temperature_2m_max?.[index]),
          minTemperature: roundValue(daily.temperature_2m_min?.[index])
        }));

        setWeather({ snapshot, forecast });
      } catch {}
    };

    void loadWeather();
    const refresh = window.setInterval(loadWeather, 1800000);

    return () => {
      active = false;
      window.clearInterval(refresh);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const snapshot = weather.snapshot;
  const visual = useMemo(() => (snapshot ? getWeatherVisual(snapshot.weatherCode) : null), [snapshot]);

  if (!snapshot || !visual) {
    return null;
  }

  return (
    <div className={isOpen ? "weather-ribbon weather-ribbon--open" : "weather-ribbon"}>
      <button
        type="button"
        className="weather-ribbon__trigger"
        aria-expanded={isOpen}
        aria-label="Abrir clima en vivo"
        onClick={() => setIsOpen((value) => !value)}
      >
        <span className={`weather-ribbon__icon ${visual.accentClass}`} aria-hidden="true">
          {visual.symbol}
        </span>
        <span className="weather-ribbon__summaryline">
          <strong>{snapshot.temperature}°</strong>
          <small>{snapshot.weatherLabel}</small>
        </span>
        <span className="weather-ribbon__clock">
          <span className="weather-ribbon__live-dot" aria-hidden="true" />
          <span>{clock}</span>
        </span>
      </button>

      <div className={isOpen ? "weather-ribbon__panel weather-ribbon__panel--open" : "weather-ribbon__panel"}>
        <div className="weather-ribbon__panel-header">
          <div>
            <p className="weather-ribbon__eyebrow">Clima en vivo</p>
            <h3>Jujuy ahora</h3>
          </div>
          <button type="button" className="weather-ribbon__close" aria-label="Cerrar clima" onClick={() => setIsOpen(false)}>
            ×
          </button>
        </div>

        <div className="weather-ribbon__panel-summary">
          <div className="weather-ribbon__panel-main">
            <span className={`weather-ribbon__hero-icon ${visual.accentClass}`} aria-hidden="true">
              {visual.symbol}
            </span>
            <div>
              <strong>{snapshot.temperature}°</strong>
              <p>{snapshot.weatherLabel}</p>
            </div>
          </div>

          <div className="weather-ribbon__panel-stats">
            <span>Sensacion {snapshot.apparentTemperature}°</span>
            <span>Viento {snapshot.windSpeed} km/h</span>
            <span>Max {snapshot.maxTemperature}°</span>
            <span>Min {snapshot.minTemperature}°</span>
          </div>
        </div>

        <div className="weather-ribbon__forecast">
          {weather.forecast.slice(0, 5).map((day) => {
            const forecastVisual = getWeatherVisual(day.weatherCode);

            return (
              <article key={day.date} className="weather-ribbon__forecast-item">
                <span className="weather-ribbon__forecast-day">{formatDayLabel(day.date)}</span>
                <span className={`weather-ribbon__forecast-icon ${forecastVisual.accentClass}`} aria-hidden="true">
                  {forecastVisual.symbol}
                </span>
                <strong>{day.maxTemperature}°</strong>
                <small>{day.minTemperature}°</small>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
