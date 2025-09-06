// Import necessary modules and components
import { useState, useEffect } from "react"; // React hooks for state and lifecycle
import { useNavigate, useLocation } from "react-router-dom"; // For navigation and location
import { useMsal } from "@azure/msal-react"; // MSAL hook for authentication
import { FiArrowLeft } from "react-icons/fi"; // Back arrow icon
import { format } from "date-fns"; // Date formatting utility
import WeatherIcon from "./WeatherIcon"; // Weather icon component
import { fetchWeatherData } from "../services/weatherService"; // Weather API service
import { getEvents } from "../services/graphService"; // Microsoft Graph API service
import LoadingScreen from "./LoadingScreen"; // Loading screen component

function DetailView() {
  // State variables for weather, events, and mental health tips
  const [weather, setWeather] = useState(null);
  const [events, setEvents] = useState([]);
  const [mentalHealthTips, setMentalHealthTips] = useState([]);
  const [city, setCity] = useState("London"); // Default city
  const navigate = useNavigate(); // Navigation hook
  const location = useLocation(); // Location hook to access URL parameters
  const { instance, accounts } = useMsal(); // MSAL instance and accounts

  // Extract city from URL parameters when component mounts
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cityParam = params.get('city');
    if (cityParam) {
      setCity(cityParam);
    }
  }, [location]);

  // Fetch data when the component mounts or city changes
  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch weather data for the selected city
        const weatherData = await fetchWeatherData(city);
        if (weatherData) {
          setWeather(weatherData);
          // Generate mental health tips based on weather
          generateMentalHealthTips(weatherData);
        }

        // Fetch calendar events if the user is logged in
        if (accounts && accounts.length > 0) {
          try {
            const calendarEvents = await getEvents(instance);
            setEvents(calendarEvents);
          } catch (error) {
            console.log("Calendar error:", error); // Log calendar errors
          }
        }
      } catch (error) {
        console.error("Error loading data:", error); // Log errors
      }
    };

    loadData();
  }, [instance, accounts, city]); // Include city in dependency array

  // Generate mental health tips based on weather conditions
  const generateMentalHealthTips = (weatherData) => {
    if (!weatherData) return;

    const temp = weatherData.current.temp; // Current temperature
    const weatherCondition = weatherData.current.weather[0].main; // Weather condition
    const tips = [];

    // Add tips based on temperature
    if (temp < 10) {
      tips.push(
        "Cold weather can affect mood. Try to get natural light when possible."
      );
      tips.push("Stay warm and consider light therapy if you're feeling down.");
    } else if (temp > 25) {
      tips.push("Stay hydrated in hot weather to maintain mental clarity.");
      tips.push("Heat can disrupt sleep. Keep your sleeping area cool.");
    } else {
      tips.push(
        "Moderate temperatures are ideal for outdoor activities that boost mood."
      );
      tips.push(
        "Take advantage of pleasant weather with a mindful walk outside."
      );
    }

    // Add tips based on weather conditions
    if (
      weatherCondition.includes("Rain") ||
      weatherCondition.includes("Drizzle")
    ) {
      tips.push(
        "Rainy days can increase feelings of lethargy. Maintain your routine."
      );
      tips.push(
        "Use rainy days for creative indoor activities that boost your mood."
      );
    } else if (weatherCondition.includes("Cloud")) {
      tips.push(
        "Even on cloudy days, outdoor light is beneficial for mental health."
      );
      tips.push(
        "If cloudy weather affects your mood, try bright indoor lighting."
      );
    } else if (
      weatherCondition.includes("Clear") ||
      weatherCondition.includes("Sun")
    ) {
      tips.push(
        "Sunlight boosts vitamin D and serotonin. Enjoy it responsibly."
      );
      tips.push(
        "Morning sunlight exposure can help regulate your sleep cycle."
      );
    }

    // Add general mental health tips
    tips.push(
      "Remember that university support services are available if you need them."
    );
    tips.push(
      "Practice deep breathing exercises to manage stress during busy academic periods."
    );

    setMentalHealthTips(tips); // Update state with tips
  };

  // Show loading screen if weather data is not yet loaded
  if (!weather) return <LoadingScreen />;

  return (
    <div className="detail-view">
      {/* Header with back button and username */}
      <header>
        <button onClick={() => navigate("/")} className="back-button">
          <FiArrowLeft /> Back
        </button>
        <span className="username">{accounts[0]?.name}</span>
      </header>

      <main>
        {/* Weather header with icon, temperature, and location */}
        <div className="weather-header">
          <WeatherIcon code={weather.current.weather[0].icon} size="large" />
          <div className="temperature">{Math.round(weather.current.temp)}°</div>
          <h1>{city.toUpperCase()}</h1>
          {weather.daily && weather.daily[0] && (
            <p>
              Max:{Math.round(weather.daily[0].temp.max)}° Min:
              {Math.round(weather.daily[0].temp.min)}°
            </p>
          )}
        </div>

        {/* Extended forecast section */}
        <section className="extended-forecast">
          <h2>Extended Forecast</h2>
          <div className="daily-forecast-list">
            {weather.daily &&
              weather.daily.map((day, index) => (
                <div key={index} className="daily-forecast-item">
                  <span>{format(new Date(day.dt * 1000), "EEE")}</span>
                  <WeatherIcon
                    code={
                      day.weather && day.weather[0]
                        ? day.weather[0].icon
                        : "01d"
                    }
                  />
                  <div className="temp-range">
                    <span>{Math.round(day.temp.max)}°</span>
                    <span className="min-temp">
                      {Math.round(day.temp.min)}°
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Mental health tips section */}
        <section className="mental-health-tips">
          <h2>Mental Health Tips</h2>
          <div className="tips-list">
            {mentalHealthTips.map((tip, index) => (
              <div key={index} className="tip-item">
                <p>{tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* University schedule section */}
        <section className="schedule-section">
          <h2>Today's University Schedule</h2>
          {events.filter((event) => event.categories?.includes("University"))
            .length > 0 ? (
            events
              .filter((event) => event.categories?.includes("University"))
              .map((event, index) => (
                <div key={index} className="schedule-item">
                  <span>{event.subject}</span>
                  <span>{format(new Date(event.start.dateTime), "HH:mm")}</span>
                </div>
              ))
          ) : (
            <p className="no-events">
              No university events scheduled for today
            </p>
          )}
        </section>

        {/* Recommendations based on weather */}
        <section className="recommendations">
          <h2>Due To Today's Weather</h2>
          <div className="recommendation-list">
            {weather.current.temp > 15 ? (
              <>
                <p>Walk between classes</p>
                <p>Walk to Class</p>
              </>
            ) : (
              <>
                <p>Consider taking the bus</p>
                <p>Bring a jacket</p>
              </>
            )}
          </div>
        </section>

        {/* Calendar section */}
        <section className="calendar-section">
          <h2>Today's Calendar</h2>
          {events.length > 0 ? (
            <div className="calendar-list">
              {events.map((event, index) => (
                <div key={index} className="calendar-item">
                  <span>{event.subject}</span>
                  <span>{format(new Date(event.start.dateTime), "HH:mm")}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-events">No events scheduled for today</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default DetailView; // Export the DetailView component
