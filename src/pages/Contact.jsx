import React from 'react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Terima kasih atas pesan Anda! Kami akan segera menghubungi Anda.');
    e.target.reset();
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-accent mb-12">Hubungi Kami</h1>
      <div className="max-w-2xl mx-auto bg-secondary p-8 rounded-lg shadow-lg">
        <p className="text-center text-dark mb-8">
          Punya pertanyaan atau ingin memulai proyek bersama kami? Isi formulir di bawah ini.
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-light">Nama</label>
            <input type="text" id="name" name="name" required className="mt-1 block w-full bg-primary border border-dark rounded-md shadow-sm py-2 px-3 text-light focus:outline-none focus:ring-accent focus:border-accent"/>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-light">Email</label>
            <input type="email" id="email" name="email" required className="mt-1 block w-full bg-primary border border-dark rounded-md shadow-sm py-2 px-3 text-light focus:outline-none focus:ring-accent focus:border-accent"/>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-light">Pesan</label>
            <textarea id="message" name="message" rows="4" required className="mt-1 block w-full bg-primary border border-dark rounded-md shadow-sm py-2 px-3 text-light focus:outline-none focus:ring-accent focus:border-accent"></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="bg-accent text-primary hover:bg-opacity-80 font-bold py-3 px-6 rounded transition-colors">
              Kirim Pesan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;