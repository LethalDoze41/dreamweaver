'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function StoryView() {
  const [story, setStory] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedStory = sessionStorage.getItem('story');
    const storedImageUrl = sessionStorage.getItem('imageUrl');
    const storedAudioUrl = sessionStorage.getItem('audioUrl');

    if (storedStory && storedImageUrl && storedAudioUrl) {
      setStory(storedStory);
      setImageUrl(storedImageUrl);
      setAudioUrl(storedAudioUrl);
    }
    setLoading(false);

    // Clean up session storage after loading
    return () => {
        sessionStorage.removeItem('story');
        sessionStorage.removeItem('imageUrl');
        sessionStorage.removeItem('audioUrl');
    }
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-2xl font-semibold text-gray-700 animate-pulse">Loading your magical story...</p>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <p className="text-xl mb-6 text-gray-800">Oops! It seems you haven't created a story yet.</p>
          <button
            onClick={() => router.push('/story/new')}
            className="bg-purple-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-purple-700 transition-transform transform hover:scale-105 duration-300 shadow-lg"
          >
            Create a New Story
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-80 md:h-auto min-h-[400px]">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt="Story illustration"
                fill
                style={{objectFit: "cover"}}
                className="rounded-t-2xl md:rounded-l-2xl md:rounded-t-none"
              />
            )}
          </div>
          <div className="p-8 flex flex-col justify-between">
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p>{story}</p>
            </div>
            <div className='mt-8'>
                {audioUrl && (
                    <div className="mt-8">
                        <audio controls src={audioUrl} className="w-full">
                        Your browser does not support the audio element.
                        </audio>
                    </div>
                )}
                <div className="mt-8 text-center">
                    <button
                        onClick={() => router.push('/story/new')}
                        className="bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition duration-300 w-full"
                    >
                        Create Another Story
                    </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
