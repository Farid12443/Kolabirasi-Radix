export default function ConsoleSection({ consoles }) {
  return (
    <section id='console' className='bg-slate-900 py-20'>
      <div className='max-w-7xl mx-auto px-6'>
        <h2 className='text-4xl md:text-5xl font-bold mb-14'>
          Pilihan Console Gaming
        </h2>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {consoles.map((console, index) => (
            <div
              key={index}
              className='bg-slate-950 rounded-3xl overflow-hidden border border-slate-800'
            >
              <img
                src={console.image}
                alt={console.name}
                className='w-full h-64 object-cover'
              />

              <div className='p-6'>
                <h3 className='text-2xl font-bold mb-3'>{console.name}</h3>
                <p className='text-blue-400'>{console.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}