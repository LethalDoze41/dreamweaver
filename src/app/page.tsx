
import Image from "next/image";
import Link from "next/link";

const featuredJourneys = [
  {
    title: "The Starry Gryphon's Sleep",
    description: "A gentle rhyme about a gryphon's journey to dreamland.",
    image: "/images/gryphon.png",
  },
  {
    title: "Bedtime Journeys",
    description: "A gentle rhyme about a journey to dreamland.",
    image: "/images/bedtime.png",
  },
  {
    title: "The Cheoni",
    description: "A gentle rhyme about a journey to dreamland.",
    image: "/images/cheoni.png",
  },
  {
    title: "The Starry Sky",
    description: "A gentle rhyme about a Starry Sky.",
    image: "/images/starry-sky.png",
  },
  {
    title: "Enchanted Forest",
    description: "A gentle rhyme about an enchanted forest.",
    image: "/images/enchanted-forest.png",
  },
  {
    title: "The Starry Gryphon's Sleep",
    description: "A gentle rhyme about a gryphon's journey to dreamland.",
    image: "/images/gryphon.png",
  },
];

export default function Home() {
  return (
    <div className="bg-background">
      <header className="bg-primary text-text-light p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">DreamWeaver Tales</h1>
        <nav>
          <Link href="/stories" className="mr-4">Stories</Link>
          <Link href="/rhymes" className="mr-4">Rhymes</Link>
          <Link href="/about" className="mr-4">About Us</Link>
        </nav>
      </header>

      <main className="p-8">
        <section className="text-center my-16">
          <div className="inline-block">
            <Image
              src="/images/hero-image.png"
              alt="A dragon in a library"
              width={800}
              height={400}
              className="rounded-lg shadow-2xl"
            />
          </div>
          <button className="bg-accent text-primary font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105 mt-8">
            Start Your Story Adventure
          </button>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-center mb-8">Featured Journeys</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredJourneys.map((journey, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-4">
                <Image
                  src={journey.image}
                  alt={journey.title}
                  width={300}
                  height={200}
                  className="rounded-lg"
                />
                <h3 className="text-xl font-bold mt-4">{journey.title}</h3>
                <p className="text-gray-600 mt-2">{journey.description}</p>
                <button className="bg-secondary text-white font-bold py-2 px-4 rounded-full mt-4">
                  Read Now
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
