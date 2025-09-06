import { useState, useEffect } from "react";
import PropTypes from "prop-types";

const WeatherChatbot = ({ weatherData }) => {
  const [messages, setMessages] = useState([
    { text: "Hi there! I'm Nimbus your Weather Buddy. How are you feeling today?", sender: "bot" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [weatherMood, setWeatherMood] = useState("");

  useEffect(() => {
    if (!weatherData) return;

    const weatherDescription = weatherData?.current?.weather?.[0]?.description || "";
    const temp = weatherData?.current?.temp || 0;
    
    // Map weather conditions to moods and messages
    const getWeatherMood = () => {
      const description = weatherDescription.toLowerCase();
      
      if (description.includes("rain") || description.includes("drizzle")) {
        return "rainy";
      } else if (description.includes("cloud")) {
        return "cloudy";
      } else if (description.includes("snow")) {
        return "snowy";
      } else if (description.includes("clear")) {
        return "sunny";
      } else if (description.includes("thunder") || description.includes("storm")) {
        return "stormy";
      } else if (description.includes("fog") || description.includes("mist")) {
        return "foggy";
      } else {
        return "neutral";
      }
    };

    setWeatherMood(getWeatherMood());
  }, [weatherData]);

  // Get positive message based on weather mood
  const getPositiveMessage = () => {
    const messages = {
      rainy: [
        "Rain brings life and renewal! Perfect time for a cozy indoor activity.",
        "The sound of rain can be so calming. Why not enjoy a hot drink?",
        "Rain washes away the old and makes room for new beginnings!"
      ],
      cloudy: [
        "Cloudy days are perfect for photography - the light is so soft!",
        "Clouds are nature's art gallery in the sky. Take a moment to look up!",
        "Even on cloudy days, the sun is still shining above those clouds!"
      ],
      snowy: [
        "Snow transforms the world into a magical wonderland!",
        "There's something so peaceful about watching snowflakes fall.",
        "Snow days are perfect for building memories (and snowmen)!"
      ],
      sunny: [
        "What a beautiful sunny day! Perfect for outdoor activities!",
        "Sunshine is a natural mood booster - soak it up!",
        "The sun is smiling down on you today!"
      ],
      stormy: [
        "Storms show us the power of nature - stay safe and enjoy the show from indoors!",
        "After every storm comes a rainbow of possibilities.",
        "Storms clear the air and bring fresh beginnings!"
      ],
      foggy: [
        "Fog adds mystery and magic to ordinary landscapes!",
        "Foggy days remind us to slow down and be present.",
        "There's something so peaceful about being wrapped in nature's mist."
      ],
      neutral: [
        "Every day is a fresh opportunity for happiness!",
        "Remember to take a moment for yourself today.",
        "You're doing great! Keep up the positive energy!"
      ]
    };
    
    const options = messages[weatherMood] || messages.neutral;
    return options[Math.floor(Math.random() * options.length)];
  };

  // Handle user input
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const newMessages = [...messages, { text: inputValue, sender: "user" }];
    setMessages(newMessages);
    setInputValue("");

    // Generate bot response based on user input and weather
    setTimeout(() => {
      let botResponse = "";
      const userInput = inputValue.toLowerCase();

      if (userInput.includes("weather") || userInput.includes("outside")) {
        botResponse = `The weather is currently ${weatherData?.current?.weather?.[0]?.description || "unavailable"}. ${getPositiveMessage()}`;
      } else if (userInput.includes("temperature") || userInput.includes("hot") || userInput.includes("cold")) {
        botResponse = `It's ${Math.round(weatherData?.current?.temp || 0)}°C right now. ${getPositiveMessage()}`;
      } else if (userInput.includes("sad") || userInput.includes("depressed") || userInput.includes("unhappy")) {
        botResponse = `I'm sorry to hear that. ${getPositiveMessage()} Would you like to talk about it?`;
      } else if (userInput.includes("happy") || userInput.includes("good") || userInput.includes("great")) {
        botResponse = `That's wonderful to hear! ${getPositiveMessage()} Keep that positive energy going!`;
      } else if (userInput.includes("hello") || userInput.includes("hi") || userInput.includes("hey")) {
        botResponse = `Hello there! ${getPositiveMessage()} How can I brighten your day?`;
      } else {
        botResponse = getPositiveMessage();
      }

      setMessages([...newMessages, { text: botResponse, sender: "bot" }]);
    }, 500);
  };

  return (
    <div className="chatbot-container">
      {!isOpen ? (
        <button 
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
        >
          Chat with Nimbus
        </button>
      ) : (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>Nimbus</h3>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="chatbot-input">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  );
};

WeatherChatbot.propTypes = {
  weatherData: PropTypes.object
};

export default WeatherChatbot;
