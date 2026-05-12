import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Troca de foto + palavra a cada N ms (fundo só carros; leve no carregamento vs vídeo). */
const HERO_SLIDE_INTERVAL_MS = 4800;

const HERO_IMG = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=1920`;

/**
 * Cada item = foto (carro) + palavra do título sincronizada.
 * Unsplash — uso conforme licença do site. Se a imagem falhar, `onError` pula para a próxima.
 */
const HERO_SLIDES = [
  { word: 'ESTÉTICA', image: HERO_IMG('photo-1492144534655-ae79c964c9d7') },
  { word: 'PPF', image: HERO_IMG('photo-1503376780353-7e669276fc8b') },
  { word: 'POLIMENTO', image: HERO_IMG('photo-1544636331-e26879cd4d9b') },
  { word: 'BRILHO', image: HERO_IMG('photo-1552519507-da3b142c6e3d') },
  { word: 'CURVAS', image: HERO_IMG('photo-1583121274602-3e2820c69888') },
  { word: 'DETALHE', image: HERO_IMG('photo-1533473359331-0135ef1b58bf') },
] as const;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const headline = HERO_SLIDES[slideIndex].word;

  const goNextSlide = useCallback(() => {
    setSlideIndex((i) => (i + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const id = window.setInterval(goNextSlide, HERO_SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [goNextSlide]);

  useLayoutEffect(() => {
    const layer = bgLayerRef.current;
    if (!layer) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      gsap.set(layer, { opacity: 1 });
      return;
    }
    if (slideIndex === 0) {
      gsap.set(layer, { opacity: 1 });
      return;
    }
    gsap.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power2.out' });
  }, [slideIndex]);

  /** Zoom indo para trás (Ken Burns inverso): começa “mais perto” e afasta até o fim do slide. */
  useLayoutEffect(() => {
    const img = bgImgRef.current;
    if (!img) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      gsap.set(img, { scale: 1.06, transformOrigin: '50% 45%' });
      return;
    }
    gsap.killTweensOf(img);
    gsap.set(img, { scale: 1.22, transformOrigin: '50% 45%' });
    gsap.to(img, {
      scale: 1.04,
      duration: HERO_SLIDE_INTERVAL_MS / 1000,
      ease: 'power1.out',
    });
    return () => {
      gsap.killTweensOf(img);
    };
  }, [slideIndex]);

  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const chars = root.querySelectorAll('.hero-char');
    if (!chars.length) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      gsap.set(chars, { yPercent: 0, opacity: 1, rotateZ: 0 });
      return;
    }

    gsap.killTweensOf(chars);
    gsap.set(chars, { yPercent: 100, opacity: 0, rotateZ: 6 });
    gsap.to(chars, {
      yPercent: 0,
      opacity: 1,
      rotateZ: 0,
      stagger: 0.04,
      duration: 0.55,
      ease: 'power4.out',
      delay: slideIndex === 0 ? 0.4 : 0.05,
    });
  }, [slideIndex, headline]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-fade', {
        opacity: 0,
        y: 20,
        duration: 1,
        stagger: 0.2,
        delay: 1,
      });

      gsap.to('.hero-bg', {
        yPercent: 30,
        scale: 1.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#050505] text-[#e1e1e1]">
      <div className="hero-bg absolute inset-0 z-0 opacity-40">
        <div ref={bgLayerRef} className="absolute inset-0">
          <img
            key={slideIndex}
            ref={bgImgRef}
            src={HERO_SLIDES[slideIndex].image}
            alt=""
            width={1920}
            height={1080}
            decoding="async"
            fetchPriority={slideIndex === 0 ? 'high' : 'low'}
            onError={goNextSlide}
            className="hero-bg-img absolute inset-0 h-full w-full object-cover object-center grayscale contrast-125 will-change-transform"
            aria-hidden="true"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[#050505]/50 mix-blend-multiply" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-6 md:p-12">
        <div className="flex justify-between items-start hero-fade">
          <div className="flex flex-col gap-2 md:gap-3">
            <div className="text-[10px] md:text-xs font-mono uppercase tracking-widest opacity-60">
              ( Desde 2020 )
            </div>
            <div className="hidden md:block text-xs font-mono uppercase tracking-wider opacity-40 max-w-[200px]">
              Estética automotiva<br />
              <span className="text-white/60">& proteção de pintura</span>
            </div>
          </div>
          <div className="hidden md:flex text-right flex-col items-end gap-2 md:gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider opacity-50">Agenda aberta</span>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            </div>
            <div className="text-xs font-mono uppercase tracking-wider opacity-50">São Paulo, SP</div>
            <div className="flex gap-2 mt-2">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs transition-colors hover:bg-white hover:text-black"
              >
                IG
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs transition-colors hover:bg-white hover:text-black"
              >
                WA
              </a>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex absolute right-12 top-1/3 flex-col gap-8 opacity-30 hero-fade">
          <div className="flex flex-col items-end gap-2 text-xs font-mono">
            <div className="h-[1px] w-12 bg-white/40"></div>
            <span className="text-white/60">001</span>
          </div>
          <div className="flex flex-col items-end gap-2 text-xs font-mono">
            <div className="h-[1px] w-8 bg-white/40"></div>
            <span className="text-white/60">002</span>
          </div>
          <div className="flex flex-col items-end gap-2 text-xs font-mono">
            <div className="h-[1px] w-16 bg-white/40"></div>
            <span className="text-white/60">003</span>
          </div>
        </div>

        <div className="relative mb-8 md:mb-12">
          <h1
            ref={titleRef}
            className="text-[10vw] sm:text-[8vw] md:text-[7vw] leading-[1.1] font-heading font-black tracking-tight text-white"
          >
            <div className="flex flex-wrap" key={headline} aria-live="polite">
              {headline.split('').map((char, i) => (
                <span key={`${headline}-${i}`} className="hero-char inline-block origin-bottom will-change-transform">
                  {char}
                </span>
              ))}
            </div>
          </h1>

          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/20 pt-4 hero-fade md:mt-12 md:flex-row md:items-end md:pt-8 md:gap-6">
            <div className="max-w-2xl flex-1">
              <p className="mb-4 text-sm leading-snug text-gray-300 sm:text-base md:mb-6 md:text-xl lg:text-2xl font-serif-italic">
                “Brilho que dura, pintura protegida e curvas que parecem sair do estúdio — sem atalhos, só processo.”
              </p>
              <div className="grid grid-cols-2 gap-3 text-[10px] font-mono uppercase tracking-wider opacity-70 md:grid-cols-4 md:gap-4 md:text-xs">
                <div>
                  <div className="mb-1 text-white/40">Proteção</div>
                  <div>PPF • nano</div>
                </div>
                <div>
                  <div className="mb-1 text-white/40">Acabamento</div>
                  <div>Polimento</div>
                </div>
                <div>
                  <div className="mb-1 text-white/40">Vitrificação</div>
                  <div>Cerâmica SIO₂</div>
                </div>
                <div>
                  <div className="mb-1 text-white/40">Custom</div>
                  <div>Envelopamento</div>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <span className="inline-block cursor-pointer rounded-full border border-white/30 px-6 py-3 text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-white hover:text-black md:px-8 md:py-4 md:text-xs">
                Role a página
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
