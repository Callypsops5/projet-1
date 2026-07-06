import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: 'Cupcakes de fête aux fruits rouges',
    description: 'Un dessert élégant, léger et parfait pour les grandes occasions.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80',
    alt: 'layer cake'
  },
  {
    title: 'Bento Cake Signature',
    description: 'Petit format, grande émotion. Parfait pour offrir.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    alt: 'bento cake'
  },
  {
    title: 'Brownie au chocolat',
    description: 'Une création simple, gourmande et pleine de caractère.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    alt: 'trompe oeil cake'
  }
];

function App() {
  const heroRef = useRef(null);
  const manifestoRef = useRef(null);
  const collectionRef = useRef(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    let initialized = false;
    const init = () => {
      if (initialized) return;
      initialized = true;

      const heroTimeline = gsap.timeline();

      heroTimeline
        .from('.subtitle', { y: 20, opacity: 0, duration: 0.8 })
        .from('.title', { y: 40, opacity: 0, duration: 0.9 }, '-=0.4')
        .from('.description', { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.btn', { y: 20, opacity: 0, stagger: 0.15, duration: 0.6 }, '-=0.4')
        .from('.hero-image', { scale: 1.1, opacity: 0, duration: 1 }, '-=0.6');

      gsap.to('.hero-content', {
        y: -120,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'bottom 85%',
          end: 'bottom top',
          scrub: 1
        }
      });

      gsap.to('.hero-image', {
        scaleY: 1,
        scaleX: 1,
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'center center',
          end: 'bottom top',
          scrub: 1
        }
      });

      gsap.from('.manifesto-text h2', {
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: 'top 85%'
        },
        y: 40,
        opacity: 0,
        duration: 1
      });

      gsap.from('.manifesto-text p', {
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: 'top 85%',
          end: 'bottom top',
          scrub: 1
        },
        y: 60,
        opacity: 0,
        stagger: 0.2
      });

      gsap.to('.manifesto-image img', {
        y: -120,
        scale: 1.1,
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: 'top 80%',
          end: 'bottom top',
          scrub: 1
        }
      });

      gsap.from('.collection-title', {
        scrollTrigger: {
          trigger: collectionRef.current,
          start: 'top 85%'
        },
        y: 60,
        opacity: 0,
        duration: 1.2
      });

      gsap.from('.card', {
        scrollTrigger: {
          trigger: collectionRef.current,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1
        },
        y: 100,
        opacity: 1,
        stagger: 0.2,
        immediateRender: false
      });

      gsap.set('.card img', { scaleY: 0.88, scaleX: 0.92, opacity: 1 });

      gsap.to('.card img', {
        scaleY: 1,
        scaleX: 1,
        scrollTrigger: {
          trigger: collectionRef.current,
          start: 'top 85%',
          end: 'bottom top',
          scrub: 1
        }
      });

      ScrollTrigger.refresh();
    };

    if (document.readyState === 'complete') {
      init();
    } else {
      window.addEventListener('load', init);
      return () => window.removeEventListener('load', init);
    }
  }, []);

  const header = useMemo(() => (
    <header className="site-header">
      <div className="header-inner">
        <a href="#hero" className="logo">La fée des gâteaux</a>
        <nav className="main-nav">
          <a href="#hero">Accueil</a>
          <a href="#manifesto">Notre histoire</a>
          <a href="#collection">Nos créations</a>
        </nav>
        <button className="btn primary header-cta" onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>
          Voir la collection
        </button>
      </div>
    </header>
  ), []);

  return (
    <div className={theme === 'dark' ? 'dark app-shell' : 'app-shell'}>
      <button className="theme-toggle" onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}>☾ / ☀</button>
      {header}
      <main>
        <section className="hero hero-animated" id="hero" ref={heroRef}>
          <div className="hero-bg" aria-hidden="true"></div>
          <div className="hero-inner">
            <p className="subtitle">Pâtisseries artisanales — douceur & magie</p>
            <h1 className="animated-title">La fée des gâteaux</h1>
            <p className="description">Des créations gourmandes où chaque gâteau raconte une histoire féerique.</p>
            <div className="buttons">
              <button className="btn primary" onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>Découvrir</button>
              <button className="btn secondary">Commander</button>
            </div>
          </div>
        </section>

        <section className="manifesto" id="manifesto" ref={manifestoRef}>
          <div className="manifesto-text">
            <h2>Un monde de douceur et de magie</h2>
            <p>À La fée des gâteaux, chaque création est pensée comme une petite œuvre d’art. Des textures délicates, des saveurs raffinées, et une touche de magie dans chaque détail.</p>
            <p>Layer cakes, bento cakes ou trompe-l’œil : tout est fait à la main, avec amour et précision.</p>
          </div>
          <div className="cards">
            {cards.map((card, index) => (
              <article className="card" key={index}>
                <img src={card.image} alt={card.alt} />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-about">
            <p><strong>La fée des gâteaux</strong></p>
            <p>Pâtisseries artisanales, création sur mesure et livraison locale.</p>
          </div>
          <div className="footer-links">
            <a href="#hero">Accueil</a>
            <a href="#manifesto">Notre histoire</a>
            <a href="#collection">Nos créations</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
