import Image from "next/image";

export default function ReadingRoom() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <button className="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold">Reading Room</h1>
          <div className="flex items-center">
            <span className="mr-2">Night Mode</span>
            <button className="bg-gray-200 rounded-full p-1">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="w-1/2">
            <Image
              src="/images/reading-boy.png"
              alt="A boy reading a book"
              width={400}
              height={400}
              className="rounded-lg"
            />
          </div>
          <div className="w-1/2">
            <div className="bg-yellow-100 p-8 rounded-lg h-full flex flex-col justify-center">
              <p className="text-2xl leading-loose">
                Star light, star bright, saim constoxauht, guide my dreams tonight...
              </p>
              <div className="flex items-center justify-center mt-8">
                <button className="mx-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                  </svg>
                </button>
                <button className="mx-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="mx-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center mt-4">
                <input type="range" className="w-full" />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.636 18.364a9 9 0 010-12.728m2.828 9.9a5 5 0 010-7.072" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
