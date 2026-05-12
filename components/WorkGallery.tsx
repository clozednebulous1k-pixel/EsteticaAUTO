import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  cat: string;
  year: string;
  img: string;
}

/** Uma foto diferente por card (nenhuma URL repetida no site). */
const projects: Project[] = [
  {
    id: 1,
    title: 'VW Golf GTI',
    cat: 'Estética em sedã esportivo',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1679252056203-57edec7a7879?auto=format&fit=crop&q=85&w=2400',
  },
  {
    id: 2,
    title: 'VW Golf GTI',
    cat: 'Evento + acabamento vermelho',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1762028160950-243016d60dbe?auto=format&fit=crop&q=85&w=2400',
  },
  {
    id: 3,
    title: 'Audi (linha Q5)',
    cat: 'Pista + brilho molhado',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1762028160293-7a11c61b9b43?auto=format&fit=crop&q=85&w=2400',
  },
  {
    id: 4,
    title: 'Toyota Hilux',
    cat: 'Uso severo + detailing',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1632107504567-8d0601fcc0c1?auto=format&fit=crop&q=85&w=2400',
  },
  {
    id: 5,
    title: 'VW Golf GTI',
    cat: 'Detalhe de lanternas',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1679252046143-48fe8e318489?auto=format&fit=crop&q=85&w=2400',
  },
  {
    id: 6,
    title: 'Audi',
    cat: 'Grade + black piano',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1762028159551-63c2d2327988?auto=format&fit=crop&q=85&w=2400',
  },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="group cursor-pointer">
      <div className="work-card-inner relative overflow-hidden aspect-[4/5] mb-6">
        <img 
          src={project.img} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:opacity-0 transition-opacity duration-500"></div>
      </div>
      <div className="flex justify-between items-end border-b border-white/20 pb-4">
        <div>
          <h3 className="text-4xl md:text-5xl font-heading mb-1">{project.title}</h3>
          <span className="text-sm font-mono text-gray-400">{project.cat}</span>
        </div>
        <span className="text-sm font-mono">{project.year}</span>
      </div>
    </div>
  );
};

export default function WorkGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect: Left column moves slower, Right column moves faster
      if (window.innerWidth > 768) {
        gsap.to(leftColRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });

        gsap.to(rightColRef.current, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      }

      // Card reveals
      gsap.utils.toArray('.work-card-inner').forEach((card: any) => {
        gsap.fromTo(card, 
          { scale: 0.9, opacity: 0.5 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "top 50%",
              scrub: 1
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projetos" className="relative bg-[#050505] text-white py-24 overflow-hidden">
      <div className="container">
        <div className="mb-24 flex flex-col items-center text-center">
           <h2 className="text-[12vw] leading-[0.8] font-heading font-black mix-blend-exclusion z-10">
             PROJETOS
           </h2>
           <h2 className="text-[12vw] leading-[0.8] font-heading font-black text-transparent stroke-text z-10 -mt-4 md:-mt-10">
             RECENTES
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 px-4 md:px-12">
          
          {/* Left Column - Starts normal, moves down slowly */}
          <div ref={leftColRef} className="flex flex-col gap-16 md:gap-32 pt-0 md:pt-24">
            {projects.filter((_, i) => i % 2 === 0).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Right Column - Starts lower, moves up faster */}
          <div ref={rightColRef} className="flex flex-col gap-16 md:gap-32 md:translate-y-24">
            {projects.filter((_, i) => i % 2 !== 0).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}