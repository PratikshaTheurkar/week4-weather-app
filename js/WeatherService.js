class WeatherService {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = "https://api.openweathermap.org/data/2.5";
        this.cache = new Map();
        this.cacheDuration = 10 * 60 * 1000; // 10 minutes
    }

    // ---------------- CACHE HELPERS ----------------
    getFromCache(key) {
        const cached = this.cache.get(key);
        if (cached && (Date.now() - cached.timestamp < this.cacheDuration)) {
            return cached.data;
        }
        this.cache.delete(key);
        return null;
    }

    saveToCache(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        });
    }

    clearCache() {
        this.cache.clear();
    }

    // ---------------- GET CURRENT WEATHER ----------------
    async getCurrentWeather(city) {
        const cacheKey = `current_${city}`;
        const cached = this.getFromCache(cacheKey);
        if (cached) return cached;

        try {
            const response = await fetch(
                `${this.baseUrl}/weather?q=${city}&units=metric&appid=${this.apiKey}`
            );

            if (!response.ok) {
                throw new Error(`City not found or API error: ${response.status}`);
            }

            const data = await response.json();
            this.saveToCache(cacheKey, data);
            return data;
        } catch (error) {
            console.error("Error fetching current weather:", error);
            throw error;
        }
    }

    // ---------------- GET FORECAST ----------------
    async getForecast(city) {
        const cacheKey = `forecast_${city}`;
        const cached = this.getFromCache(cacheKey);
        if (cached) return cached;

        try {
            const response = await fetch(
                `${this.baseUrl}/forecast?q=${city}&units=metric&appid=${this.apiKey}`
            );

            if (!response.ok) {
                throw new Error(`Forecast not found or API error: ${response.status}`);
            }

            const data = await response.json();
            this.saveToCache(cacheKey, data);
            return data;
        } catch (error) {
            console.error("Error fetching forecast:", error);
            throw error;
        }
    }
}
