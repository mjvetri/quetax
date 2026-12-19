import { useState } from 'react';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import ApproachChooser from '../components/ApproachChooser.jsx';
import ModelCatalogue from '../components/ModelCatalogue.jsx';
import AgentCatalogue from '../components/AgentCatalogue.jsx';
import Delivery from '../components/Delivery.jsx';
import ProjectBrief from '../components/ProjectBrief.jsx';
import Footer from '../components/Footer.jsx';

export default function Landing() {
  // Shared so any call-to-action can preselect the project area in the form.
  const [interest, setInterest] = useState('models');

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

