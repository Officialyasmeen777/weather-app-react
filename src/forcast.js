import React, { useState, useEffect } from "react";
import axios from "axios";
import apiKeys from "./apiKeys";
import ReactAnimatedWeather from "react-animated-weather";

function Forcast(props) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);

  const defaults = {
    color: "White",
    size: 80,
    animate: true,
  };

  //  Fetch weather data by city
  const search = (city) => {
    const searchCity = city !== "[object Object]" ? city : query;
    if (!searchCity) return;

    axios
      .get(`${apiKeys.base}weather?q=${searchCity}&units=metric&APPID=${apiKeys.key}`)
      .then((response) => {
        setWeather(response.data);
        setQuery("");
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setWeather(null);
        setError({ message: "City Not Found", query: query });
      });
  };

  // Load default city on first render
  useEffect(() => {
    search("Delhi");
  }, []);

  return (
    <div className="forcast">
      <div className="forcast-icon">
        <ReactAnimatedWeather
          icon={props.icon}
          color={defaults.color}
          size={defaults.size}
          animate={defaults.animate}
        />
      </div>

      <div className="today-weather">
        <h3>{props.weather}</h3>

        {/*  Search Box */}
        <div className="search-box">
          <input
            type="text"
            className="search-bar"
            placeholder="Search any city"
            onChange={(e) => setQuery(e.target.value)}
            value={query}
            onKeyDown={(e) => e.key === "Enter" && search(query)} // Enter se bhi search ho
          />
          <div className="img-box">
            <img
              src="https://images.avishkaar.cc/workflow/newhp/search-white.png"
              alt="search"
              style={{ cursor: "pointer" }}
              onClick={() => search(query)}
            />
          </div>
        </div>

        {/*  Weather Data Display */}
        <ul>
          {weather ? (
            <div>
              <li className="cityHead">
                <p>
                  {weather.name}, {weather.sys.country}
                </p>
                <img
                  className="temp"
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt="icon"
                />
              </li>

              <li>
                Temperature{" "}
                <span className="temp">
                  {Math.round(weather.main.temp)}°C ({weather.weather[0].main})
                </span>
              </li>

              <li>
                Humidity{" "}
                <span className="temp">
                  {weather.main.humidity}%
                </span>
              </li>

              <li>
                Visibility{" "}
                <span className="temp">
                  {Math.round(weather.visibility / 1000)} km
                </span>
              </li>

              <li>
                Wind Speed{" "}
                <span className="temp">
                  {Math.round(weather.wind.speed)} km/h
                </span>
              </li>
            </div>
          ) : (
            error && (
              <li style={{ color: "red" }}>
                 {error.query} {error.message}
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}

export default Forcast;
