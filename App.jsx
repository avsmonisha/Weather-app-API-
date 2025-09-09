import React, { useState } from 'react';
import axios from 'axios';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import { IoMdSearch } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";


const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const api_key = "f9e789b033bc4618839131357252607";
  const api_url = "http://api.weatherapi.com/v1";

  const fetchData = async (query) => {
    try {
      const response = await axios.get(
        `${api_url}/forecast.json?key=${api_key}&q=${query}&days=7&aqi=no&alerts=no`
      );
      setWeatherData(response.data);
      setError('');
    } catch (err) {
      setError("There was an error or the city was not found");
      setWeatherData(null);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const query = `${latitude},${longitude}`;
          fetchData(query);
        },
        (error) => {
          setError(error.message);
        }
      );
    } else {
      setError("Geolocation is not supported");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      fetchData(city);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center">
      <div className="bg-gray-700 shadow-lg mt-10 p-4 rounded w-[900px] ">
        <div className="flex">
          <div className="flex border rounded items-center px-2 py-2 w-full">
            <IoMdSearch className="h-5 w-5" />
            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyUp={handleKeyPress}
              className="pl-2 border-none text-white focus:outline-none w-full"
            />
          </div>
          <button
            onClick={getCurrentLocation}
            className="px-4 py-2 bg-gray-900 text-white ml-2 rounded hover:bg-black"
          >
            <FaLocationDot className="w-5 h-5" />
          </button>
        </div>

        {error && <p className="text-red-500 text-center mt-4">{error}</p>}

        {weatherData && (
          <div className="my-4 text-center">
            <h2 className="text-xl font-semibold">{weatherData.location.name}</h2>
            <img
              src={weatherData.current.condition.icon}
              alt="weather icon"
              className="mx-auto h-40"
            />
            <p className="text-lg font-semibold">{Math.round(weatherData.current.temp_c)}°C</p>
            <p className="text-sm capitalize font-semibold">{weatherData.current.condition.text}</p>

            {/* Hourly Forecast for next 6 hours */}
            <HourlyForecast hourlyData={weatherData.forecast.forecastday[0].hour} />

            {/* Daily Forecast for 7 days */}
            <DailyForecast dailyData={weatherData.forecast.forecastday} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
