import React from 'react';

const projects = [
  {
    image: '/images/project-placeholder-1.svg',
    title: 'Platform Cloud Enterprise',
    description: 'Membangun platform cloud pribadi untuk korporasi besar demi meningkatkan keamanan dan efisiensi operasional.'
  },
  {
    image: '/images/project-placeholder-2.svg',
    title: 'Sistem Analitik Prediktif',
    description: 'Mengembangkan model machine learning untuk memprediksi tren pasar bagi perusahaan rintisan di bidang fintech.'
  },
  {
    image: '/images/project-placeholder-3.svg',
    title: 'Inisiatif Green Datacenter',
    description: 'Memberikan konsultasi untuk optimasi konsumsi energi pada pusat data melalui teknologi pendingin cair.'
  }
];

const Portfolio = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-accent mb-12">Portofolio Proyek</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-secondary rounded-lg shadow-lg overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover"/>
            <div className="p-6">
              <h3 className="text-xl font-bold text-light mb-2">{project.title}</h3>
              <p className="text-dark">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;