const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-button");
const cityName = document.getElementById("city-name");
const countryCode = document.getElementById("country-code");
const icon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const pressure = document.getElementById("pressure");
const searchForm = document.getElementById("search-form");
const apiKey = "bc4ddfb204a04f79b95170253263011";

async function getWeather() {
    var weatherResault = await (
        await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityInput.value}`)
    ).json();
    console.log(weatherResault.current.condition);

    setInfo(weatherResault);
}

function setInfo(data) {
    cityName.innerHTML = data.location.name;
    countryCode.innerHTML = data.location.country;
    temperature.innerHTML = `
    ${data.current.temp_c}
    <span class="temp-unit">°C</span>
`;
    feelsLike.innerHTML = data.current.feelslike_c + " °C";
    humidity.innerHTML = data.current.humidity + " %";
    windSpeed.innerHTML = data.current.wind_kph + " km/h";
    pressure.innerHTML = data.current.pressure_mb + " hPa";
    icon.src = "https:" + data.current.condition.icon;
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    getWeather();
});
