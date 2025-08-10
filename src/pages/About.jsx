import React from 'react';

const About = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-accent">Tentang Kami</h1>
      <div className="bg-secondary p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-light mb-3">Misi Kami</h2>
        <p className="text-dark leading-relaxed">
          Misi kami adalah memberdayakan bisnis dan komunitas melalui inovasi teknologi yang berkelanjutan. Kami percaya pada kekuatan teknologi untuk menciptakan masa depan yang lebih baik, lebih efisien, dan lebih terhubung. Di Teknologi Kawasan Abadi, kami berkomitmen untuk menyediakan solusi yang tidak hanya canggih tetapi juga abadi—dirancang untuk tumbuh dan beradaptasi.
        </p>
      </div>
      <div className="bg-secondary p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-light mb-3">Visi Kami</h2>
        <p className="text-dark leading-relaxed">
          Menjadi mitra teknologi terdepan di kawasan ini, yang dikenal karena integritas, inovasi, dan komitmen kami terhadap keberhasilan klien. Kami bercita-cita membangun ekosistem digital yang kuat yang mendorong pertumbuhan ekonomi dan kemajuan sosial secara berkelanjutan.
        </p>
      </div>
    </div>
  );
};

export default About;