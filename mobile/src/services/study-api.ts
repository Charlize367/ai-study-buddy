import axios, { AxiosError } from 'axios';
import { Platform } from 'react-native';

export interface QuizQuestionData {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface GeneratedQuiz {
  topic: string;
  questions: QuizQuestionData[];
}

const defaultApiUrl =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:3000/api/v1'
    : 'http://192.168.100.172:3000/api/v1';

const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

const apiBaseUrl = (configuredApiUrl || defaultApiUrl).replace(/\/+$/, '');

const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 60_000,
  headers: { 'Content-Type': 'application/json' },
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isQuizQuestion(value: unknown): value is QuizQuestionData {
  if (!isRecord(value) || !Array.isArray(value.options)) {
    return false;
  }

  return (
    typeof value.question === 'string' &&
    value.question.trim().length > 0 &&
    value.options.length === 4 &&
    value.options.every((option) => typeof option === 'string' && option.trim().length > 0) &&
    typeof value.correctAnswerIndex === 'number' &&
    Number.isInteger(value.correctAnswerIndex) &&
    value.correctAnswerIndex >= 0 &&
    value.correctAnswerIndex < value.options.length &&
    typeof value.explanation === 'string' &&
    value.explanation.trim().length > 0
  );
}

export async function askStudyBuddy(message: string, sessionId: string): Promise<string> {
  const response = await api.post<unknown>('/study/ask', { message, sessionId });
  if (!isRecord(response.data) || typeof response.data.reply !== 'string' || !response.data.reply.trim()) {
    throw new Error('The AI returned an empty response. Please try again.');
  }
  return response.data.reply.trim();
}

export async function generateStudyQuiz(topic: string, questionCount = 5): Promise<GeneratedQuiz> {
  const response = await api.post<unknown>('/study/quiz', { topic, questionCount });
  if (
    !isRecord(response.data) ||
    typeof response.data.topic !== 'string' ||
    !Array.isArray(response.data.questions) ||
    response.data.questions.length !== questionCount ||
    !response.data.questions.every(isQuizQuestion)
  ) {
    throw new Error('The quiz service returned an invalid quiz. Please try again.');
  }

  return {
    topic: response.data.topic,
    questions: response.data.questions,
  };
}

export function getStudyApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<unknown>;
    if (isRecord(axiosError.response?.data) && typeof axiosError.response.data.error === 'string') {
      return axiosError.response.data.error;
    }
    if (axiosError.code === 'ECONNABORTED') {
      return 'The request took too long. Check your connection and try again.';
    }
    if (!axiosError.response) {
    console.log("Error message: ", axiosError.message)
    return 'Cannot reach the study server. Check the API URL and make sure the backend is running.';
    
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}
