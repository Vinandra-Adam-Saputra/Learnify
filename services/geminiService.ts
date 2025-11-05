
import { GoogleGenAI, Type } from "@google/genai";
import type { LearningMaterial } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const learningMaterialSchema = {
  type: Type.OBJECT,
  properties: {
    language: {
      type: Type.STRING,
      enum: ['en', 'id'],
      description: 'The detected language of the input text, either English (en) or Indonesian (id).',
    },
    summary: {
      type: Type.STRING,
      description: 'A concise summary of the entire text in the detected language.',
    },
    lessons: {
      type: Type.ARRAY,
      description: 'An array of micro-lesson cards based on the text.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'A short, engaging title for the lesson card in the detected language.' },
          topic: { type: Type.STRING, description: 'A single keyword or short phrase categorizing the lesson (e.g., "Biology", "Photosynthesis").' },
          summary: { type: Type.STRING, description: 'The main takeaway or key point of the lesson, explained clearly.' },
          example: { type: Type.STRING, description: 'A concrete example illustrating the lesson\'s concept.' },
        },
        required: ['title', 'topic', 'summary', 'example'],
      },
    },
    quiz: {
      type: Type.ARRAY,
      description: 'An array of 5-10 quiz questions based on the text.',
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING, description: 'The quiz question in the detected language.' },
          options: {
            type: Type.ARRAY,
            description: 'An array of 4 strings: 3 incorrect distractors and 1 correct answer.',
            items: { type: Type.STRING },
          },
          answer: { type: Type.STRING, description: 'The correct answer, which must be one of the strings from the options array.' },
          difficulty: {
            type: Type.STRING,
            enum: ['basic', 'intermediate', 'advanced'],
            description: 'The difficulty level of the question.',
          },
        },
        required: ['question', 'options', 'answer', 'difficulty'],
      },
    },
  },
  required: ['language', 'summary', 'lessons', 'quiz'],
};

export const generateLearningMaterial = async (text: string): Promise<LearningMaterial> => {
  const prompt = `
    You are an expert instructional designer. Your task is to analyze the following text and generate a comprehensive learning module in the same language as the text (either English or Indonesian).
    1.  First, detect if the text is primarily in English ('en') or Indonesian ('id').
    2.  Based on the detected language, create the following components:
        a. A concise summary of the entire text.
        b. A set of 3-5 micro-lesson cards, each with a title, a topic tag, a key summary, and a relevant example.
        c. A quiz with 5 questions of varying difficulty (basic, intermediate, advanced). Each question must have 4 options (1 correct, 3 distractors) and an answer key.

    Ensure all generated content (summary, lessons, quiz) is in the detected language.

    Text to analyze:
    ---
    ${text}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: learningMaterialSchema,
      },
    });

    const jsonString = response.text;
    const learningMaterial = JSON.parse(jsonString) as LearningMaterial;
    return learningMaterial;
  } catch (error) {
    console.error("Error generating learning material:", error);
    throw new Error("Failed to generate learning content from AI. Please check the input and try again.");
  }
};
