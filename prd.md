# DreamWeaver AI
Version: 1.0 (MVP)
Status: Draft
Role: Lead Product Manager

## 1. Executive Summary
DreamWeaver AI is a web-based application designed to generate personalized, age-appropriate bedtime stories and rhymes for children. By inputting a few parameters (character name, setting, moral lesson), parents can instantly create a unique "story-time" experience complete with AI-generated illustrations and narration.

## 2. Target Audience
Primary User: Parents/Guardians with children aged 2–10 who want to foster imagination but may be too tired to invent stories from scratch.
End Consumer: Children who crave personalized content where they (or their toys) are the heroes.

## 3. User Features & Functional Requirements
### 3.1 Story/Rhyme Generation Engine
*   **Personalization Inputs:** Users must be able to define:
    *   Child’s Name: Becomes the protagonist.
    *   Theme/Setting: (e.g., Space, Enchanted Forest, Under the Sea).
    *   Tone: (e.g., Silly, Calm/Sleepy, Educational).
    *   Length: (Short rhyme vs. 5-minute story).
*   **AI Logic:** Use an LLM (like GPT-4o or Claude 3.5 Sonnet) to craft prose that is safe, engaging, and follows a classic narrative arc.

### 3.2 Visual Magic (Image Generation)
*   **Scene Illustrations:** Generate 1–3 high-quality images per story to keep the child visually engaged.
*   **Consistency:** Use specific prompt engineering to ensure characters look similar across the images.

### 3.3 Audio Narration (Text-to-Speech)
*   **Voice Selection:** Choice of "Soothing Narrator," "Energetic Storyteller," or "Grandmotherly Tone."
*   **Auto-Play:** Option to play the audio as the text scrolls.

### 3.4 The "Story Vault" (Library)
*   **Save/Favorite:** Ability to save generated stories to a "Favorites" list for repeat readings.
*   **History:** A log of recently generated stories.

## 4. Technical Architecture (The "Vibe Coding" Stack)
Since you are vibe coding, we want a stack that is highly compatible with AI coding assistants (like Cursor, Replit, or Bolt.new).

| Component       | Recommended Tool                                |
| --------------- | ----------------------------------------------- |
| Frontend        | React / Next.js (Fast, SEO friendly, component-based) |
| Styling         | Tailwind CSS (Easiest for AI to style accurately)    |
| Backend/DB      | Supabase or Firebase (Authentication and story storage) |
| LLM (Text)      | OpenAI API (GPT-4o) or Anthropic API (Claude) |
| Images          | DALL-E 3 API or Replicate (Stable Diffusion)  |
| Audio           | ElevenLabs API or OpenAI TTS                  |

## 5. User Flow
1.  **Landing Page:** Hero section explaining the magic; "Start Story" CTA.
2.  **The Builder:** A simple form (3–4 fields) to customize the story.
3.  **The Loading "Magic" Screen:** A playful animation while the AI generates text, images, and audio.
4.  **The Storybook View:** A clean, "distraction-free" reading mode with images and a "Play Audio" button.
5.  **Save/Share:** Option to save the story to the user's account.

## 6. Success Metrics & Guardrails
*   **Safety First:** Implementation of strict "Kid-Safe" system prompts to prevent the generation of scary or inappropriate content.
*   **Generation Speed:** Total time from "Submit" to "Story Ready" should be under 15 seconds.
*   **Retention:** Number of stories generated per user per week.
