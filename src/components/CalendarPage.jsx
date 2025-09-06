import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { FiArrowLeft } from "react-icons/fi";
import { format } from "date-fns";
import { getEvents } from "../services/graphService";
import LoadingScreen from "./LoadingScreen";

function CalendarPage() {
  const [events, setEvents] = useState([]); // State to store calendar events
  const [loading, setLoading] = useState(true); // State to track loading status
  const [error, setError] = useState(null); // State to store error messages
  const navigate = useNavigate(); // Hook for navigation
  const { instance, accounts } = useMsal(); // MSAL instance and user accounts

  // Check if user is logged in and set error if not
  useEffect(() => {
    if (!accounts || accounts.length === 0) {
      setError("Please login to view your calendar");
      setLoading(false);
    }
  }, [accounts]);

  // Fetch calendar data when the component mounts or accounts change
  useEffect(() => {
    const loadCalendarData = async () => {
      try {
        setLoading(true); // Start loading
        if (accounts && accounts.length > 0) {
          try {
            const calendarEvents = await getEvents(instance); // Fetch events
            setEvents(calendarEvents); // Update state with events
          } catch (error) {
            console.error("Calendar error:", error);
            setError(
              "Failed to load calendar data. Please try logging in again."
            );
          }
        } else {
          setError("Please login to view your calendar");
        }
      } catch (error) {
        console.error("Error loading calendar data:", error);
        setError("Failed to load calendar data");
      } finally {
        setLoading(false); // Stop loading
      }
    };

    loadCalendarData();
  }, [instance, accounts]);

  // Show loading screen while data is being fetched
  if (loading) return <LoadingScreen />;

  // Show error message if an error occurred
  if (error) {
    return (
      <div className="error">
        <p>{error}</p>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="calendar-page">
      <header>
        {/* Back button to navigate to the home page */}
        <button onClick={() => navigate("/")} className="back-button">
          <FiArrowLeft /> Back
        </button>
        <h1>My Calendar</h1>
      </header>

      <main>
        {/* Show message if no events are found */}
        {events.length === 0 ? (
          <div className="no-events">
            <p>No upcoming events found</p>
          </div>
        ) : (
          <div className="calendar-events-list">
            <h2>Upcoming Events</h2>
            {/* Render each event as a card */}
            {events.map((event, index) => (
              <div key={index} className="calendar-event-card">
                <h3>{event.subject}</h3>
                <div className="event-time">
                  <span>
                    {format(new Date(event.start.dateTime), "EEEE, MMMM d")}
                  </span>
                  <span>
                    {format(new Date(event.start.dateTime), "h:mm a")} -{" "}
                    {format(new Date(event.end.dateTime), "h:mm a")}
                  </span>
                </div>
                {/* Display event categories if available */}
                {event.categories && event.categories.length > 0 && (
                  <div className="event-categories">
                    {event.categories.map((category, i) => (
                      <span key={i} className="category-tag">
                        {category}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default CalendarPage;
