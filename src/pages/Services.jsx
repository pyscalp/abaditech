import React from 'react';

const services = [
  {
    icon: '/images/icon-cloud.svg',
    title: 'Solusi Cloud & DevOps',
    description: 'Infrastruktur cloud yang skalabel, aman, dan otomatis untuk mengakselerasi siklus pengembangan dan memastikan ketersediaan tinggi.'
  },
  {
    icon: '/images/icon-ai.svg',
    title: 'Integrasi AI & Machine Learning',
    description: 'Mengimplementasikan kecerdasan buatan untuk analisis data mendalam, otomatisasi proses, dan pengambilan keputusan yang lebih cerdas.'
  },
  {
    icon: '/images/icon-sustainable.svg',
    title: 'Konsultasi Teknologi Berkelanjutan',
    description: 'Membantu perusahaan mengadopsi teknologi ramah lingkungan dan praktik digital yang efisien untuk pertumbuhan jangka panjang.'
  }
];

const Services = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-accent mb-12">Layanan Kami</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-secondary p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
            <img src={service.icon} alt="" className="h-12 w-12 mx-auto mb-4"/>
            <h3 className="text-xl font-bold text-light mb-2">{service.title}</h3>
            <p className="text-dark">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;