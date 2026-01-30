'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [mounted, setMounted] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setMounted(true);
  }, []);

  const quickLinks = [
    { href: '#home', label: 'Trang chủ' },
    { href: '#about', label: 'Về tôi' },
    { href: '#projects', label: 'Dự án' },
    { href: '#skills', label: 'Kỹ năng' },
    { href: '#contact', label: 'Liên hệ' },
  ];

  const socialLinks = [
    { name: 'GitHub', icon: 'G', href: '#' },
    { name: 'LinkedIn', icon: 'in', href: '#' },
    { name: 'Twitter', icon: 'X', href: '#' },
    { name: 'Facebook', icon: 'f', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-10 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Portfolio
            </h3>
            <p className="text-sm lg:text-base leading-relaxed text-gray-400 mb-6">
              Xây dựng những trải nghiệm web đẹp mắt với các công nghệ hiện đại.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-110 hover:shadow-lg font-bold text-sm"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-lg">Liên Kết Nhanh</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-300 inline-block hover:translate-x-1 transform"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-lg">Tài Nguyên</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 inline-block hover:translate-x-1 transform">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 inline-block hover:translate-x-1 transform">
                  Tài liệu
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 inline-block hover:translate-x-1 transform">
                  Hướng dẫn
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 inline-block hover:translate-x-1 transform">
                  API Reference
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-lg">Liên Hệ</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="mailto:your.email@example.com" className="hover:text-blue-400 transition-colors">
                  ✉️ your.email@example.com
                </a>
              </li>
              <li>
                <a href="tel:+84123456789" className="hover:text-blue-400 transition-colors">
                  📱 +84 123 456 789
                </a>
              </li>
              <li className="pt-2">
                <span>📍 Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t border-gray-700 pt-8 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © {currentYear} <span className="text-white font-semibold">Minh Triet</span>. Tất cả quyền được bảo lưu.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-blue-400 transition-colors">Chính sách bảo mật</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Điều khoản</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <div className="text-center mt-8">
          <a 
            href="#home"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            Về đầu trang
          </a>
        </div>
      </div>
    </footer>
  );
}
