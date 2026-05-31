import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-500 to-blue-700 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" suppressHydrationWarning />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" suppressHydrationWarning />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Everything About
              <span className="block text-yellow-300">Your Furry Friend</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-xl">
              Discover expert tips on dog breeds, training, health, nutrition, and
              everything you need to give your pup the best life possible.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/posts"
                className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-yellow-300 hover:text-blue-800 transition-all duration-200 shadow-lg"
              >
                Explore Posts
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              <div className="absolute inset-0 bg-yellow-300 rounded-full opacity-20 animate-pulse" />
              <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-4 border-yellow-300/50 shadow-2xl animate-bounce hover:pause-animation transition-all" style={{ animationDuration: '3s' }}>
                <Image
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=1000"
                  alt="Happy Dog Hero"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}