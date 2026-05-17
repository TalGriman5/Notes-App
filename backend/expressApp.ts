import express from 'express';
import cors from 'cors';
import 'express-async-errors'; // saves us from writing try/catch in every route
import noteRoutes from './routes/noteRoutes';

const app = express();

// parse incoming json requests
app.use(express.json()); 

// setup cors to allow the frontend to read the total count header for pagination
app.use(cors({
  exposedHeaders: ['X-Total-Count'],
}));

// connect our notes router to the /notes path
app.use('/notes', noteRoutes);

// simple health check route (recommended in the README)
app.get('/health', (req, res) => {
  res.send('OK');
});

export default app;