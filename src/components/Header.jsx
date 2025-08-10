import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinkClass = ({ isActive }) =>
    isActive ? 'text-accent' : 'text-light hover:text-accent transition-colors';

  return (
    <header className="bg-primary/80 backdrop-blur-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-accent font-bold text-xl">
              Teknologi Kawasan Abadi
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClass}>Home</NavLink>
              <NavLink to="/about" className={navLinkClass}>Tentang Kami</NavLink>
              <NavLink to="/services" className={navLinkClass}>Layanan</NavLink>
              <NavLink to="/portfolio" className={navLinkClass}>Portofolio</NavLink>
              <NavLink to="/contact" className="bg-accent text-primary hover:bg-opacity-80 font-bold py-2 px-4 rounded transition-colors">Hubungi Kami</NavLink>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-light hover:text-accent focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden pb-4">
            <NavLink to="/" className="block py-2 px-4 text-sm text-light hover:bg-secondary" onClick={() => setIsOpen(false)}>Home</NavLink>
            <NavLink to="/about" className="block py-2 px-4 text-sm text-light hover:bg-secondary" onClick={() => setIsOpen(false)}>Tentang Kami</NavLink>
            <NavLink to="/services" className="block py-2 px-4 text-sm text-light hover:bg-secondary" onClick={() => setIsOpen(false)}>Layanan</NavLink>
            <NavLink to="/portfolio" className="block py-2 px-4 text-sm text-light hover:bg-secondary" onClick={() => setIsOpen(false)}>Portofolio</NavLink>
            <NavLink to="/contact" className="block py-2 px-4 text-sm text-light hover:bg-secondary" onClick={() => setIsOpen(false)}>Hubungi Kami</NavLink>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;