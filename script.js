const weatherData = {
    chennai: {
        temp: "32°C",
        condition: "Sunny",
        humidity: "70%"
    },
    mumbai: {
        temp: "30°C",
        condition: "Cloudy",
        humidity: "80%"
    },
    delhi: {
        temp: "28°C",
        condition: "Cloudy",
        humidity: "65%"
    },
    kerala: {
        temp: "22°C",
        condition: "Rainy",
        humidity: "60%"
    },
    karnata: {
        temp: "33°C",
        condition: "Sunny",
        humidity: "50%"
    },
};

function getWeather() {
    const cityInput = document.getElementById("cityInput").value.toLowerCase();
    const error = document.getElementById("error");
    const resultBox = document.getElementById("weatherResult");

    if (weatherData[cityInput]) {
        const data = weatherData[cityInput];

        document.getElementById("cityName").innerText = cityInput.toUpperCase();
        document.getElementById("temperature").innerText = "Temperature: " + data.temp;
        document.getElementById("condition").innerText = "Condition: " + data.condition;
        document.getElementById("humidity").innerText = "Humidity: " + data.humidity;

        resultBox.style.display = "block";
        error.innerText = "";

        localStorage.setItem("lastCity", cityInput);

    } else {
        error.innerText = "City not found!";
        resultBox.style.display = "none";
    }
}

window.onload = function () {
    const lastCity = localStorage.getItem("lastCity");

    if (lastCity && weatherData[lastCity]) {
        document.getElementById("cityInput").value = lastCity;
        getWeather();
    }
};