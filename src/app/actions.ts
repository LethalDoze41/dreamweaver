'use server'

import { z } from 'zod';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ElevenLabsClient } from 'elevenlabs-node';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  theme: z.string().min(1, 'Theme is required'),
  tone: z.string(),
  length: z.string(),
});

interface StoryState {
  story?: string | null;
  imageUrl?: string | null;
  audioUrl?: string | null;
  errors?: {
    name?: string[];
    theme?: string[];
    tone?: string[];
    length?: string[];
    gemini?: string[];
    elevenlabs?: string[];
    api?: string[];
  };
}

export async function generateStory(prevState: StoryState, formData: FormData): Promise<StoryState> {
  const validatedFields = schema.safeParse({
    name: formData.get('name'),
    theme: formData.get('theme'),
    tone: formData.get('tone'),
    length: formData.get('length'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  if (!process.env.GEMINI_API_KEY) {
    return {
      errors: { gemini: ['Gemini API key is not set.'] },
    };
  }
  
  if (!process.env.ELEVENLABS_API_KEY) {
    return {
      errors: { elevenlabs: ['ElevenLabs API key is not set.'] },
    };
  }

  try {
    // Story Generation with Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.0-pro' });

    const prompt = `Write a ${validatedFields.data.length} story for a child named ${validatedFields.data.name}. The story should be about ${validatedFields.data.theme} and have a ${validatedFields.data.tone} tone.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const story = response.text();

    if (!story) {
      return {
        errors: { gemini: ['Failed to generate story using Gemini.'] },
      };
    }

    // Placeholder Image Generation
    const theme = validatedFields.data.theme;
    const imageUrl = `https://placehold.co/1024x1024/000000/FFFFFF?text=${encodeURIComponent(theme)}`;

    // Audio Generation with ElevenLabs
    const elevenlabs = new ElevenLabsClient({
        apiKey: process.env.ELEVENLABS_API_KEY,
    });

    const audioStream = await elevenlabs.generate({
        voice: 'Rachel',
        text: story,
        model_id: 'eleven_multilingual_v2'
    });
      
    const chunks = [];
    for await (const chunk of audioStream) {
        chunks.push(chunk);
    }
    const audioBuffer = Buffer.concat(chunks);
    const audioUrl = `data:audio/mpeg;base64,${audioBuffer.toString('base64')}`;

    return {
      story,
      imageUrl,
      audioUrl,
    };
  } catch (error: unknown) {
    console.error(error);
    let errorMessage = 'An unexpected error occurred. Please try again later.';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return {
      errors: { api: [errorMessage] },
    };
  }
}
