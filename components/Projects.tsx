'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    slug: 'e-commerce-website',
    name: 'AAMIR FABRICS',
    image: '/images/project-ecommerce.png',
    category: 'WEB DEVELOPMENT',
    size: 'featured',
    year: '2026',
    tech: 'Next.js · TypeScript · Tailwind · Supabase',
    description: 'Full-stack e-commerce for premium unstitched fabrics — storefront, cart, checkout and admin panel.',
  },
  {
    slug: 'dld-alarm-network',
    name: 'DLD ALARM NETWORK',
    image: '/images/project-dld.jpeg',
    category: 'HARDWARE / DLD',
    size: 'horizontal',
    year: '2026',
    tech: '74LS148 · 74LS138 · NE555 · LEDs',
    description: 'Hardware priority alarm system monitoring 8 industrial safety zones at once.',
  },
  {
    slug: 'phishing-awareness',
    name: 'PHISHGUARD',
    image: '/images/project-phishguard.png',
    category: 'CYBERSECURITY',
    size: 'square',
    year: '2026',
    tech: 'HTML5 · CSS3 · JavaScript',
    description: 'Interactive phishing-awareness training — 6 attack types, real examples and a 10-question quiz.',
  },
  {
    slug: 'network-sniffer',
    name: 'NETWORK SNIFFER',
    image: '/images/project-sniffer.jpeg',
    category: 'CYBERSECURITY',
    size: 'square',
    year: '2026',
    tech: 'Python · Scapy · Colorama',
    description: 'Real-time packet capture and analysis — protocols, ports, TTL, TCP flags and top talkers.',
  },
  {
    slug: 'code-alpha',
    name: 'CODE ALPHA',
    image: '/images/project-codealpha.png',
    category: 'SOFTWARE ENGINEERING',
    size: 'square',
    year: '2026',
    tech: 'C++ · OOP · Data Structures',
    description: 'C++ online judge platform — challenges, automated compilation and instant verdicts.',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        },
      }
    );

    const cards = sectionRef.current.querySelectorAll('.bento-card');
    gsap.fromTo(
      cards,
      { y: 60, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      }
    );
  }, []);

  return (
    <section className="projects" id="projects" ref={sectionRef}>
      <div className="projects-title heading-lg" ref={titleRef}>
        PROJECTS
      </div>
      <p className="projects-intro">
        Selected work — real projects, built end to end. Click any card for
        the full case, live site or source code.
      </p>
      <div className="bento-grid">
        {projects.map((project) => (
          <Link
            href={`/projects/${project.slug}`}
            key={project.slug}
            className={`bento-card bento-card--${project.size} bento-card--${project.slug}`}
            data-cursor-text={project.category}
          >
            <div className="bento-card-image-wrap">
              <Image
                src={project.image}
                alt={project.name}
                fill
                sizes={
                  project.size === 'featured'
                    ? '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 60vw'
                    : project.size === 'horizontal'
                    ? '(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 60vw'
                    : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 30vw'
                }
                className="bento-card-image"
              />
            </div>
            <div className="bento-card-overlay">
              <div className="bento-card-top">
                <span className="bento-card-tag">{project.category}</span>
                <span className="bento-card-year">{project.year}</span>
              </div>
              <div className="bento-card-info">
                <h3 className="bento-card-name">{project.name}</h3>
                <p className="bento-card-desc">{project.description}</p>
                <span className="bento-card-tech">{project.tech}</span>
                <span className="bento-card-cta">VIEW PROJECT →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
