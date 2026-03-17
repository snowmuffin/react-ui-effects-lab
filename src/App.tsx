import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HoverCard from './levels/level1-basics/01-HoverCard/HoverCard';
import LoadingSpinner from './levels/level1-basics/02-LoadingSpinner/LoadingSpinner';
import ToggleSwitch from './levels/level1-basics/03-ToggleSwitch/ToggleSwitch';
import SkeletonUI from './levels/level2-animations/04-SkeletonUI/SkeletonUI';
import RippleButton from './levels/level2-animations/05-RippleButton/RippleButton';
import AccordionMenu from './levels/level2-animations/06-AccordionMenu/AccordionMenu';
import ScrollReveal from './levels/level3-scroll/07-ScrollReveal/ScrollReveal';
import ParallaxHero from './levels/level3-scroll/08-ParallaxHero/ParallaxHero';
import ScrollProgress from './levels/level3-scroll/09-ScrollProgress/ScrollProgress';
import MagneticButton from './levels/level4-interactions/10-MagneticButton/MagneticButton';
import DragCards from './levels/level4-interactions/11-DragCards/DragCards';
import PageTransition from './levels/level4-interactions/12-PageTransition/PageTransition';
import ParticleBackground from './levels/level5-canvas/13-ParticleBackground/ParticleBackground';
import ConfettiExplosion from './levels/level5-canvas/14-ConfettiExplosion/ConfettiExplosion';
import CursorTrail from './levels/level5-canvas/15-CursorTrail/CursorTrail';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/01-hover-card" replace />} />
        <Route path="/01-hover-card" element={<HoverCard />} />
        <Route path="/02-loading-spinner" element={<LoadingSpinner />} />
        <Route path="/03-toggle-switch" element={<ToggleSwitch />} />
        <Route path="/04-skeleton-ui" element={<SkeletonUI />} />
        <Route path="/05-ripple-button" element={<RippleButton />} />
        <Route path="/06-accordion-menu" element={<AccordionMenu />} />
        <Route path="/07-scroll-reveal" element={<ScrollReveal />} />
        <Route path="/08-parallax-hero" element={<ParallaxHero />} />
        <Route path="/09-scroll-progress" element={<ScrollProgress />} />
        <Route path="/10-magnetic-button" element={<MagneticButton />} />
        <Route path="/11-drag-cards" element={<DragCards />} />
        <Route path="/12-page-transition" element={<PageTransition />} />
        <Route path="/13-particle-background" element={<ParticleBackground />} />
        <Route path="/14-confetti-explosion" element={<ConfettiExplosion />} />
        <Route path="/15-cursor-trail" element={<CursorTrail />} />
      </Route>
    </Routes>
  );
}
