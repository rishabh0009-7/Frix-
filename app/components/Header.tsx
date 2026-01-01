'use client';

import Link from 'next/link';

export default function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-black/80 border-b border-[#3c3c3c]">
      <div className="container-custom">
        <div className="flex items-center justify-between h-[65px]">
          <Link href="/" className="text-xl font-bold text-white">
            Frix Studio
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('process')}
              className="text-sm text-[#8e8e8e] hover:text-white transition-colors"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('benefits')}
              className="text-sm text-[#8e8e8e] hover:text-white transition-colors"
            >
              Benefits
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm text-[#8e8e8e] hover:text-white transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-sm text-[#8e8e8e] hover:text-white transition-colors"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm text-[#8e8e8e] hover:text-white transition-colors"
            >
              FAQ
            </button>
          </nav>

          <button className="bg-[#a5f60a] text-black px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-[#8fd008] transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}