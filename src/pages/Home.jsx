
// =========================
// pages/Home.jsx
// =========================

import Navbar from '../components/Navbar.jsx';
import HeroSection from '../components/HeroSection.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import ConsoleSection from '../components/ConsoleSection.jsx';
import PromoSection from '../components/PromoSection.jsx';
import Footer from '../components/Footer.jsx';

export default function Home() {
  const heroSlides = [
    {
      title: 'Sewa PS Harian',
      subtitle: 'Main bareng teman jadi lebih seru dengan console terbaru.',
      image:
        'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=1600&auto=format&fit=crop',
    },
    {
      title: 'Gaming Setup Premium',
      subtitle: 'Nikmati pengalaman gaming modern dengan performa terbaik.',
      image:
        'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1600&auto=format&fit=crop',
    },
    {
      title: 'Play Without Limits',
      subtitle: 'Console lengkap dengan game favorit untuk semua kalangan.',
      image:
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1600&auto=format&fit=crop',
    },
  ];

  const consoles = [
    {
      name: 'PlayStation 5',
      price: 'Rp 120K / Hari',
      image:
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'PlayStation 4',
      price: 'Rp 80K / Hari',
      image:
        'https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Xbox Series X',
      price: 'Rp 100K / Hari',
      image:
        'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Nintendo Switch',
      price: 'Rp 70K / Hari',
      image:
        'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className='bg-slate-950 text-white min-h-screen'>
      <Navbar />
      <HeroSection slides={heroSlides} />
      <ServicesSection />
      <ConsoleSection consoles={consoles} />
      <PromoSection />
      <Footer />
    </div>
  );
}