import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { HumanModelArchitecture } from './components/HumanModelArchitecture';
import { EndlessLoop } from './components/EndlessLoop';
import { EvolutionHumanModel } from './components/EvolutionHumanModel';
import { TemporalWheel } from './components/TemporalWheel';
import { HumanRobotSection } from './components/HumanRobotSection';
import { ResearchChallenge } from './components/ResearchChallenge';
import { Collaboration } from './components/Collaboration';
import { Founder } from './components/Founder';
import { ResearchDocument } from './components/ResearchDocument';
import { Footer } from './components/Footer';
import { CollaborateModal } from './components/CollaborateModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('Research Collaboration');

  const handleOpenCollaborate = (presetTopic = 'Research Collaboration') => {
    setModalTopic(presetTopic);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#06070A] text-[#F4F6FA]">
      <Navbar onOpenCollaborate={handleOpenCollaborate} />

      <main>
        <Hero onOpenCollaborate={handleOpenCollaborate} />
        <ProblemSection />
        <HumanModelArchitecture />
        <EndlessLoop />
        <EvolutionHumanModel />
        <TemporalWheel />
        <HumanRobotSection />
        <ResearchChallenge />
        <Collaboration onOpenCollaborate={handleOpenCollaborate} />
        <Founder />
        <ResearchDocument onOpenCollaborate={handleOpenCollaborate} />
      </main>

      <Footer onOpenCollaborate={handleOpenCollaborate} />

      <CollaborateModal
        open={modalOpen}
        initialTopic={modalTopic}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
