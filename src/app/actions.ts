'use server'

import { z } from 'zod';
import OpenAI from 'openai';

const schema = z.object({
  name: z.string(),
  theme: z.string(),
  tone: z.string(),
  length: z.string(),
});

export async function generateStory(prevState: any, formData: FormData) {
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

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  if (!process.env.OPENAI_API_KEY) {
    return {
      errors: { openai: ['OpenAI API key is not set. Please set it in your .env.local file.'] },
    };
  }

  try {
    const storyCompletion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a children's story writer. You write fun, engaging, and age-appropriate stories.`,
        },
        {
          role: 'user',
          content: `Write a ${validatedFields.data.length} story for a child named ${validatedFields.data.name}. The story should be about ${validatedFields.data.theme} and have a ${validatedFields.data.tone} tone.`,
        },
      ],
    });

    const story = storyCompletion.choices[0].message.content;

    if (!story) {
      return {
        errors: { openai: ['Failed to generate story.'] },
      };
    }

    const imageCompletion = await openai.images.generate({
      model: 'dall-e-3',
      prompt: `A whimsical and colorful illustration for a children's story. The main character is ${validatedFields.data.name}, and the story is set in a world of ${validatedFields.data.theme}. The tone should be ${validatedFields.data.tone}.`,
      n: 1,
      size: '1024x1024',
    });

    const imageUrl = imageCompletion.data[0].url;

    return {
      story,
      imageUrl,
    };
  } catch (error) {
    return {
      errors: { openai: ['Failed to generate story and image. Please try again later.'] },
    };
  }
}
