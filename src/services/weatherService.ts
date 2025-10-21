import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.WEATHER_API_KEY;

export const fetchWeatherFromAPI = async (city: string) => {
  try {
    if (!API_KEY) {
      throw new Error(
        "Weather API key is missing! Please set WEATHER_API_KEY in .env"
      );
    }
    const url = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}`;
    const response = await axios.get(url);

    console.log(`🌦️ Weather data fetched for city: ${city}`);
    console.log(response.data);
    return response?.data; // only return the data, not full response
  } catch (error: any) {
    if (error?.response) {
      // API returned an error
      console.error(
        "Weather API error:",
        error.response.status,
        error.response.data
      );
    } else {
      // Network or other error
      console.error("Failed to fetch data from Weather API:", error.message);
    }
    return null;
  }
};
