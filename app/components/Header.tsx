'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Detect active section
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#skills', label: 'Service' },
    { href: '#contact', label: 'Contact' },
    {
      label: 'Pages',
      children: [
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Project' },
        { href: '#project-detail', label: 'Project Detail' },
      ],
    },
  ];

  const isLinkActive = (href: string) => activeSection === href.replace('#', '');

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header 
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/90 backdrop-blur-lg shadow-lg border-b border-slate-800' 
          : 'bg-slate-900/70 backdrop-blur-md border-b border-slate-800/60'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
          >
            Portfolio
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              if (!link.children) {
                return (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        isLinkActive(link.href)
                          ? 'text-blue-300 bg-slate-800'
                          : 'text-slate-200 hover:text-blue-300 hover:bg-slate-800/80'
                      }`}
                    >
                      {link.label}
                      {isLinkActive(link.href) && (
                        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full"></span>
                      )}
                    </Link>
                  </li>
                );
              }

              // Dropdown for Pages
              return (
                <li key={link.label} className="relative group">
                  <button
                    className="relative px-4 py-2 rounded-lg font-medium text-slate-200 hover:text-blue-300 hover:bg-slate-800/80 transition-all duration-300 flex items-center gap-1"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    {link.label}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-900 border border-slate-800 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-top">
                    <ul className="py-2">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={`block px-4 py-2 text-sm rounded-lg mx-2 my-1 transition-colors ${
                              isLinkActive(child.href)
                                ? 'text-blue-300 bg-slate-800'
                                : 'text-slate-200 hover:text-blue-300 hover:bg-slate-800/80'
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <ul className="flex flex-col space-y-2 py-4">
            {navLinks.map((link) => {
              if (!link.children) {
                return (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                        isLinkActive(link.href)
                          ? 'text-blue-300 bg-slate-800'
                          : 'text-slate-200 hover:text-blue-300 hover:bg-slate-800/80'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={link.label} className="px-2">
                  <div className="px-2 py-2 text-slate-200 font-semibold">Pages</div>
                  <ul className="space-y-1 pl-2">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={handleLinkClick}
                          className={`block px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                            isLinkActive(child.href)
                              ? 'text-blue-300 bg-slate-800'
                              : 'text-slate-200 hover:text-blue-300 hover:bg-slate-800/80'
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
