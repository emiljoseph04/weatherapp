import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { FaWind } from "react-icons/fa";
import { FaTint } from "react-icons/fa";

function WeatherCard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = "e7c1aa22eb94a1c2713bcba4e02ce785";

  const citySearch = async () => {
    if (!city) {
      alert("Please enter a city name");
      return;
    }
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404") {
        alert("Entered city not found");
        setWeather(null);
      } else {
        setWeather(data);
        setTimeout(() => {
          setWeather(null);
          setCity("");
        }, 50000);
      }
    } catch (error) {
      alert("Error fetching weather");
      console.log(error);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage:
          "url('https://cdn.pixabay.com/photo/2019/05/19/23/47/clouds-4215608_640.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="card p-4 text-white shadow"
        style={{
          width: "20rem",
          borderRadius: "20px",
          background: "rgba(32, 154, 225, 0.5)",
        }}
      >
        <h4 className="text-center mb-4">WeatherWise</h4>

        <div className="d-flex mb-3">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="form-control me-2 rounded-pill"
            placeholder="Enter City Name...."
          />
          <button
            className="btn btn-light rounded-circle"
            onClick={citySearch}
          >
            <FaSearch />
          </button>
        </div>

        {weather && (
          <div>
            <div className="text-center mb-3">
              <span style={{ fontSize: "4rem" }}>🌤️</span>
            </div>
            <div className="text-center mb-4">
              <h2>{Math.round(weather.main.temp)}°C</h2>
              <h6>{weather.weather[0].description}</h6>
              <h5>{weather.name}</h5>
            </div>
            <div className="d-flex justify-content-between">
              <div className="d-flex align-items-center">
                <FaTint className="me-2" />
                <span>
                  {weather.main.humidity}% <small>Humidity</small>
                </span>
              </div>
              <div className="d-flex align-items-center">
                <FaWind className="me-2" />
                <span>
                  {weather.wind.speed} km/h <small>Wind</small>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherCard;
