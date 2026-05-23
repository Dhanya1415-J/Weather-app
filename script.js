const button = document.querySelector("button");

const input = document.querySelector("input");

const locationText =
document.getElementById("location-text");

const temperature =
document.getElementById("temperature");

/* WEATHER DATA */

const weatherData = {

    ooty: {
        temp: 18,
        weather: "cold"
    },

    chennai: {
        temp: 38,
        weather: "sunny"
    },

    mumbai: {
        temp: 29,
        weather: "rain"
    },

    bangalore: {
        temp: 24,
        weather: "cloudy"
    },

    delhi: {
        temp: 35,
        weather: "sunny"
    },

    hyderabad: {
        temp: 32,
        weather: "cloudy"
    },

    kerala: {
        temp: 26,
        weather: "rain"
    },

    madurai: {
        temp: 37,
        weather: "sunny"
    }

};

/* WEATHER BACKGROUNDS */

const weatherBackgrounds = {

    sunny:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",

    rain:
    "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0",

    cloudy:
    "https://images.unsplash.com/photo-1499346030926-9a72daac6c63",

    cold:
    "https://images.unsplash.com/photo-1534088568595-a066f410bcda",

    default:
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9"

};

/* WEATHER ICONS */

const weatherIcons = {

    sunny: "☀️",

    rain: "🌧️",

    cloudy: "☁️",

    cold: "❄️",

    default: "🌤️"

};

/* BUTTON CLICK */

button.addEventListener("click", ()=>{

    const city =
    input.value.trim().toLowerCase();

    if(city === ""){

        alert("Please enter city");

        return;
    }

    /* UPDATE LOCATION */

    locationText.innerText =
    city.charAt(0).toUpperCase() +
    city.slice(1) + ", IN";

    let temp;
    let weatherType;

    /* CHECK CITY */

    if(weatherData[city]){

        temp = weatherData[city].temp;

        weatherType =
        weatherData[city].weather;

    }

    else{

        /* RANDOM TEMP */

        temp =
        Math.floor(Math.random() * 10) + 25;

        /* RANDOM WEATHER */

        const randomWeather = [

            "sunny",
            "rain",
            "cloudy",
            "cold"

        ];

        weatherType =
        randomWeather[
        Math.floor(
        Math.random() *
        randomWeather.length
        )];

    }

    /* UPDATE TEMPERATURE */

    temperature.innerText =
    weatherIcons[weatherType] +
    " " +
    temp + "°C";

    /* CHANGE BACKGROUND */

    document.body.style.backgroundImage =
    `url('${weatherBackgrounds[weatherType]}')`;

    /* CLEAR INPUT */

    input.value = "";

});

/* ENTER KEY SUPPORT */

input.addEventListener("keypress", (event)=>{

    if(event.key === "Enter"){

        button.click();

    }

});