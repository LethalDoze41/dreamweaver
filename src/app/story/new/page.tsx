'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { generateStory } from '@/app/actions';

const initialState = {
  story: null,
  imageUrl: null,
  audioUrl: null,
  errors: {},
};

function SubmitButton() {
    const { pending } = useFormStatus();
  
    return (
      <button
        type="submit"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-full shadow-lg transform transition-transform hover:scale-105 disabled:bg-gray-500"
        disabled={pending}
      >
        {pending ? 'Generating...' : 'Generate Story'}
      </button>
    );
  }

export default function NewStoryPage() {
  const [state, formAction] = useActionState(generateStory, initialState);
  const router = useRouter();

  useEffect(() => {
    if (state.story && state.imageUrl && state.audioUrl) {
      // Store the story data in session storage
      sessionStorage.setItem('story', state.story);
      sessionStorage.setItem('imageUrl', state.imageUrl);
      sessionStorage.setItem('audioUrl', state.audioUrl);

      // Redirect to the story view page
      router.push('/story/view');
    }
  }, [state, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-purple-400">Create a New Story</h1>
        
        {state?.errors?.api && (
            <div className="bg-red-900 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {state.errors.api.join(', ')}</span>
            </div>
        )}
        {state?.errors?.gemini && (
            <div className="bg-yellow-900 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Gemini API Error!</strong>
                <span className="block sm:inline"> {state.errors.gemini.join(', ')}</span>
            </div>
        )}
        {state?.errors?.elevenlabs && (
            <div className="bg-yellow-900 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">ElevenLabs API Key Needed!</strong>
                <span className="block sm:inline"> {state.errors.elevenlabs.join(', ')}</span>
            </div>
        )}

        <form action={formAction} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">Child&apos;s Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 focus:ring-purple-500 focus:border-purple-500"
              required
            />
            {state?.errors?.name && <p className="text-red-500 text-sm mt-1">{state.errors.name.join(', ')}</p>}
          </div>
          <div>
            <label htmlFor="theme" className="block text-sm font-medium mb-2">Theme/Setting</label>
            <input
              type="text"
              id="theme"
              name="theme"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 focus:ring-purple-500 focus:border-purple-500"
              placeholder="e.g., Space, Enchanted Forest"
              required
            />
            {state?.errors?.theme && <p className="text-red-500 text-sm mt-1">{state.errors.theme.join(', ')}</p>}
          </div>
          <div>
            <label htmlFor="tone" className="block text-sm font-medium mb-2">Tone</label>
            <select
              id="tone"
              name="tone"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 focus:ring-purple-500 focus:border-purple-500"
              defaultValue="silly"
            >
              <option value="silly">Silly</option>
              <option value="calm">Calm/Sleepy</option>
              <option value="educational">Educational</option>
            </select>
          </div>
          <div>
            <label htmlFor="length" className="block text-sm font-medium mb-2">Length</label>
            <select
              id="length"
              name="length"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 focus:ring-purple-500 focus:border-purple.500"
              defaultValue="short"
            >
              <option value="short">Short Rhyme</option>
              <option value="medium">5-minute Story</option>
            </select>
          </div>
          <SubmitButton />
        </form>

      </div>
    </div>
  );
}
