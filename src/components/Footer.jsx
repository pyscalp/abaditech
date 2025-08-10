import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8 text-center text-dark">
        <p>&copy; {new Date().getFullYear()} Teknologi Kawasan Abadi. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;