export default function Footer() {
  return (
    <footer className='border-t border-slate-800 bg-slate-950 py-8 px-6'>
      <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4'>
        <div>
          <h3 className='text-xl font-bold text-blue-400'>GIBZ GAME</h3>
          <p className='text-slate-500 text-sm mt-1'>
            © 2025 Gaming Rental. All rights reserved.
          </p>
        </div>

        <div className='flex items-center gap-6 text-slate-400 text-sm'>
          <a href='#'>Instagram</a>
          <a href='#'>Facebook</a>
          <a href='#'>WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}