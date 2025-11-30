import express, { Request, Response } from 'express';
import userRoutes from './modules/users/user.routes';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { globalErrorHandler } from './utils/errorHandler';




const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//cors
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', process.env.CLIENT_URL!],
  credentials: true,
}))

//routes
app.use('/api/v1/user', userRoutes);

//global error handler
app.use(globalErrorHandler);

app.get('/', (_req: Request, res: Response) => {
  res.send('LMS Backend Server is running!');
});

export default app;