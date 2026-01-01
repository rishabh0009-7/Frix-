'use client';

import { useState } from 'react';
import Image from 'next/image';

interface FAQItemProps {
  question: string;
  answer: string;
  isLast?: boolean;
}

export default function FAQItem({ question, answer, isLast = false }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`bg-[#1e1e1e]/50 backdrop-blur-lg ${!isLast ? 'border-b border-[#3c3c3c]' : ''} rounded-sm`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#1e1e1e]/70 transition-colors"
      >
        <span className="text-sm font-semibold text-white text-left">{question}</span>
        <Image 
          src="/icons/chevron-down.svg" 
          alt="Toggle" 
          width={9} 
          height={5}
          className={`w-3 h-2 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          style={{ filter: 'brightness(0) saturate(100%) invert(59%) sepia(0%) saturate(0%) hue-rotate(180deg) brightness(94%) contrast(87%)' }}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-4">
          <p className="text-sm text-[#8e8e8e] leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}