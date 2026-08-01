import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import ProblemSection from './components/ProblemSection';
import WorkflowSection from './components/WorkflowSection';
import RolesSection from './components/RolesSection';
import FeaturesSection from './components/FeaturesSection';
import ShowcaseSection from './components/ShowcaseSection';
import IntelligenceSection from './components/IntelligenceSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

const storageKey = 'fi-landing-theme';

export default function App() {
      const [theme, setTheme] = useState(() => localStorage.getItem(storageKey) || 'dark');
      const [showBackToTop, setShowBackToTop] = useState(false);

      useEffect(() => {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(storageKey, theme);
      }, [theme]);

      useEffect(() => {
            const observer = new IntersectionObserver(
                  (entries) => {
                        entries.forEach((entry) => {
                              if (entry.isIntersecting) {
                                    entry.target.classList.add('is-visible');
                              }
                        });
                  },
                  { threshold: 0.18 }
            );

            const nodes = document.querySelectorAll('.reveal');
            nodes.forEach((node) => observer.observe(node));

            return () => observer.disconnect();
      }, []);

      useEffect(() => {
            const handleScroll = () => {
                  setShowBackToTop(window.scrollY > 520);
            };

            handleScroll();
            window.addEventListener('scroll', handleScroll, { passive: true });

            return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      const scrollToTop = () => {
            window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
            });
      };

      return (
            <div className="app-shell">
                  <div className="ambient ambient--one" />
                  <div className="ambient ambient--two" />
                  <Navbar theme={theme} onToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))} />
                  <main>
                        <HeroSection />
                        <TrustStrip />
                        <ProblemSection />
                        <WorkflowSection />
                        <RolesSection />
                        <FeaturesSection />
                        <ShowcaseSection />
                        <IntelligenceSection />
                        <FinalCTASection />
                  </main>
                  <Footer />
                  <button
                        type="button"
                        className={`back-to-top ${showBackToTop ? 'back-to-top--visible' : ''}`}
                        onClick={scrollToTop}
                        aria-label="Back to top"
                  >
                        <span className="back-to-top__halo" />
                        <span className="back-to-top__icon" aria-hidden="true">
                              ↑
                        </span>
                        <span className="back-to-top__label">Back to top</span>
                  </button>
            </div>
      );
}
