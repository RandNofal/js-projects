const cityInput = document.getElementById("input");
const search = document.getElementById("search");
const result = document.getElementById("result");
const message = document.getElementById("message");
const emptyElement = document.getElementById("empty");
const cityElement = document.getElementById("city");
const iconElement = document.getElementById("icon");
const temperatureElement = document.getElementById("temperature");
const descriptionElement = document.getElementById("description");
const windValue = document.getElementById("valueWind");
const humidityValue = document.getElementById("valueHumidity");
search.addEventListener("click", getWeather);
const weatherLookup = {
    0: { description: "Clear sky/Sunny", icon: "☀️" },

    1: { description: "Cloudy", icon: "☁️" },
    2: { description: "Cloudy", icon: "☁️" },
    3: { description: "Cloudy", icon: "☁️" },

    61: { description: "Rainy", icon: "🌧️" },
    63: { description: "Rainy", icon: "🌧️" },
    65: { description: "Rainy", icon: "🌧️" },
    80: { description: "Rainy", icon: "🌧️" },
    81: { description: "Rainy", icon: "🌧️" },

    71: { description: "Snow", icon: "❄️" },
    73: { description: "Snow", icon: "❄️" },
    75: { description: "Snow", icon: "❄️" },
    77: { description: "Snow", icon: "❄️" },
    85: { description: "Snow", icon: "❄️" },
    86: { description: "Snow", icon: "❄️" }
};
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});


function getWeather() {
    if (search.disabled) {
        return;
    }
    search.disabled = true;
    let cityName = cityInput.value.trim();
    result.classList.add("hidden");
    message.textContent = "";
    message.classList.remove("red");
    if (cityName === "") {
        message.textContent = "Please enter a city";
        cityInput.value = "";
        search.disabled = false;
        return;
    }
    message.textContent = "Loading...";
    emptyElement.classList.add("hidden");
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`)

        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.results === undefined) {
                cityInput.value = "";
                throw new Error("City not found");
            }
            cityName = data.results[0].name;
            return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`)
        })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            message.textContent = "";
            cityInput.value = "";
            result.classList.remove("hidden");
            cityElement.textContent = cityName;
            temperatureElement.textContent = data.current.temperature_2m + data.current_units.temperature_2m;
            windValue.textContent = data.current.wind_speed_10m + data.current_units.wind_speed_10m;
            humidityValue.textContent = data.current.relative_humidity_2m + data.current_units.relative_humidity_2m;
            const weatherCode = data.current.weather_code;
            const weather = weatherLookup[weatherCode] || {
                description: "Unknown weather",
                icon: "🌡️"
            };

            descriptionElement.textContent = weather.description;
            iconElement.textContent = weather.icon;
        })
        .catch(function (error) {
            if (error.message === "City not found") {
                message.classList.add("red");
                message.textContent = error.message;
            }
            else {
                message.textContent = "Something went wrong, check your connection";
            }
        })
        .finally(function () {
            search.disabled = false;
        });

}



