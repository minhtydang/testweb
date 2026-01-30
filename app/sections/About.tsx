'use client';

import { useEffect, useState } from 'react';

export default function About() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const facts = [
    { icon: '📍', label: 'Địa điểm', value: 'Việt Nam' },
    { icon: '💼', label: 'Kinh nghiệm', value: '1+ Năm' },
    { icon: '🚀', label: 'Dự án', value: '20+ Hoàn thành' },
    { icon: '📚', label: 'Học tập', value: 'Không ngừng' },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-white">
            Về <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Tôi</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className={`space-y-6 transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-medium">
                Tôi là một developer đam mê với <span className="text-blue-300 font-semibold">1 năm kinh nghiệm</span> xây dựng các ứng dụng web. 
                Tôi yêu thích việc tạo ra những giải pháp kết hợp giữa thiết kế đẹp mắt và chức năng mạnh mẽ.
              </p>
              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-medium mt-6">
                Hành trình của tôi trong công nghệ bắt đầu từ sự tò mò và đã phát triển thành một sự nghiệp tập trung vào 
                việc học hỏi liên tục và mang lại giá trị cho người dùng và doanh nghiệp.
              </p>
              <p className="text-lg sm:text-xl text-slate-200 leading-relaxed font-medium mt-6">
                Khi không code, tôi thích đóng góp cho các dự án mã nguồn mở, viết các bài viết kỹ thuật, 
                và hướng dẫn các developer mới vào nghề.
              </p>
            </div>
          </div>

          {/* Right Column - Stats & Facts */}
          <div className={`space-y-6 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {/* Quick Facts Grid */}
            <div className="grid grid-cols-2 gap-4">
              {facts.map((fact, index) => (
                <div 
                  key={fact.label}
                  className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl border border-slate-800 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-3xl mb-3">{fact.icon}</div>
                  <h3 className="font-bold text-lg text-white mb-1">{fact.label}</h3>
                  <p className="text-blue-300 font-semibold">{fact.value}</p>
                </div>
              ))}
            </div>

            {/* Additional Info Card */}
            <div className="bg-gradient-to-r from-blue-700 to-purple-700 p-8 rounded-2xl text-white shadow-xl border border-blue-800/60">
              <h3 className="text-2xl font-bold mb-4">Sứ mệnh</h3>
              <p className="text-blue-50 leading-relaxed">
                Tạo ra những sản phẩm công nghệ chất lượng cao, giải quyết các vấn đề thực tế và mang lại trải nghiệm tuyệt vời cho người dùng.
              </p>
            </div>
          </div>
        </div>

        {/* Skills Preview */}
        <div className={`mt-16 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Công nghệ yêu thích</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'MongoDB'].map((tech) => (
                <span 
                  key={tech}
                  className="px-4 py-2 bg-slate-800 rounded-lg text-slate-200 font-medium shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105 border border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
