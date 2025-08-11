import React from 'react';
import Reveal from '../components/Reveal';
import '../styles/projects.css';

export default function Projects() {
  return (
    <div className="projects-container">
      <Reveal>
        <h2>My Projects</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p>Showcasing some of my best work and experiments.</p>
      </Reveal>
    </div>
  );
}
