# DreamWeaver AI Blueprint

## Overview

DreamWeaver AI is a web-based application designed to generate personalized, age-appropriate bedtime stories and rhymes for children. By inputting a few parameters (character name, setting, moral lesson), parents can instantly create a unique "story-time" experience complete with AI-generated illustrations and narration.

## Features

### Current Features

*   Project setup with Next.js.
*   Initial `prd.md` created.
*   Tailwind CSS installed and configured.
*   Basic application layout with a header.
*   Landing page with a hero section and a call-to-action button.
*   Story generation form at `/story/new`.
*   Server Action to handle form submission and return a placeholder story.
*   Integration with OpenAI's GPT-3.5-turbo to generate stories.
*   Integration with OpenAI's DALL-E 3 to generate images.

### Planned Features

*   **Audio Narration:**
    *   Integration with a text-to-speech API for narration.
*   **Story Vault:**
    *   User authentication with Supabase.
    *   Saving and retrieving stories from Supabase.

## Current Task: Image Generation

1.  **DONE** Updated the `generateStory` Server Action to call the DALL-E 3 API.
2.  **DONE** Displayed the generated image alongside the story.

## Next Task: Audio Narration

1.  **TODO** Choose and install a text-to-speech library.
2.  **TODO** Update the `generateStory` Server Action to call the text-to-speech API.
3.  **TODO** Add an audio player to the story page.
