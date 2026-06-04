const apiKey = "9fcfa9fc89088dfd4c9f0df5dbc96d8c";

//const apiKey = "YOUR_API_KEY";

async function getWeather(cityName = null){

const city =
cityName ||
document.getElementById("cityInput").value;

if(!city){
alert("Enter city name");
return;
}

try{

const weatherRes = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

const weatherData =
await weatherRes.json();

if(weatherData.cod != 200){
alert(weatherData.message);
return;
}

updateBackground(
weatherData.weather[0].main
);

renderWeather(weatherData);

loadForecast(city);

}
catch(error){
console.log(error);
}

}

function renderWeather(data){

document.getElementById(
"weatherContainer"
).innerHTML = `

<div class="weather-card glass">

<div class="city">
${data.name}, ${data.sys.country}
</div>

<img
src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png">

<div class="temp">
${Math.round(data.main.temp)}°C
</div>

<p>
${data.weather[0].description}
</p>

<div class="details">

<div class="box">
<i class="fa-solid fa-droplet"></i>
<h3>${data.main.humidity}%</h3>
<p>Humidity</p>
</div>

<div class="box">
<i class="fa-solid fa-wind"></i>
<h3>${data.wind.speed}</h3>
<p>Wind</p>
</div>

<div class="box">
<i class="fa-solid fa-temperature-half"></i>
<h3>${Math.round(data.main.feels_like)}°C</h3>
<p>Feels Like</p>
</div>

<div class="box">
<i class="fa-solid fa-gauge"></i>
<h3>${data.main.pressure}</h3>
<p>Pressure</p>
</div>

</div>

<div class="forecast">

<h2>5-Day Forecast</h2>

<div
class="forecast-grid"
id="forecastGrid">
</div>

</div>

</div>
`;
}

async function loadForecast(city){

const response = await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
);

const data = await response.json();

const forecastGrid =
document.getElementById("forecastGrid");

forecastGrid.innerHTML = "";

const daily =
data.list.filter(item =>
item.dt_txt.includes("12:00:00")
);

daily.slice(0,5).forEach(day=>{

forecastGrid.innerHTML += `

<div class="forecast-card">

<h3>
${new Date(day.dt_txt)
.toLocaleDateString(
'en-US',
{weekday:'short'}
)}
</h3>

<img
src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

<h2>
${Math.round(day.main.temp)}°C
</h2>

<p>
${day.weather[0].main}
</p>

</div>

`;
});

}

function updateBackground(weather){

document.body.className="";

const hour =
new Date().getHours();

const isNight =
hour >= 18 || hour <= 5;

document.querySelector(".stars")
.style.display="none";

document.querySelector(".moon")
.style.display="none";

if(isNight){

document.body.classList.add("night");

document.querySelector(".stars")
.style.display="block";

document.querySelector(".moon")
.style.display="block";

return;
}

weather = weather.toLowerCase();

if(weather.includes("clear")){
document.body.classList.add("sunny");
}
else if(weather.includes("rain")){
document.body.classList.add("rainy");
}
else if(weather.includes("cloud")){
document.body.classList.add("cloudy");
}
else if(weather.includes("snow")){
document.body.classList.add("snow");
}
else if(weather.includes("thunder")){
document.body.classList.add("thunder");
}
else{
document.body.classList.add("default");
}

}

function startVoiceSearch(){

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

const recognition =
new SpeechRecognition();

recognition.start();

recognition.onresult = function(event){

const city =
event.results[0][0].transcript;

document.getElementById(
"cityInput"
).value = city;

getWeather(city);

};
}

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle(
"dark-mode"
);

});

document
.getElementById("locationBtn")
.addEventListener("click",()=>{

navigator.geolocation.getCurrentPosition(
async(position)=>{

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
);

const data =
await response.json();

updateBackground(
data.weather[0].main
);

renderWeather(data);

loadForecast(data.name);

}
);

});