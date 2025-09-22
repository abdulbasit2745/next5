// app/gradient-hero/page.tsx
import Head from 'next/head';

export default function GradientHeroPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-800 to-purple-900 flex items-center justify-center p-6">
      <Head>
        <title>Gradient Hero</title>
      </Head>

      <div className="absolute inset-0 bg-pattern-grid opacity-10"></div> {/* Optional: Add a subtle pattern */}

      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl p-8 md:p-12 max-w-2xl text-center text-white relative z-10 space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Unlock Your Creative Potential
        </h1>
        <p className="text-lg md:text-xl text-gray-200">
          Discover tools and resources designed to boost your productivity and bring your ideas to life with unparalleled elegance.
        </p>
        <div className="mt-6 flex justify-center space-x-4">
          <button className="px-6 py-3 bg-purple-500 hover:bg-purple-600 rounded-lg font-semibold shadow-md transition duration-300">
            Learn More
          </button>
          <button className="px-6 py-3 border border-white text-white hover:bg-white hover:text-indigo-800 rounded-lg font-semibold transition duration-300">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}