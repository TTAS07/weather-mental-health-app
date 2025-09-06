const openweatherappAPI = "72702c36640b8d8a9ffb660c325b1af1";

export async function fetchWeatherData(city) {
  try {
    // First get coordinates from city name
    let response = await fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${openweatherappAPI}`
    );
    let data = await response.json();
    if (!data.length) {
      console.error("City Not found");
      return null;
    }
    let lat = data[0]["lat"];
    let lon = data[0]["lon"];

    // Get current weather
    let currentResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${openweatherappAPI}`
    );
    let currentData = await currentResponse.json();
    
    // Get forecast data
    let forecastResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${openweatherappAPI}`
    );
    let forecastData = await forecastResponse.json();
    
    // Extract daily data from the 5-day forecast
    // We take the first forecast of each day
    const dailyData = [];
    const days = {};
    
    forecastData.list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!days[date]) {
        days[date] = true;
        dailyData.push({
          dt: item.dt,
          temp: {
            max: item.main.temp_max,
            min: item.main.temp_min
          },
          weather: item.weather
        });
      }
    });
    
    // Make sure weather array exists before accessing it
    const weatherArray = currentData.weather && currentData.weather.length > 0 
      ? currentData.weather 
      : [{ description: "No data", icon: "01d" }];
    
    // Combine the data
    const combinedData = {
      current: {
        temp: currentData.main?.temp || 0,
        humidity: currentData.main?.humidity || 0,
        wind_speed: currentData.wind?.speed || 0,
        weather: weatherArray
      },
      hourly: forecastData.list?.slice(0, 8).map(item => ({
        dt: item.dt,
        temp: item.main?.temp || 0,
        weather: item.weather && item.weather.length > 0 
          ? item.weather 
          : [{ description: "No data", icon: "01d" }]
      })) || [],
      daily: dailyData,
      name: currentData.name || city
    };
    
    return combinedData;
  } catch (error) {
    console.error(error);
    return null;
  }
}
