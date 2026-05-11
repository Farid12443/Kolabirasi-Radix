export default function ServicesSection() {
  const services = ['PS5 Ready', 'Game Lengkap', 'Support 24 Jam', 'Harga Terjangkau'];

  return (
    <section id='services' className='max-w-7xl mx-auto px-6 py-20'>
      <div className='text-center mb-14'>
        <h2 className='text-4xl md:text-5xl font-bold mb-5'>Kenapa Pilih Kami?</h2>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {services.map((service, index) => (
          <div
            key={index}
            className='bg-slate-900 border border-slate-800 rounded-3xl p-8'
          >
            <div className='text-3xl mb-5'>🎮</div>
            <h3 className='text-xl font-semibold'>{service}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}