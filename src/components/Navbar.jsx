export default function Navbar() {
  return (
    <header className='fixed top-0 left-0 w-full z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800'>
      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold tracking-wide text-blue-400'>
            GIBZ GAME
          </h1>
          <p className='text-xs text-slate-400'>Gaming Rental Store</p>
        </div>

        <nav className='hidden md:flex items-center gap-8 text-sm text-slate-300'>
          <a href='#home' className='hover:text-blue-400 transition'>
            Home
          </a>
          <a href='#services' className='hover:text-blue-400 transition'>
            Services
          </a>
          <a href='#console' className='hover:text-blue-400 transition'>
            Console
          </a>
          <a href='#promo' className='hover:text-blue-400 transition'>
            Promo
          </a>
        </nav>

        <button className='bg-blue-700 hover:bg-blue-600 transition px-5 py-2 rounded-full text-sm font-semibold'>
          Booking
        </button>
      </div>
    </header>
  );
}