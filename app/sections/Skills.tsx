'use client';

import { useEffect, useState } from 'react';

interface SkillCategory {
  category: string;
  skills: string[];
  icon: string;
}

const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "JavaScript", "Vue.js"],
    icon: "🎨"
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "Python", "PostgreSQL", "MongoDB", "Firebase", "REST API"],
    icon: "⚙️"
  },
  {
    category: "Tools & DevOps",
    skills: ["Git", "Docker", "GitHub Actions", "Vercel", "AWS", "CI/CD"],
    icon: "🛠️"
  },
  {
    category: "Khác",
    skills: ["GraphQL", "SEO", "Testing", "Agile"],
    icon: "📚"
  }
];

const proficiencySkills = [
  { name: "React / Next.js", level: 95, color: "from-blue-500 to-blue-600" },
  { name: "JavaScript / TypeScript", level: 90, color: "from-yellow-500 to-orange-500" },
  { name: "Tailwind CSS", level: 95, color: "from-cyan-500 to-blue-500" },
  { name: "Node.js / Backend", level: 85, color: "from-green-500 to-emerald-500" },
];

export default function Skills() {
  const [mounted, setMounted] = useState(false);
  const [animatedBars, setAnimatedBars] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Trigger bar animation when section is visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimatedBars(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => {
      if (skillsSection) {
        observer.unobserve(skillsSection);
      }
    };
  }, []);

  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-white">
            Kỹ Năng & <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Công Nghệ</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-6">
            Các công nghệ và công cụ tôi sử dụng để biến ý tưởng thành hiện thực
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Skills Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div 
              key={category.category}
              className={`bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-800 hover:border-blue-400/60 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold text-white mb-4">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-200 rounded-lg text-sm font-medium hover:border-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency Section */}
        <div className={`mt-16 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 lg:p-12 border border-slate-800 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-2 text-center">
              Mức Độ Thành Thạo
            </h3>
            <p className="text-slate-300 text-center mb-10">
              Kinh nghiệm và khả năng của tôi với các công nghệ chính
            </p>
            
            <div className="space-y-8 max-w-3xl mx-auto">
              {proficiencySkills.map((skill, index) => (
                <div key={skill.name} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-white text-lg">{skill.name}</span>
                    <span className="text-slate-300 font-bold">{skill.level}%</span>
                  </div>
                  <div className="relative w-full bg-slate-800 rounded-full h-4 overflow-hidden shadow-inner border border-slate-700">
                    <div 
                      className={`bg-gradient-to-r ${skill.color} h-4 rounded-full transition-all duration-1000 ease-out shadow-md ${
                        animatedBars ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ 
                        width: animatedBars ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 200}ms`
                      }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  );
}
