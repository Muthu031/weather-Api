import express from 'express';
import rateLimit from 'express-rate-limit';
import weatherRoutes from './routes/weatherRoutes';
import cors from "cors";
const app = express();

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // max requests per minute
}); 

app.use(cors());
app.use(limiter);
app.use(express.json());

app.use('/api/weather', weatherRoutes);

export default app;
