import {
  Sun, // Icon for clear/sunny weather
  Cloud, // Icon for cloudy weather
  CloudRain, // Icon for rainy weather
  CloudSnow, // Icon for snowy weather
  CloudLightning, // Icon for thunderstorms
  CloudFog, // Icon for foggy weather
} from "phosphor-react";

function WeatherIcon({ code, size = "medium" }) {
  // Map size string to pixel values
  const sizeMap = {
    small: 24, // Small icon size - 24px
    medium: 32, // Medium icon size - 32px
    large: 48, // Large icon size - 48px
  };

  const pixelSize = sizeMap[size] || 32; // Default to medium size

  // Determine the appropriate icon based on the weather code
  const getIcon = () => {
    const iconMap = {
      "01": Sun, // Clear sky
      "02": Cloud, // Few clouds
      "03": Cloud, // Scattered clouds
      "04": Cloud, // Broken clouds
      "09": CloudRain, // Shower rain
      10: CloudRain, // Rain
      11: CloudLightning, // Thunderstorm
      13: CloudSnow, // Snow
      50: CloudFog, // Mist/fog
    };

    const IconComponent = iconMap[code.slice(0, 2)] || Sun; // Default to Sun
    return (
      <IconComponent
        size={pixelSize}
        weight="fill" // Use filled variant
        className={`weather-icon ${size}`} // Apply CSS classes
      />
    );
  };

  return getIcon(); // Render the icon
}

export default WeatherIcon;
