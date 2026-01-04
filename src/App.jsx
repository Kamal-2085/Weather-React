import React from "react";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { WiStrongWind } from "react-icons/wi";
import axios from "axios";
const App = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [temperature, setTemperature] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [windSpeed, setWindSpeed] = useState(0);
  const [city, setCity] = useState("");
  const [weatherIcon, setWeatherIcon] = useState("01d");
  const API_KEY = "257c16cd4d1ea18798ab4a7e3d1dbc81"
  const fetchWeather = async () => {
    if (!search) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=${API_KEY}`
      );
      console.log(res.data); // <-- weather data
      if(res.data.cod===200){
        setTemperature(res.data.main.temp);
        setHumidity(res.data.main.humidity);
        setWindSpeed(res.data.wind.speed);
        setCity(res.data.name);
        setWeatherIcon(res.data.weather[0].icon);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setCity("Not Found");
      setHumidity(0);
      setTemperature(0);
      setWindSpeed(0);
      setWeatherIcon("01d");
    }
    setLoading(false);
  };

  return <>
    <div className="flex flex-col justify-center items-center h-screen bg-green-950 text-white">
      <div className="flex items-center bg-white rounded-full px-4 py-2 mb-6 w-80 shadow-lg">
        <input type="text" placeholder="Enter Your City Name" className="flex-1 text-black outline-none px-2" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e)=>{if(e.key === "Enter"){fetchWeather();}}} />
        <FaSearch className="text-gray-500 cursor-pointer" onClick={fetchWeather} />
      </div>
      <img src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`} alt="" className="w-20 h-20 mb-4" />
      <h1 className="text-4xl font-bold mb-1">{
        loading?"Loading...":temperature!==0?`${Math.round(temperature)}°C`:"--"
        }</h1>
      <h2 className="text-2xl mt-2 font-semibold">{city?city:"type to check temperature"}</h2>
      <div className="w-full max-w-md mt-7 flex flex-col md:flex-row items-center justify-between md:items-start">
        <div className="flex flex-col items-center">
          <WiHumidity className="text-3xl" />
          <span className="text-lg font-medium">{humidity?`${humidity}%`:"--"}</span>
          <p className="text-sm">Humidity</p>
        </div>
        <div className="flex flex-col items-center">
          <WiStrongWind className="text-3xl" />
          <span className="text-lg font-medium">{windSpeed?`${windSpeed}km/h`:"--"}</span>
          <p className="text-sm">Wind Speed</p>
        </div>
      </div>
    </div>
  </>;
};
export default App;
