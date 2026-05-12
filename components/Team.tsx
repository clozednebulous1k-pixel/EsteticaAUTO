import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Fotos exclusivas desta seção (não reutilizamos as mesmas URLs do Hero/Serviços/Galeria). */
const team = [
  {
    name: 'Rafael Mota',
    role: 'Head de PPF & alinhamento',
    img: 'https://images.unsplash.com/photo-1641333326784-24a9c21d3c4e?auto=format&fit=crop&q=85&w=1600',
  },
  {
    name: 'Camila Duarte',
    role: 'Detailing & interior premium',
    img: 'https://images.unsplash.com/photo-1679251884095-d6ad5095b8ed?auto=format&fit=crop&q=85&w=1600',
  },
  {
    name: 'Gustavo Alves',
    role: 'Correção & vitrificação',
    img: 'https://images.unsplash.com/photo-1613431909141-5927c9250948?auto=format&fit=crop&q=85&w=1600',
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".team-card", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-[#050505] text-[#e1e1e1]">
      <div className="container">
        <div className="mb-24 text-center">
          <span className="text-xs font-mono uppercase tracking-widest border border-white/20 px-4 py-2 rounded-full">A equipe</span>
          <h2 className="mt-8 text-5xl md:text-7xl">Mãos que<br/>entendem pintura</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div key={i} className="team-card group cursor-pointer">
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="border-t border-white/20 pt-4 flex justify-between items-end">
                <h3 className="text-2xl font-serif-italic">{member.name}</h3>
                <span className="text-xs uppercase tracking-widest text-gray-500">{member.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}