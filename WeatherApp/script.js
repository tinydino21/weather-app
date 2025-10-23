async function getWeather() {
const city = document.getElementById("city").value.trim();
const result = document.getElementById("result");
if(!city) {
    result.innerHTML = "Please enter your city ";
    return;
}
result.innerHTML = "fetching the data &#8987";

try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geodata=await geoRes.json();
    if(!geodata.results || geodata.results.length===0) {
        result.innerHTML="city not found";
        return;
    }
    const {latitude, longitude, name, country} = geodata.results[0];
    const weatherRes= await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weatherRes.json();
    const weather= weatherData.current_weather;
    result.innerHTML=`<div class="city-name">
         <h1 class="country"><b>${name}, ${country}</b></h1>
       </div> 

        <div class="details">
       <div class="timeSpeed">
          <p class="time"> ${weather.time} </p>   
        <p class ="wind-speed"> wind ${weather.windspeed}km/h</p>
       </div>
       <img src="cloud.png" alt="cloud image" width="100px">
         <p class="temperature">${weather.temperature}00&#176 </p>
        </div>`;

   
}
catch(error){
    result.innerHTML="somthing went wrong!";
    console.error(error);
}

}

/* 
<h1 class="country"><b>${name}, ${country} </b></h1><br>
    <p class="temperature">Temperature: ${weather.temperature}C </p><br>
   <p class ="wind-speed"> wind Speed: ${weather.windspeed}km/hr</p> <br>
   <p class="time"> time: ${weather.time}</p>
   */