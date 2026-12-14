import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { DoorId } from './data/portfolioData';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Navbar } from './components/Navbar';
import { PullCord } from './components/PullCord';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectFilter, ProjectShowcase } from './components/ProjectShowcase';
import { StoryTimeline } from './components/StoryTimeline';
import { FooterCTA } from './components/FooterCTA';
import { HireModal } from './components/HireModal';
import { AbilityCardModal } from './components/AbilityCardModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [darkRoom, setDarkRoom] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('all');
  const [activeSection, setActiveSection] = useState('home');
  const [hireOpen, setHireOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  // Sync dark-room theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark-room', darkRoom);
  }, [darkRoom]);

  // Initialize Lenis smooth scroll synced 100% with GSAP ScrollTrigger ticker
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
      const midY = window.innerHeight * 0.45;
      const storyEl = document.getElementById('story');
      const projectsEl = document.getElementById('projects');
      const processEl = document.getElementById('process');

      if (storyEl && storyEl.getBoundingClientRect().top < midY) {
        setActiveSection('story');
      } else if (projectsEl && projectsEl.getBoundingClientRect().top < midY) {
        setActiveSection('projects');
      } else if (processEl && processEl.getBoundingClientRect().top < midY) {
        setActiveSection('process');
      } else {
        setActiveSection('home');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -40, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (doorId: DoorId) => {
    setSelectedCategory(doorId);
    window.setTimeout(() => scrollToElement('projects'), 40);
  };

  return (
    <div className="plaster-bg min-h-screen text-[var(--text-primary)] relative selection:bg-[#5d6e58] selection:text-white">
      {/* Subtle 3D Three.js WebGL Ambient Scene */}
      <AmbientCanvas darkRoom={darkRoom} />

      {/* Top Navigation */}
      <Navbar
        activeSection={activeSection}
        darkRoom={darkRoom}
        onNavigateHome={scrollToTop}
        onSelectCategory={handleSelectCategory}
        onNavigateSection={scrollToElement}
        onOpenHire={() => setHireOpen(true)}
      />

      {/* Interactive Hanging Pull-Cord */}
      <PullCord darkRoom={darkRoom} onToggle={() => setDarkRoom((v) => !v)} />

      {/* Main Content */}
      <main>
        <HeroSection
          darkRoom={darkRoom}
          onOpenHire={() => setHireOpen(true)}
          onSeeWork={() => scrollToElement('projects')}
          onOpenAbilityCard={() => setAbilityOpen(true)}
        />

        <ProcessSection darkRoom={darkRoom} />

        <ProjectShowcase
          selectedCategory={selectedCategory}
          darkRoom={darkRoom}
          onSelectCategory={setSelectedCategory}
          onOpenHire={() => setHireOpen(true)}
        />

        <StoryTimeline darkRoom={darkRoom} />

        <FooterCTA
          onOpenHire={() => setHireOpen(true)}
          onSeeWork={() => scrollToElement('projects')}
          onSelectDoor={handleSelectCategory}
          onNavigateHome={scrollToTop}
          onNavigateStory={() => scrollToElement('story')}
          onOpenAbilityCard={() => setAbilityOpen(true)}
          onBackToTop={scrollToTop}
        />
      </main>

      {/* Floating Scroll-to-Top Circle */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`fixed bottom-6 right-5 sm:right-7 z-40 flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer ${
            darkRoom
              ? 'bg-[#f2efea] text-[#171616]'
              : 'bg-[#171616] text-[#f2efea]'
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Modals */}
      <AbilityCardModal
        open={abilityOpen}
        onClose={() => setAbilityOpen(false)}
        onOpenHire={() => setHireOpen(true)}
      />
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </div>
  );
}

export default App;
