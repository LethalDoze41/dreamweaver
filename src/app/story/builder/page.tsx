import Image from "next/image";

export default function StoryBuilder() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <button className="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold">Story Builder</h1>
          <div className="flex items-center">
            <span className="mr-2">Night Mode</span>
            <button className="bg-gray-200 rounded-full p-1">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </button>
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Create Your Magic</h2>
        </div>

        <div className="flex justify-around items-center mb-8">
          <div className="text-center">
            <Image
              src="/images/wizard-hat.png"
              alt="Wizard Hat"
              width={100}
              height={100}
            />
            <h3 className="font-bold mt-2">Hero's Name</h3>
            <input type="text" placeholder="Name" className="border rounded-lg p-2 mt-2" />
          </div>
          <div className="text-center">
            <Image
              src="/images/portal.png"
              alt="Portal"
              width={100}
              height={100}
            />
            <h3 className="font-bold mt-2">Setting</h3>
            <div className="flex gap-2 mt-2">
              <button className="border rounded-lg p-2">Enchanted Forest</button>
              <button className="border rounded-lg p-2">Starry Sky</button>
            </div>
          </div>
          <div className="text-center">
            <Image
              src="/images/moon.png"
              alt="Moon"
              width={100}
              height={100}
            />
            <h3 className="font-bold mt-2">Tone</h3>
            <div className="flex gap-2 mt-2">
              <button className="border rounded-lg p-2">Silly</button>
              <button className="border rounded-lg p-2">Calm</button>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="bg-secondary text-white font-bold py-3 px-8 rounded-full shadow-lg">
            Weave My Story
          </button>
        </div>
      </div>
    </div>
  );
}
