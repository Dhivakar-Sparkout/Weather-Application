const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});


const WEATHERAPI_KEY = "d9bdd153f2654cf499875513250310";
const OPENWEATHER_KEY = "dc8cd99d1098fa5b18f61c78814f062a";


const API1 = (city) => `https://api.weatherapi.com/v1/current.json?key=${WEATHERAPI_KEY}&q=${city}`;
const API2 = (city) => `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_KEY}&units=metric`;

async function fetchWeatherAPI1(city) {
  try {
    const res = await fetch(API1(city));
    if (!res.ok) throw new Error(`WeatherAPI Error: ${res.status}`);
    const data = await res.json();
    return {
      source: "WeatherAPI",
      temperature: data.current.temp_c,
      condition: data.current.condition.text
    };
  } catch (error) {
    console.error(error.message);
    return null;
  }
}


async function fetchWeatherAPI2(city) {
  try {
    const res = await fetch(API2(city));
    if (!res.ok) throw new Error(`OpenWeather Error: ${res.status}`);
    const data = await res.json();
    return {
      source: "OpenWeather",
      temperature: data.main.temp,
      condition: data.weather[0].description
    };
  } catch (error) {
    console.error(error.message);
    return null;
  }
}


async function getWeather(city) {
  console.log("Fetching weather data... ⏳");

  const results = await Promise.allSettled([fetchWeatherAPI1(city), fetchWeatherAPI2(city)]);

  results.forEach((result) => {
    if (result.status === "fulfilled" && result.value !== null) {
      console.log(`\nSource: ${result.value.source}`);
      console.log(`Temperature: ${result.value.temperature}°C`);
      console.log(`Condition: ${result.value.condition}`);
    } else {
      console.log("Failed to fetch from one API.");
    }
  });

  console.log("\nWeather fetch completed ✅");
}


readline.question("Enter city name: ", (city) => {
  if (!city.trim()) {
    console.log("City name cannot be empty!");
    readline.close();
    return;
  }
  getWeather(city.trim());
  readline.close();
});
