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
*   Server Action to handle form submission.
*   Integration with **Gemini API** to generate stories.
*   **Placeholder image generation** using `placehold.co`.
*   Integration with ElevenLabs to generate audio narration.
*   **Dedicated "Story View" page at `/story/view`** to display the generated story, image, and audio player.
*   **Automatic redirection** from the form to the "Story View" page upon successful story generation.

### Planned Features

*   **Story Vault:**
    *   User authentication.
    *   Saving and retrieving stories from a database.

## Current Task: Storybook View

1.  **DONE** Create a new page at `/story/view` for displaying the story.
2.  **DONE** Design a "storybook" layout with the image, story text, and audio player.
3.  **DONE** Update the story generation form to redirect to the new view page, passing the generated content.

## Next Task: Story Vault

1.  **TODO** Set up Firebase Firestore to store stories.
2.  **TODO** Implement functionality on the "Story View" page to save the story.
3.  **TODO** Create a new page to display a user's saved stories.
