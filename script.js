const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-button");
const cityName = document.getElementById("city-name");
const countryCode = document.getElementById("country-code");
const icon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("weather-description");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const pressure = document.getElementById("pressure");
const searchForm = document.getElementById("search-form");
const apiKey = "bc4ddfb204a04f79b95170253263011";

async function getWeather() {
    var weatherResault = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityInput.value}`,
    );
    var jsonResault = await weatherResault.json();
    console.log(jsonResault);
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    getWeather();
});
