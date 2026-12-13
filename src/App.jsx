import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation.jsx';
import Sections from './components/Sections.jsx';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const introRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const revealTargets = gsap.utils.toArray('[data-reveal]');
      revealTargets.forEach((element) => {
        gsap.fromTo(element,
          { y: 70 },
          {
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', end: 'bottom 20%', toggleActions: 'play none none reverse' },
          },
        );
      });

      const helloTitle = document.querySelector('.hello-mask h1');
      if (helloTitle) {
        gsap.fromTo(helloTitle,
          { scale: 0.76, opacity: 0.45, transformOrigin: '50% 50%' },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.hello-section', start: 'top bottom', end: 'top 18%', scrub: 0.7 },
          },
        );
      }

      const projectVisual = document.querySelector('.project-window');
      if (projectVisual) {
        gsap.fromTo(projectVisual,
          { scale: 0.84, transformOrigin: '50% 50%' },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.projects-section', start: 'top bottom', end: 'top 20%', scrub: 0.8 },
          },
        );
      }

      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        gsap.to(element, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: element.closest('section') || element, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });

      const workLine = document.querySelector('.workflow-progress');
      if (workLine) {
        if (window.innerWidth <= 768) {
          gsap.fromTo(workLine, { scaleY: 0 }, {
            scaleY: 1,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: { trigger: '.workflow-wrap', start: 'top 68%', end: 'bottom 35%', scrub: true },
          });
        } else {
          gsap.fromTo(workLine, { scaleX: 0 }, {
            scaleX: 1,
            transformOrigin: 'left center',
            ease: 'none',
            scrollTrigger: { trigger: '.workflow-wrap', start: 'top 68%', end: 'bottom 35%', scrub: true },
          });
        }
      }

      gsap.utils.toArray('.service-row').forEach((row, index) => {
        gsap.fromTo(row, { x: index % 2 ? 55 : -55 }, {
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 90%', toggleActions: 'play none none reverse' },
        });
      });

      gsap.utils.toArray('.technology-card').forEach((card, index) => {
        gsap.fromTo(card, { y: 50 }, {
          y: 0,
          duration: 0.65,
          delay: (index % 3) * 0.07,
          scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none reverse' },
        });
      });

      gsap.utils.toArray('.process-card').forEach((card, index) => {
        gsap.fromTo(card, { y: 65 }, {
          y: 0,
          duration: 0.75,
          delay: (index % 4) * 0.08,
          scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none reverse' },
        });
      });

      gsap.utils.toArray('.section-heading').forEach((heading) => {
        gsap.fromTo(heading, { x: -18 }, {
          x: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: heading, start: 'top 92%', toggleActions: 'play none none reverse' },
        });
      });

      gsap.utils.toArray('.workflow-head,.process-title,.contact-grid > div:first-child,.about-info > div,.workflow-step').forEach((element, index) => {
        gsap.fromTo(element, { y: 20 }, {
          y: 0,
          duration: 0.55,
          delay: (index % 4) * 0.05,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 92%', toggleActions: 'play none none reverse' },
        });
      });

      gsap.utils.toArray('.editorial-portrait img,.about-photo img').forEach((image) => {
        gsap.fromTo(image, { scale: 0.94, transformOrigin: '50% 50%' }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: image.closest('section'), start: 'top bottom', end: 'top 18%', scrub: 0.7 },
        });
      });

      gsap.utils.toArray('.hero-buttons,.project-actions,.contact-links').forEach((action, index) => {
        gsap.fromTo(action, { y: 18 }, {
          y: 0,
          duration: 0.55,
          delay: index * 0.06,
          ease: 'power2.out',
          scrollTrigger: { trigger: action.closest('section'), start: 'top 84%', toggleActions: 'play none none reverse' },
        });
      });

      const statementSection = document.querySelector('.statement-section');
      const statementItems = gsap.utils.toArray('.statement-item');
      if (statementSection && statementItems.length) {
        const isDesktop = window.matchMedia('(min-width: 769px)').matches;
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: statementSection,
            start: isDesktop ? 'top top' : 'top 30%',
            end: isDesktop ? `+=${statementItems.length * 75}%` : 'bottom 30%',
            pin: isDesktop,
            pinSpacing: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        gsap.set(statementItems, { autoAlpha: 0, filter: 'blur(10px)', y: 24, scale: 0.82, transformOrigin: '50% 50%' });
        timeline.set(statementItems[0], { autoAlpha: 1, filter: 'blur(0px)', y: 0, scale: 1 });
        statementItems.slice(1).forEach((item, index) => {
          const previous = statementItems[index];
          const transitionAt = index + 0.85;
          timeline.to(previous, { autoAlpha: 0, filter: 'blur(10px)', y: -24, scale: 1.12, duration: 0.45 }, transitionAt);
          timeline.fromTo(item,
            { autoAlpha: 0, filter: 'blur(10px)', y: 24, scale: 0.82 },
            { autoAlpha: 1, filter: 'blur(0px)', y: 0, scale: 1, duration: 0.55 },
            transitionAt + 0.1,
          );
        });
      }
    });

    let refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const refresh = () => {
      window.cancelAnimationFrame(refreshFrame);
      refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh, { once: true });
    return () => {
      window.cancelAnimationFrame(refreshFrame);
      window.removeEventListener('resize', refresh);
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  const replayIntro = () => {
    introRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="portfolio-shell">
      <Navigation menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Sections
          replayIntro={replayIntro}
          introRef={introRef}
        />
      </main>
    </div>
  );
}

export default App;
