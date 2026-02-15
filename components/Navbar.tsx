'use client';

import { useState, useEffect } from 'react';
import { Switch } from './ui/switch';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About me' },
  { id: 'projects', label: 'Projects' },
  { id: 'cv', label: 'CV' },
] as const;

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          if (id) setActiveSection(id);
        });
      },
      { root: main, rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const playSound = () => {
    const audio = new Audio("/click.mp3");
    audio.play();
  };

  const scrollToSection = (id: string) => {
    const main = document.querySelector('main');
    const el = document.getElementById(id);
    if (main && el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="hidden md:flex justify-between flex-1 max-w-40 flex-col md:visible">
      <div>
        <h1 className="text-5xl font-black font-sans">
          LC
        </h1>
      </div>
      <ul className='flex flex-col font-light text-base font-sans gap-5'>
        {SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onMouseEnter={playSound}
            onClick={() => scrollToSection(id)}
            className={`hover:ml-1 hover:text-xl hover:font-normal ease-in-out transition duration-500 transform text-left ${activeSection === id ? 'text-xl font-semibold' : ''}`}
          >
            {label}
          </button>
        ))}
      </ul>

      <div className='flex flex-col gap-2'>
        <h1 className="font-sans font-semibold lg:text-xl md:text-lg ">
          {isDarkMode ? "Sycho Mode" : "Best Mode"}
        </h1>
        <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} />
        <div className='md:text-sm lg:text-base'>
          <p>a.k.a.</p>
          <p>{isDarkMode ? "light mode" : "dark mode"}</p>
        </div>
      </div>
    </nav>
  );
}
