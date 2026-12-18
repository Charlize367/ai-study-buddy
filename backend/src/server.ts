import express, { Request, Response } from 'express';
import cors from 'cors';
import studyRouter from './routes/studyRoutes';
import 'dotenv/config';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'AI Study Buddy backend is running!',
  });
});

app.use('/api/v1/study', studyRouter);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI Study Buddy backend listening on port ${PORT}`);
});