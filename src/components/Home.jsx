import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { List, User, Calendar, Info, SignOut } from "phosphor-react";
import { format } from "date-fns";
import WeatherIcon from "./WeatherIcon";
import MentalHealthChecks from "./MentalHealthChecks";
import WeatherChatbot from "./WeatherChatbot";
import "../components/WeatherChatbot.css";
import { fetchWeatherData } from "../services/weatherService";
import { getEvents } from "../services/graphService";
import { authConfig } from "../config/authConfig";
import LoadingScreen from "./LoadingScreen";

// Utility function to extract weather description
function getWeatherDescription(weather) {
  return (
    weather?.current?.weather?.[0]?.description || "Weather data unavailable"
  );
}

// Utility function to extract weather icon code
function getWeatherIcon(weather) {
  return weather?.current?.weather?.[0]?.icon || "01d"; // default to clear day icon
}

function Home() {
  // State variables for weather, forecast, loading, error.
  const [weather, setWeather] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("London"); // City state variable
  const [currentCity, setCurrentCity] = useState("London"); // Current city for API calls
  const [isEditing, setIsEditing] = useState(false);
  const [invalidCity, setInvalidCity] = useState(false);
  const navigate = useNavigate();
  const { instance, accounts } = useMsal();
  const [events, setEvents] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fetch weather and calendar data on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null); // Reset error state
        setInvalidCity(false);
        
        // Validate city input
        if (!currentCity || currentCity.trim() === "") {
          setCurrentCity("London");
          const weatherData = await fetchWeatherData("London");
          if (weatherData) {
            setWeather(weatherData);
            setHourlyForecast(weatherData.hourly.slice(0, 5));
          }
        } else {
          const weatherData = await fetchWeatherData(currentCity);
          if (weatherData) {
            setWeather(weatherData);
            setHourlyForecast(weatherData.hourly.slice(0, 5));
          } else {
            // City not found or invalid
            setInvalidCity(true);
            setError("City not found. Please try another location.");
          }
        }

        if (accounts[0]) {
          const calendarEvents = await getEvents(instance);
          setEvents(calendarEvents);
        }
      } catch (error) {
        console.error("Error loading data:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [instance, accounts, currentCity]); // Only fetch when currentCity changes, not city

  // Handle login action
  const handleLogin = async () => {
    try {
      await instance.loginPopup(); // Trigger login popup
    } catch (error) {
      console.error("Login failed:", error);
      setError("Login failed. Please try again."); // Set error message
    }
  };

  // Toggle menu visibility
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Handle navigation to details page
  const navigateToDetails = () => {
    navigate(`/details?city=${encodeURIComponent(currentCity)}`);
  };

  // Render loading screen if data is still loading
  if (loading) return <LoadingScreen />;

  // Render error message if an error occurred
  if (error)
    return (
      <div className="error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );

  // Render nothing if weather data is unavailable
  if (!weather) return null;

  return (
    <div className="home">
      <header>
        {/* Menu and user authentication controls */}
        <div className="menu-container">
          <List size={24} className="menu-icon" onClick={toggleMenu} />
          {menuOpen && (
            <div className="dropdown-menu">
              <button onClick={navigateToDetails}>
                <Info /> Weather Details
              </button>
              <button onClick={() => navigate("/calendar")}>
                <Calendar /> My Calendar
              </button>
              {accounts[0] && (
                <button onClick={() => instance.logout()}>
                  <SignOut /> Logout
                </button>
              )}
            </div>
          )}
        </div>
        {accounts[0] ? (
          <User className="user-icon" />
        ) : (
          <button onClick={handleLogin} className="login-button">
            Login
          </button>
        )}
      </header>

      <main>
        {/* Weather information */}
        <div className="city-input-container">
          {isEditing ? (
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={`city-input ${invalidCity ? 'invalid-city' : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (e.target.value.trim() === '') {
                    setCity('London');
                    setCurrentCity('London');
                  } else {
                    setCurrentCity(city); // Update currentCity to trigger API call
                  }
                  setIsEditing(false);
                  e.target.blur();
                }
              }}
              onBlur={() => {
                if (city.trim() === '') {
                  setCity('London');
                  setCurrentCity('London');
                } else {
                  setCurrentCity(city); // Update currentCity to trigger API call
                }
                setIsEditing(false);
              }}
              autoFocus
              placeholder="Enter city name"
            />
          ) : (
            <h1 onClick={() => setIsEditing(true)}>
              {invalidCity ? "INVALID LOCATION" : currentCity.toUpperCase()}
            </h1>
          )}
          {invalidCity && <p className="error-message">City not found. Try another location.</p>}
        </div>
        <p className="weather-description">{getWeatherDescription(weather)}</p>

        <div className="temperature">
          <span>{Math.round(weather?.current?.temp || 0)}°</span>
          <WeatherIcon code={getWeatherIcon(weather)} />
        </div>

        <div className="weather-details">
          <span>{weather?.current?.humidity || 0}%</span>
          <span>{Math.round(weather?.current?.wind_speed || 0)} km/h</span>
        </div>

        {/* Hourly forecast */}
        <section className="hourly-forecast">
          <div className="section-header">
            <h2>Today</h2>
            <button onClick={navigateToDetails}>More Details</button>
          </div>
          <div className="forecast-list">
            {hourlyForecast.map((hour, index) => (
              <div key={index} className="forecast-item">
                <span>{format(hour?.dt * 1000 || Date.now(), "HH:mm")}</span>
                <WeatherIcon code={hour?.weather?.[0]?.icon || "01d"} />
                <span>{Math.round(hour?.temp || 0)}°</span>
              </div>
            ))}
          </div>
        </section>

        {/* Mental health resources */}
        <MentalHealthChecks />

        {/* Calendar events */}
        {accounts[0] && events.length > 0 && (
          <section className="calendar-events">
            <h2>Today's Calendar</h2>
            <div className="events-list">
              {events.map((event, index) => (
                <div key={index} className="event-item">
                  <span>{event.subject}</span>
                  <span>{format(new Date(event.start.dateTime), "HH:mm")}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Weather Chatbot */}
      <WeatherChatbot weatherData={weather} />
    </div>
  );
}

export default Home;

