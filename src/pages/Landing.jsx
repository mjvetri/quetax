import { useEffect, useState } from 'react';
import { agentCategories } from '../data/services.js';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import ApproachChooser from '../components/ApproachChooser.jsx';
import ModelCatalogue from '../components/ModelCatalogue.jsx';
import AgentCatalogue from '../components/AgentCatalogue.jsx';
import Delivery from '../components/Delivery.jsx';
import ProjectBrief from '../components/ProjectBrief.jsx';
import Footer from '../components/Footer.jsx';

export default function Landing() {
  // Keep server and initial client markup identical, then apply the guide's selection.
  const [interest, setInterest] = useState(null);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('interest');
    setInterest(agentCategories.some(area => area.interest === requested) ? requested : 'models');
  }, []);

  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero onPick={setInterest} />
        <ApproachChooser />
        <ModelCatalogue />
        <AgentCatalogue onPick={setInterest} />
        <Delivery />
        <ProjectBrief interest={interest} onInterestChange={setInterest} />
      </main>
      <Footer />
    </div>
  );
}

