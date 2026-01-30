'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
  image?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Giải pháp thương mại điện tử full-stack với Next.js, TypeScript và tích hợp Stripe. Bao gồm lọc sản phẩm, quản lý giỏ hàng và xác thực người dùng.",
    tags: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
    link: "#",
    github: "https://github.com"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Công cụ quản lý công việc hợp tác được xây dựng với React và Firebase. Cập nhật real-time, hợp tác nhóm và theo dõi năng suất.",
    tags: ["React", "Firebase", "Tailwind CSS", "Redux"],
    link: "#",
    github: "https://github.com"
  },
  {
    id: 3,
    title: "Blog Platform",
    description: "Nền tảng blog headless CMS với Next.js và Contentful. Tối ưu SEO, tải nhanh và typography đẹp mắt.",
    tags: ["Next.js", "Contentful", "MDX", "Vercel"],
    link: "#",
    github: "https://github.com"
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    description: "Bảng điều khiển phân tích real-time với trực quan hóa dữ liệu. Xây dựng với React, Chart.js và Node.js backend API.",
    tags: ["React", "Chart.js", "Node.js", "PostgreSQL"],
    link: "#",
    github: "https://github.com"
  },
];

export default function Projects() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="projects" className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="container mx-auto max-w-7xl">
        <div id="project-detail" aria-hidden="true" className="sr-only">
          Project Detail Anchor
        </div>
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-white">
            Dự Án <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Nổi Bật</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-6">
            Một số dự án tôi đã làm việc, thể hiện kỹ năng và đam mê của tôi
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`group bg-slate-900 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-800 transform hover:-translate-y-2 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Project Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-blue-700 via-purple-700 to-pink-700 overflow-hidden">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/80 text-sm font-medium">Project Preview</div>
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6 lg:p-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-6 leading-relaxed text-base lg:text-lg">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1.5 bg-slate-800 text-blue-200 rounded-lg text-sm font-medium border border-slate-700 hover:border-blue-400 hover:text-blue-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Link 
                    href={project.link}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 text-center shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    Xem Demo
                  </Link>
                  <Link 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 border-2 border-slate-700 text-slate-200 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-300 hover:bg-blue-500/10 transition-all duration-300 text-center transform hover:scale-105"
                  >
                    GitHub
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link 
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 border-2 border-blue-500 text-blue-200 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            Xem Tất Cả Dự Án
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
