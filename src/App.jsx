import { useState, useEffect } from "react";
import "./App.css";
import PropTypes from 'prop-types';
/*image*/
import searchIcon from "./assets/search.png";
import clearIcon from "./assets/clear.png";
import cloudIcon from "./assets/cloud.png";
import rainIcon from "./assets/rain.png";
import snowIcon from "./assets/snow.png";
import drizzleIcon from "./assets/drizzle.png";
import windIcon from "./assets/wind.png";
import humidityIcon from "./assets/humidity.png";

const WeatherDetails = ({icon,temp,city,country,lat,log,humidity,windspeed}) => {
  return (
    <>
      <div className="image">
        <img src={icon} alt="Image" />
      </div>
      <div className="temp">{temp}°C</div>
      <div className="location">{city}</div>
      <div className="country">{country}</div>
      <div className="cord">
        <div>
          <span className="lat">latitude</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="log">longitude</span>
          <span>{log}</span></div>
      </div>
      <div className="data-container">
        <div className="element">
          <img src={humidityIcon} alt="humidity" className="icon"/>
          <div className="data">
            <div className="humidity-percent">{humidity}%</div>
            <div className="text">Humidity</div>
          </div>
        </div>
        <div className="element">
          <img src={windIcon} alt="wind" className="icon"/>
          <div className="data">
            <div className="wind-percent">{windspeed} km/h</div>
            <div className="text">Wind Speed</div>
          </div>
        </div>
      </div>
    </>
  );
};


WeatherDetails.propTypes={
  icon:PropTypes.string.isRequired,
  temp:PropTypes.number.isRequired,
  city:PropTypes.string.isRequired,
  country:PropTypes.string.isRequired,
  lat:PropTypes.number.isRequired,
  log:PropTypes.number.isRequired,
  humidity:PropTypes.number.isRequired,
  windspeed:PropTypes.number.isRequired
};
function App() {
  let api_key="63b816a16a71b6f1a80cb2bb3c5298c2";
  const [text,setText]=useState("London");
  const[icon,setIcon]=useState(snowIcon);
  const[temp,setTemp]=useState(0);
  const[city,setCity]=useState("");
  const[country,setCountry]=useState("");
  const[lat,setLat]=useState(0);
  const[log,setLog]=useState(0);
  const[humidity,setHumidity]=useState(0);
  const[windSpeed,setWindSpeed]= useState(0);
  const[cityNotFound,setCityNotFound]= useState(false);
  const[loading,setLoading]= useState(false);
  const[error,setError]= useState("");
  

  const weatherIconMap={
    "01d":clearIcon,
    "01n":clearIcon,
    "02d":cloudIcon,  
    "02n":cloudIcon,
    "03d":drizzleIcon,
    "03n":drizzleIcon,
    "04d":drizzleIcon,
    "04n":drizzleIcon,
    "09d":rainIcon,
    "09n":rainIcon,
    "10d":rainIcon,
    "10n":rainIcon,
    "13d":snowIcon,
    "13n":snowIcon,
  }

  const search=async()=>{
    setLoading(true);

  let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;

  try{
    let res=await fetch(url);
    let data= await res.json();
    //console.log(data);

    if(data.cod==="404"){
      console.log("City not found");
      setCityNotFound(true); 
      setLoading(false);
      return; 
    }
    setHumidity(data.main.humidity);
    setWindSpeed(data.wind.speed);
    setTemp(Math.round(data.main.temp));
    setCity(data.name);
    setCountry(data.sys.country);
    setLat(data.coord.lat);
    setLog(data.coord.lon);
    const weatherIconCode=data.weather[0].icon;
    setIcon(weatherIconMap[weatherIconCode]||clearIcon);
    setCityNotFound(false);
    setLoading(false);
  }catch(error){
    console.log("An unexpected error occured",error.message);
    setError("An unexpected error occured "+error.message);
  }
  finally{
    setLoading(false);
  }
};


  const handleCity=(e)=>{
    setText(e.target.value);
  };
  const handleKeyDown=(e)=>{
    if(e.key==="Enter"){
      search();
    }
  };

  useEffect(function(){
    search();
  },[]);
  return (
    <>
      <div className="container">
        <div className="input-container">
          <input
            type="text"
            className="cityInput"
            placeholder="Enter City Name"
            onChange={handleCity}
            value={text}
            onKeyDown={handleKeyDown}
          />
          <div className="search-icon" onClick={()=>{search()}}>
            <img src={searchIcon} alt="searchIcon" />
          </div>
        </div>
       {!loading && !cityNotFound && <WeatherDetails icon={icon} temp={temp} city={city} country={country}  lat={lat} log={log} humidity={humidity} windspeed={windSpeed}/>}
        <div className="loading-text">{loading && "Loading..."}</div>
        <div className="not-found-message">{cityNotFound && "City Not Found"}</div>
        
        <div className="error-message">{error&&"An unexpected error occured"}</div>

        <p className="copyright">
          SURYA's <span>Weather Report</span></p>
      </div>
    </>
  );
}

export default App;
