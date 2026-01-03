import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <section className="text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          DreamWeaver AI
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
          Unleash the magic of storytelling. Create personalized bedtime stories and rhymes for your little ones in seconds.
        </p>
        <Link href="/story/new" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105">
          Start Creating
        </Link>
      </section>
      <div className="mt-12">
        <Image
          src="https://placehold.co/600x400/000000/FFFFFF?text=DreamWeaver+AI"
          alt="DreamWeaver AI placeholder image"
          width={600}
          height={400}
          className="rounded-lg shadow-2xl"
        />
      </div>
    </main>
  );
}
