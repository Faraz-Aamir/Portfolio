'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experience = [
  {
    role: 'CYBER SECURITY INTERN',
    org: 'CODE ALPHA · REMOTE',
    period: '2024–2025',
    description:
      'Worked on network security workflows, vulnerability scanning, and threat vector analysis. Created core security-awareness frameworks.',
  },
  {
    role: 'INDEPENDENT DEVELOPER',
    org: 'SELF-DIRECTED',
    period: '2024–NOW',
    description:
      'Building open-source tools in network automation, packet analysis, and secure full-stack architectures.',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('.experience-item');
    gsap.fromTo(
      items,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  return (
    <section className="experience" id="experience" ref={sectionRef}>
      <div className="experience-title heading-lg">EXPERIENCE</div>
      <div className="experience-list">
        {experience.map((job) => (
          <div className="experience-item" key={job.role}>
            <div className="experience-item-top">
              <h3 className="experience-role">{job.role}</h3>
              <span className="experience-period">{job.period}</span>
            </div>
            <div className="experience-org">{job.org}</div>
            <p className="experience-desc">{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
