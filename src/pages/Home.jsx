import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-12 text-center">
      <section className="flex flex-col md:flex-row items-center justify-center gap-8 py-12">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-light mb-4">Membangun Ekosistem Digital Masa Depan</h1>
          <p className="text-lg text-dark mb-6">
            Di Teknologi Kawasan Abadi, kami merancang solusi teknologi yang tangguh, berkelanjutan, dan siap menghadapi tantangan zaman.
          </p>
          <Link to="/services" className="bg-accent text-primary hover:bg-opacity-80 font-bold py-3 px-6 rounded transition-colors">
            Jelajahi Layanan Kami
          </Link>
        </div>
        <div className="md:w-1/2">
            <img src="/images/hero-illustration.svg" alt="Ilustrasi Teknologi" className="w-full h-auto rounded-lg" />
        </div>
      </section>
    </div>
  );
};

export default Home;