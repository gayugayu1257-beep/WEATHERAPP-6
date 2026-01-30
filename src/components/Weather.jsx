import { useState } from "react";
import { fakeWeatherData } from "../data/fakeWeather";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false);

  const fetchWeather = () => {
    const data = fakeWeatherData[city.toLowerCase()];

    if (!data) {
      setError("❌ City not found");
      setWeather(null);
      return;
    }

    setError("");
    setWeather(data);
  };

  return (
    <div className={`weather-card ${dark ? "dark" : ""} ${weather?.bg}`}>
      <div className="top-bar">
        <h1>🌦️ Weather App</h1>
        <button className="toggle" onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>
      </div>

      <div className="search-box">
        <input
          placeholder="Enter city (Chennai, London...)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-info">
          <div className="icon">{weather.icon}</div>
          <h2>{weather.city}</h2>
          <p>🌡️ {weather.temp}°C</p>
          <p>💧 {weather.humidity}%</p>
          <p>{weather.condition}</p>
        </div>
      )}
    </div>
  );
}
