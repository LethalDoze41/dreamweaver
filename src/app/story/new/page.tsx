'use client'

import { useFormState } from 'react-dom';
import { generateStory } from '../actions';

const initialState = {
  story: null,
  imageUrl: null,
  errors: {},
};

export default function NewStoryPage() {
  const [state, formAction] = useFormState(generateStory, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-purple-400">Create a New Story</h1>
        {state?.errors?.openai && (
          <div className="bg-yellow-900 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
            <strong className="font-bold">OpenAI API Key Needed!</strong>
            <span className="block sm:inline"> Please add your OpenAI API key to a `.env.local` file in the root of your project to generate stories.</span>
          </div>
        )}
        <form action={formAction} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">Child's Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 focus:ring-purple-500 focus:border-purple-500"
              required
            />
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
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-full shadow-lg transform transition-transform hover:scale-105"
          >
            Generate Story
          </button>
        </form>

        {state?.imageUrl && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">Your Illustration</h2>
            <img src={state.imageUrl} alt="Generated illustration for the story" className="rounded-lg shadow-lg" />
          </div>
        )}

        {state?.story && (
          <div className="mt-8 p-4 bg-gray-700 rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">Your Story</h2>
            <p>{state.story}</p>
          </div>
        )}
        
        {state?.errors && !state.errors.openai && (
          <div className="mt-8 p-4 bg-red-900 rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-red-400">Errors</h2>
            <ul>
              {Object.values(state.errors).map((error, index) => (
                <li key={index} className="text-red-400">{error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
