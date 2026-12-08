import { lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  usePrefersNoMotion,
  useScrollProgressFallback,
  useScrollRevealFallback,
} from './hooks/useScrollEffects';
import Header from './components/Header';
import Hero from './components/Hero';
import OohShowcase from './components/OohShowcase';
import AboutWork from './components/AboutWork';
import ScrollLoadSlot from './components/ScrollLoadSlot';
import ProjectDialog from './components/ProjectDialog';
import FloatingContactButtons from './components/FloatingContactButtons';

const ServicesGrid = lazy(() => import('./components/ServicesGrid'));
const AtlBtlSection = lazy(() => import('./components/AtlBtlSection'));
const ProjectGallery = lazy(() => import('./components/ProjectGallery'));
const WhyChooseSection = lazy(() => import('./components/WhyChooseSection'));
const ProcessSection = lazy(() => import('./components/ProcessSection'));
const CampaignForm = lazy(() => import('./components/CampaignForm'));
const Footer = lazy(() => import('./components/Footer'));

const SECTION_ORDER = ['services', 'formats', 'projects', 'why-us', 'process', 'contact', 'footer'];

export default function App() {
  const progressRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loadedSections, setLoadedSections] = useState(() => ({
    services: false,
    formats: false,
    projects: false,
    'why-us': false,
    process: false,
    contact: false,
    footer: false,
  }));
  const noMotion = usePrefersNoMotion();

  useScrollProgressFallback(progressRef, noMotion);
  useScrollRevealFallback(noMotion);

  const handleEnterSection = useCallback((sectionId) => {
    setLoadedSections((prev) => {
      if (prev[sectionId]) return prev;
      return { ...prev, [sectionId]: true };
    });
  }, []);

  const unlockUpToSection = useCallback((targetId) => {
    const idx = SECTION_ORDER.indexOf(targetId);
    if (idx === -1) return;
    setLoadedSections((prev) => {
      let changed = false;
      const next = { ...prev };
      for (let i = 0; i <= idx; i += 1) {
        const key = SECTION_ORDER[i];
        if (!next[key]) {
          next[key] = true;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, []);

  useEffect(() => {
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash) unlockUpToSection(initialHash);

    const onHashChange = () => {
      const id = window.location.hash.replace('#', '');
      if (id) unlockUpToSection(id);
    };

    const onAnchorClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href')?.slice(1);
      if (id && SECTION_ORDER.includes(id)) {
        unlockUpToSection(id);
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: noMotion ? 'smooth' : 'auto' });
          }, 90);
        });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', onAnchorClick);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('click', onAnchorClick);
    };
  }, [unlockUpToSection, noMotion]);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero noMotion={noMotion} />
        <section
          className="section section-dark ooh-preview-section"
          id="ooh"
          aria-label="Interactive OOH and Transit Media"
        >
          <div className="container">
            <OohShowcase />
          </div>
        </section>
        <AboutWork />

        <ScrollLoadSlot
          sectionId="services"
          label="360° Advertising Services"
          cards={3}
          isLoaded={loadedSections.services}
          onEnter={handleEnterSection}
        >
          <ServicesGrid noMotion={noMotion} />
        </ScrollLoadSlot>

        <ScrollLoadSlot
          sectionId="formats"
          label="Auto Rickshaw Studio & OOH Formats"
          cards={2}
          isLoaded={loadedSections.formats}
          onEnter={handleEnterSection}
        >
          <AtlBtlSection />
        </ScrollLoadSlot>

        <ScrollLoadSlot
          sectionId="projects"
          label="Executed Pan-India Campaigns"
          cards={3}
          isLoaded={loadedSections.projects}
          onEnter={handleEnterSection}
        >
          <ProjectGallery onSelectProject={setSelectedProject} />
        </ScrollLoadSlot>

        <ScrollLoadSlot
          sectionId="why-us"
          label="Why Choose Viral Vibes"
          cards={3}
          isLoaded={loadedSections['why-us']}
          onEnter={handleEnterSection}
        >
          <WhyChooseSection />
        </ScrollLoadSlot>

        <ScrollLoadSlot
          sectionId="process"
          label="Our Campaign Process"
          cards={3}
          isLoaded={loadedSections.process}
          onEnter={handleEnterSection}
        >
          <ProcessSection />
        </ScrollLoadSlot>

        <ScrollLoadSlot
          sectionId="contact"
          label="Campaign Brief & Contact"
          cards={2}
          isLoaded={loadedSections.contact}
          onEnter={handleEnterSection}
        >
          <CampaignForm />
        </ScrollLoadSlot>
      </main>

      <ScrollLoadSlot
        sectionId="footer"
        label="Footer"
        cards={1}
        isLoaded={loadedSections.footer}
        onEnter={handleEnterSection}
      >
        <Footer />
      </ScrollLoadSlot>

      <ProjectDialog
        activeProject={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <FloatingContactButtons />
    </>
  );
}
