const weatherService = new WeatherService(API_KEY);
const weatherUI = new WeatherUI();

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const unitToggle = document.getElementById("unitToggle");

searchBtn.addEventListener("click", fetchWeather);

unitToggle.addEventListener("click", () => {
    weatherUI.toggleUnit();
    unitToggle.textContent =
        weatherUI.currentUnit === "C" ? "Switch to °F" : "Switch to °C";
    fetchWeather();
});

async function fetchWeather() {
    const city = searchInput.value.trim();
    if (!city) return alert("Enter city name");

    weatherUI.showLoading();

    try {
        const current = await weatherService.getCurrentWeather(
            city,
            weatherUI.currentUnit
        );
        weatherUI.displayCurrentWeather(current);

        const forecast = await weatherService.getForecast(city);
        weatherUI.displayForecast(forecast);

        saveCity(city);
    } catch (err) {
        weatherUI.showError(err.message);
    }
}
