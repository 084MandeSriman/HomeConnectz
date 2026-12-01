import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProjectsSection from './home/ProjectsSection.jsx';
import ServicesSection from './home/ServicesSection.jsx';
import './home/home.css';

const benefits = [
  { label: 'Zero brokerage for buyers', icon: 'M3 4h8l9 9-7 7-10-10zM7.5 8h.01' },
  { label: 'Verified projects', icon: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10zM9 12l2 2 4-4' },
  { label: 'End-to-end assistance', icon: 'M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 14a4 4 0 0 1 5 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM17 3a4 4 0 0 1 0 8' },
];

export default function Home() {
  const video = useRef(null);

  useEffect(() => {
    const player = video.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (preference.matches) player.pause();
      else player.play().catch(() => {});
    };
    syncMotion();
    preference.addEventListener('change', syncMotion);
    return () => preference.removeEventListener('change', syncMotion);
  }, []);

  return (
    <>
      <section className="home-video-hero" aria-labelledby="home-hero-title">
        <video ref={video} src="/homecoherovideo.mp4" poster="/images/srivari-aerial.jpg" muted loop playsInline aria-hidden="true" />
        <div className="container home-video-layout">
          <div className="home-video-copy">
            <span className="home-video-location">HomeConnectz · Hyderabad</span>
            <h1 id="home-hero-title">Find a home worth <span>coming back to.</span></h1>
            <p>Explore verified projects from trusted developers, with zero brokerage and personal guidance from shortlist to registration.</p>
            <div className="home-video-actions">
              <a href="#projects">Projects</a>
              <a href="#services">Services</a>
              <Link to="/contact">Contact us</Link>
            </div>
          </div>
          <div className="home-video-side">
            <ul className="home-video-benefits" aria-label="Why choose HomeConnectz">
              {benefits.map(({ label, icon }) => (
                <li key={label}>
                  <span aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ProjectsSection />
      <ServicesSection />
    </>
  );
}
