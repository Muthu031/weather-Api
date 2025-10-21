import { Request, Response } from 'express';
import redisClient from '../config/redisClient';
import { fetchWeatherFromAPI } from '../services/weatherService';

export const getWeather = async (req: Request, res: Response) => {
  const { city } = req.params;

  if (!city) {
    return res.status(400).json({ error: 'City is required' });
  }

  try {
    // Check cache
    const cachedData = await redisClient.get(city);
    if (cachedData) {
      console.log('Cache hit');
      return res.status(200).json(JSON.parse(cachedData));
    }

    console.log('🌐 Cache miss — fetching from API');
    //Fetch from external API
    const data = await fetchWeatherFromAPI(city);

    //Store in Redis with expiration
    if(data !=null && data!==undefined){
    await redisClient.setEx(city, Number(process.env.CACHE_EXPIRATION) || 43200, JSON.stringify(data));

    }

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong while fetching weather data.' });
  }
};
