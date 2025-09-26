// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-red-800 mb-4">
        Sugar Mill
      </h1>

      {/* Picture */}
      <div className="rounded-xl shadow-lg overflow-hidden mb-4">
        <Image
          src="/sugr.jpeg" // Put your image inside public/mypic.jpg
          alt="My Picture"
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Info */}
      <p className="text-lg text-blue-600 text-center max-w-lg">
   Sugar mills, also referred to as 1G plants, are facilities where sugar production from sugarcane occurs through processes such as evaporation, crystallization, and separation, ultimately yielding sugar and byproducts like molasses.
      </p>
    </main>
  );
}