import React from 'react';
import Reveal from '../components/Reveal';
import '../styles/contact.css';

export default function Contact() {
  return (
    <div className="contact-container">
      <Reveal>
        <h2>Contact Me</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p>Email: yourname@example.com</p>
      </Reveal>
    </div>
  );
}
