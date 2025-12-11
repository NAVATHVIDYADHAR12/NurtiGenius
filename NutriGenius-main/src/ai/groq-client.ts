import OpenAI from 'openai';

// Initialize Groq client (Groq is OpenAI-compatible)
export const groq = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: 'https://api.groq.com/openai/v1',
});
