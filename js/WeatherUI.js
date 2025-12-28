class WeatherUI {
    constructor() {
        this.currentWeather = document.getElementById("currentWeather");
        this.forecast = document.getElementById("forecast");
        this.currentUnit = "C"; // Default unit
    }

    /* ---------------- ICON MAPPING ---------------- */
    getWeatherIcon(main) {
        switch (main.toLowerCase()) {
            case "clear": return "assets/icons/sunny.png";
            case "clouds": return "assets/icons/cloudy.png";
            case "rain":
            case "drizzle": return "assets/icons/rain.png";
            case "snow": return "assets/icons/snow.png";
            case "thunderstorm": return "assets/icons/thunder.png";
            case "mist":
            case "fog":
            case "haze":
            case "smoke": return "assets/icons/fog.png";
            default: return "assets/icons/cloudy.png";
        }
    }

    /* ---------------- TEMPERATURE CONVERSION ---------------- */
    convertTemp(temp) {
        if (this.currentUnit === "C") return temp;
        return (temp * 9/5) + 32; // Celsius → Fahrenheit
    }

    toggleUnit() {
        this.currentUnit = this.currentUnit === "C" ? "F" : "C";
        // After toggling, you need to re-render weather
    }

    /* ---------------- LOADING & ERROR ---------------- */
    showLoading() {
        this.currentWeather.innerHTML = "⏳ Loading weather...";
        this.forecast.innerHTML = "";
    }

    showError(msg) {
        this.currentWeather.innerHTML = `❌ ${msg}`;
        this.forecast.innerHTML = "";
    }

    /* ---------------- DISPLAY CURRENT WEATHER ---------------- */
    displayCurrentWeather(data) {
        const temp = this.convertTemp(data.main.temp);
        const iconPath = this.getWeatherIcon(data.weather[0].main);

        this.currentWeather.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <div class="weather-icon">
                <img src="${iconPath}" alt="${data.weather[0].description}">
            </div>
            <p>🌡️ ${temp.toFixed(2)}°${this.currentUnit}</p>
            <p>☁️ ${data.weather[0].description}</p>
            <p>💧 ${data.main.humidity}%</p>
            <p>💨 ${data.wind.speed} m/s</p>
        `;
    }

    /* ---------------- DISPLAY FORECAST ---------------- */
    displayForecast(data) {
        this.forecast.innerHTML = "<h3>5-Day Forecast</h3>";
        for (let i = 0; i < data.list.length; i += 8) { // Every 8th item = 24 hours
            const item = data.list[i];
            const temp = this.convertTemp(item.main.temp);
            const icon = this.getWeatherIcon(item.weather[0].main);
            const day = new Date(item.dt * 1000)
                .toLocaleDateString("en-US", { weekday: "short" });

            this.forecast.innerHTML += `
                <div class="forecast-day">
                    <strong>${day}</strong>
                    <img src="${icon}" alt="${item.weather[0].description}">
                    <span>${temp.toFixed(2)}°${this.currentUnit}</span>
                </div>
            `;
        }
    }
}
