import React from 'react';
import Reveal from '../components/Reveal';
import '../styles/ai.css';

export default function AI() {
  return (
    <div className="ai-container">
      <Reveal>
        <h2>AI Services</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p>Get AI-powered suggestions tailored to your needs.</p>
      </Reveal>
    </div>
  );
}
