import { Router } from 'express';
import { askAI, generateQuiz } from '../controllers/studyController';


const studyRouter = Router();

// POST /api/v1/study/ask
studyRouter.post('/ask', askAI);

// POST /api/v1/study/quiz
studyRouter.post('/quiz', generateQuiz);

export default studyRouter;