import { useEffect, useState } from 'react';

export default function HeroSection({ slides = [] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (slides.length === 0) return;
    setCurrent(0);
  }, [slides]);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id='home' className='relative h-screen overflow-hidden'>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${current === index
              ? 'opacity-100 scale-100 z-10'
              : 'opacity-0 scale-110 z-0'
            }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className='w-full h-full object-cover'
          />

          <div className='absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/70 to-black/40' />

          <div className='absolute inset-0 flex items-center'>
            <div className='max-w-7xl mx-auto px-6 w-full'>
              <div className='max-w-2xl'>
                <span className='inline-block bg-blue-700/20 border border-blue-500/30 text-blue-300 px-5 py-2 rounded-full text-sm mb-6'>
                  Best Gaming Rental
                </span>

                <h1 className='text-5xl md:text-7xl font-black leading-tight mb-6 text-white'>
                  {slide.title}
                </h1>

                <p className='text-slate-300 text-lg md:text-xl leading-relaxed mb-8'>
                  {slide.subtitle}
                </p>

                <div className='flex flex-wrap gap-4'>
                  <button className='bg-blue-700 hover:bg-blue-600 transition px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-blue-900/40 text-white'>
                    Rent Sekarang
                  </button>

                  <button className='border border-slate-500 hover:border-blue-500 hover:text-blue-300 transition px-8 py-4 rounded-2xl font-semibold text-white'>
                    Explore
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className='absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20'>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full transition-all duration-300 ${current === index ? 'bg-blue-500 w-10' : 'bg-white/40 w-3'
              }`}
          />
        ))}
      </div>
    </section>
  );
}
