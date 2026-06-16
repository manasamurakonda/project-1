import {useState} from "react";
import "./App.css";
function App(){
  const [searchText , setSearchText] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const [loading,setLoading] = useState(false);
  async function fetchData(){
    if(searchText == "")
      return;
    setLoading(true);
    setWeatherData(null);
    const response = await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${searchText}&appid=${apiKey}&units=metric` );
    const data = await response.json();
    setWeatherData(data);
    setLoading(false);
  }
  return (
    <div className="container">
      <div className="header">
        <h1 className="heading">Weather App</h1>
      </div>
      <div className="searchArea">
        <input onChange={(e)=>{
          setSearchText(e.target.value);
        }} onKeyDown={(e)=>{
          if(e.key == "Enter")
           fetchData(); 
        }} placeholder="type place name" value={searchText} />
        <button onClick = {fetchData}>submit</button>
      </div>
      <div className="loading">
        {loading && (
          <p>loading...</p>
        )}
      </div>
      <div>
        {weatherData!=null && (
          ((weatherData.cod)!=404) ?
            (<div className="card">
              <div className="icon">
                <h2>{weatherData.name}</h2>
                <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} alt="weather icon" />
              </div>
              <h1>{weatherData.main.temp} ℃</h1>
              <p>weather : {weatherData.weather[0].description}</p>
              <p>wind speed : {weatherData.wind.speed}</p>
              <p>country: {weatherData.sys.country}</p>
              <p>feels like: {weatherData.main.feels_like}</p>
              <p>ground level: {weatherData.main.grnd_level}</p>
              <p>humidity: {weatherData.main.humidity}</p>
              <p>pressure: {weatherData.main.pressure}</p>
              <p>sea level: {weatherData.main.sea_level}</p>
              <p>max temperature: {weatherData.main.temp_max}</p>
              <p>min temperature: {weatherData.main.temp_min}</p>
            </div>) : (
              <p>invalid place name</p>
            )
        )}
        </div>
    </div>
  );
}

export default App;