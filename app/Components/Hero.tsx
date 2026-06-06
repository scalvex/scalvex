// app/components/Hero.tsx
'use client';

import Link from 'next/link';

export default function Hero() {
  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-950 to-black overflow-hidden pt-20">
      
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      {/* Premium Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 text-center max-w-6xl">
        
        {/* Small Label with Gradient */}
        <div className="mb-8 inline-block">
          <span className="text-xs tracking-[0.3em] text-transparent bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400 bg-clip-text font-semibold uppercase">
            PAID ADS AGENCY
          </span>
        </div>

        {/* Main Headline with Gradient Text Option */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[1.15] tracking-[-0.03em] max-w-5xl mx-auto mb-8">
          We scale coaching{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            businesses
          </span>{' '}
          with paid ads
        </h1>

        {/* Gradient Divider */}
        <div className="flex justify-center items-center gap-3 my-12">
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
          <div className="w-2 h-2 bg-cyan-400 rounded-full" />
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        </div>

        {/* Subheadline with Better Readability */}
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          No guesswork. No wasted budget. Just results.
          <br />
          <span className="text-white/70">We handle your ads — you handle your clients.</span>
        </p>

        {/* Buttons with Gradient Hovers */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-28">
          <Link
            href="https://calendly.com/your-link"
            target="_blank"
            className="group relative inline-flex items-center justify-center px-10 py-4 text-base font-semibold text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl"
          >
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-size-200 animate-gradient" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
            <span className="relative z-10">Book a Free Call</span>
            <svg 
              className="relative z-10 w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          
          <button
            onClick={scrollToHowItWorks}
            className="group inline-flex items-center justify-center px-10 py-4 text-base font-semibold text-white border-2 border-white/20 rounded-full transition-all duration-300 hover:border-purple-500 hover:bg-purple-500/10 hover:scale-105 active:scale-95 backdrop-blur-sm"
          >
            <span>See How It Works</span>
            <svg 
              className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-y-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>

        {/* Stats Bar with Glassmorphism */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 max-w-3xl mx-auto pt-12 border-t border-white/10">
          {/* Stat 1 */}
          <div className="group text-center transition-all duration-300 hover:scale-105">
            <div className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              100%
            </div>
            <div className="text-sm text-gray-400 uppercase tracking-wider font-medium">Results Focused</div>
            <div className="w-12 h-px bg-gradient-to-r from-purple-500/50 to-transparent mx-auto mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Stat 2 */}
          <div className="group text-center transition-all duration-300 hover:scale-105">
            <div className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              30-min
            </div>
            <div className="text-sm text-gray-400 uppercase tracking-wider font-medium">Free Strategy Call</div>
            <div className="w-12 h-px bg-gradient-to-r from-cyan-500/50 to-transparent mx-auto mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Stat 3 */}
          <div className="group text-center transition-all duration-300 hover:scale-105">
            <div className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              $0
            </div>
            <div className="text-sm text-gray-400 uppercase tracking-wider font-medium">Long Term Contracts</div>
            <div className="w-12 h-px bg-gradient-to-r from-purple-500/50 to-transparent mx-auto mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToHowItWorks}>
        <div className="w-[30px] h-[50px] border-2 border-gradient-to-r from-purple-500/50 to-cyan-500/50 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full mt-3 animate-pulse"></div>
        </div>
      </div>

      {/* Add custom animation styles */}
      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .bg-size-200 {
          background-size: 200% 200%;
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}