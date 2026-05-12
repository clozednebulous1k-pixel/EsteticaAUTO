import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';

type LoadingScreenProps = {
  onComplete: () => void;
};

function buildCounter3Digits(): React.ReactNode[] {
  const cells: React.ReactNode[] = [];
  let key = 0;
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 10; j++) {
      cells.push(
        <div key={`c3-${key++}`} className="num">
          {j}
        </div>
      );
    }
  }
  cells.push(
    <div key="c3-final" className="num">
      0
    </div>
  );
  return cells;
}

function animateCounter(counter: Element, duration: number, delay = 0) {
  const first = counter.querySelector('.num');
  if (!first) return;
  const numHeight = first.clientHeight;
  const nums = counter.querySelectorAll('.num');
  const totalDistance = (nums.length - 1) * numHeight;
  gsap.to(counter, {
    y: -totalDistance,
    duration,
    delay,
    ease: 'power2.inOut',
  });
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);

  const counter3Digits = useMemo(() => buildCounter3Digits(), []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      finishedRef.current = true;
      onComplete();
      return;
    }

    document.documentElement.classList.add('loading-screen-active');

    const ctx = gsap.context(() => {
      const counter3 = root.querySelector('.counter-3');
      const counter2 = root.querySelector('.counter-2');
      const counter1 = root.querySelector('.counter-1');

      if (counter3) animateCounter(counter3, 5);
      if (counter2) animateCounter(counter2, 6);
      if (counter1) animateCounter(counter1, 2, 4);

      gsap.to('.digit', {
        top: '-150px',
        stagger: { amount: 0.25 },
        delay: 6,
        duration: 1,
        ease: 'power4.inOut',
      });

      gsap.from('.loader-1', {
        width: 0,
        duration: 6,
        ease: 'power2.inOut',
      });

      gsap.from('.loader-2', {
        width: 0,
        delay: 1.9,
        duration: 2,
        ease: 'power2.inOut',
      });

      gsap.to('.loader', {
        background: 'none',
        delay: 6,
        duration: 0.1,
      });

      gsap.to('.loader-1', {
        rotate: 90,
        y: -50,
        duration: 0.5,
        delay: 6,
        ease: 'power2.inOut',
      });

      gsap.to('.loader-2', {
        x: -75,
        y: 75,
        duration: 0.5,
        delay: 6,
        ease: 'power2.inOut',
      });

      gsap.to('.loader', {
        scale: 40,
        duration: 1,
        delay: 7,
        ease: 'power2.inOut',
      });

      gsap.to('.loader', {
        rotate: 45,
        y: 500,
        x: 2000,
        duration: 1,
        delay: 7,
        ease: 'power2.inOut',
      });

      gsap.to('.loading-screen', {
        opacity: 0,
        duration: 0.5,
        delay: 7.5,
        ease: 'power1.inOut',
        onComplete: () => {
          if (finishedRef.current) return;
          finishedRef.current = true;
          document.documentElement.classList.remove('loading-screen-active');
          onComplete();
        },
      });
    }, root);

    return () => {
      ctx.revert();
      document.documentElement.classList.remove('loading-screen-active');
    };
  }, [onComplete]);

  return (
    <div ref={rootRef} className="loading-screen-root" aria-hidden="true">
      <div className="loading-screen">
        <div className="loader">
          <div className="loader-1 bar" />
          <div className="loader-2 bar" />
        </div>
        <div className="counter">
          <div className="counter-1 digit">
            <div className="num">0</div>
            <div className="num num1offset1">1</div>
          </div>
          <div className="counter-2 digit">
            <div className="num">0</div>
            <div className="num num1offset2">1</div>
            <div className="num">2</div>
            <div className="num">3</div>
            <div className="num">4</div>
            <div className="num">5</div>
            <div className="num">6</div>
            <div className="num">7</div>
            <div className="num">8</div>
            <div className="num">9</div>
            <div className="num">0</div>
          </div>
          <div className="counter-3 digit">{counter3Digits}</div>
        </div>
      </div>
    </div>
  );
}
