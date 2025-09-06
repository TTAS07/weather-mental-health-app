## Prerequisites
- Install node packet manager (npm)

### Setting up Azure AD

#### 1. Register the app
Create an app in Azure AD
Navigate to: `https://portal.azure.com/#home`
Go to Azure Active Directory → App Registrations → New registration

Name: weatherBuddy
Redirect URI:
Type: Single-page application (SPA)
URI: `http://localhost:5173`
Click Register
Copy Application (client) ID and past it in config/authConfig.js replacing "YOUR_CLIENT_ID"

#### 2. Configure Authentication in Azure
Go to your registered app → Authentication
Under Platform configurations, confirm SPA is added with `http://localhost:5173`
Check Access tokens and ID tokens under Implicit grant and hybrid flows

### Setting up OpenWeatherMap
- Create an OpenWeatherMap account from `https://openweathermap.org/`
- Navigate to `https://home.openweathermap.org/api_keys`and get the API key and 
- Paste it in services/weatherService.js replacing "YOUR_API_KEY"

## Setup
- Open the project folder in a code editor and ensure you are in the /project directory
- In the terminal run `npm install` to install dependencies

## Running the App
- In the terminal run `` to start the development server
- Open your browser and navigate to `http://localhost:5173` to view the app

## Notes
- This app uses Microsoft Graph API to fetch calendar events
- The app uses OpenWeatherMap API to fetch weather data
- The app uses React for the frontend
- The app uses Vite for the build tool
- The app uses Phosphor icons for the icons
- The app uses React Router for the routing
- The app uses Axios for the HTTP requests
- The app uses Date-fns for the date and time formatting
- The app uses MSAL for the authentication
- The app uses Phosphor for the icons
