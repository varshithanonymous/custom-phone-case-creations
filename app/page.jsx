'use client';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll-triggered animation with Intersection Observer
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="container">
      {/* Hero Section */}
      <section id="hero" className="hero">
        <h1>Create Your Perfect Phone Case</h1>
        <p>Personalized. Eco-Friendly. Uniquely Yours.</p>
        <button>Start Designing</button>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Features</h2>
        <ul>
          <li>Custom Designs</li>
          <li>Sustainable Materials</li>
        </ul>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
      </section>
    </main>
  );
}