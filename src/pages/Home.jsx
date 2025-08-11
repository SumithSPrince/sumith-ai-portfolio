import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/home.css';

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20, // range -10 to 10
      y: (e.clientY / window.innerHeight - 0.5) * 20
    });
  };

  return (
    <div className="home-container" onMouseMove={handleMouseMove}>
      {/* Background gradient */}
      <motion.div 
        className="hero-bg"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`
        }}
      />

      {/* Text content */}
      <motion.div
        className="hero-text"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Hello, I'm <span className="highlight">Sumith</span></h1>
        <p>Creative Developer | AI Enthusiast | Problem Solver</p>
        <motion.button 
          className="cta-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View My Work
        </motion.button>
      </motion.div>
    </div>
  );
}
