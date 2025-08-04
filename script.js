const apiKey = "22aaf1c5284f1d49b997df7c5fdf346a";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const Search = document.querySelector(".search input");
  const button = document.querySelector(".search button");
  const weatherIcon = document.querySelector(".img-icon");
  const WeatherImage = {
    Clear: "images/clear.png",
    Rain: "images/rain.png",
    Snow: "images/snow.png",
    Drizzle: "images/drizle.png",
    Mist: "images/mist.png",
    Clouds: "images/clouds.png"
  };

async function ChechWeather(Search) {
  const response = await fetch(apiUrl + Search + `&appid=${apiKey}`);
  var data = await response.json();
  console.log(data);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".weather-detail").innerHTML = data.weather[0].main;
  document.querySelector(".Humidity").innerHTML = data.main.humidity + " %";
  document.querySelector(".Wind").innerHTML = data.wind.speed + " km/h";

  const Cuaca = data.weather[0].main;

  if (WeatherImage[Cuaca]) {
      weatherIcon.src = WeatherImage[Cuaca];
  }
}

button.addEventListener("click", () => {
  ChechWeather(Search.value);
})



