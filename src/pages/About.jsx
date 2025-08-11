import React from 'react';
import Reveal from '../components/Reveal';
import '../styles/about.css';

export default function About() {
  return (
    <div className="about-container">
      <Reveal>
        <h2>About Me</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p>
          I am Sumith, a passionate developer building creative websites with animations and AI features.
        </p>
      </Reveal>
    </div>
  );
}
