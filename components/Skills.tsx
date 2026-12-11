'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'C++', tools: 'OOP · DSA · STL · Systems Programming' },
  { name: 'CYBERSECURITY', tools: 'Wireshark · Nmap · Scapy' },
  { name: 'NETWORK SECURITY', tools: 'TCP/IP · Firewalls · IDS/IPS · Packet Analysis' },
  { name: 'WEB DEVELOPMENT', tools: 'Next.js · React · TypeScript' },
  { name: 'PYTHON', tools: 'Scapy · Automation · Scripting' },
  { name: 'ETHICAL HACKING', tools: 'Kali Linux · OWASP · CTF' },
  { name: 'PROBLEM SOLVING', tools: 'Competitive Programming · CTF' },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('.skill-item');

    gsap.fromTo(
      items,
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
      }
    );
  }, []);

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="skills-title heading-lg">SKILLS</div>
      <div className="skills-list">
        {skills.map((skill, i) => (
          <div className="skill-item" key={skill.name}>
            <div className="skill-item-left">
              <span className="skill-item-name">{skill.name}</span>
              <span className="skill-item-tools">{skill.tools}</span>
            </div>
            <span className="skill-item-index">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
