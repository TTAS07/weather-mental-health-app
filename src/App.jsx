// Import necessary modules and components
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // For routing
import { MsalProvider } from "@azure/msal-react"; // MSAL provider for authentication
import { PublicClientApplication } from "@azure/msal-browser"; // MSAL instance
import Home from "./components/Home"; // Home page component
import DetailView from "./components/DetailView"; // Detailed weather view component
import CalendarPage from "./components/CalendarPage"; // Calendar page component
import { msalConfig } from "./config/authConfig"; // MSAL configuration
import "./App.css"; // App-specific styles

// Initialize MSAL instance with configuration
const msalInstance = new PublicClientApplication(msalConfig);

function App() {
  return (
    // Wrap the app in a Router for navigation and MSALProvider for authentication
    <Router>
      <MsalProvider instance={msalInstance}>
        <div className="app">
          {/* Define routes for different pages */}
          <Routes>
            <Route path="/" element={<Home />} /> {/* Home page */}
            <Route path="/details" element={<DetailView />} />{" "}
            {/* Weather details page */}
            <Route path="/calendar" element={<CalendarPage />} />{" "}
            {/* Calendar page */}
          </Routes>
        </div>
      </MsalProvider>
    </Router>
  );
}

export default App; // Export the App component
