
export default function PromoSection() {
  return (
    <section id='promo' className='py-20 px-6'>
      <div className='max-w-7xl mx-auto bg-linear-to-r from-blue-950 via-slate-900 to-slate-950 rounded-[40px] overflow-hidden'>
        <div className='grid lg:grid-cols-2 gap-10 items-center'>
          <div className='p-10 md:p-16 space-y-6'>
            <h2 className='text-4xl md:text-6xl font-extrabold leading-tight'>
              Main Lebih Seru
            </h2>

            <p className='text-slate-300 leading-relaxed text-lg'>
              Dapatkan harga spesial untuk rental mingguan.
            </p>

            <button className='bg-blue-700 hover:bg-blue-600 transition px-8 py-4 rounded-xl font-semibold'>
              Booking Sekarang
            </button>
          </div>

          <img
            src='https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1200&auto=format&fit=crop'
            alt='Gaming'
            className='w-full h-full object-cover min-h-100'
          />
        </div>
      </div>
    </section>
  );
}