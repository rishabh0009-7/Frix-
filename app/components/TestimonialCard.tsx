import Image from 'next/image';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  image: string;
}

export default function TestimonialCard({ quote, name, title, image }: TestimonialCardProps) {
  return (
    <div className="bg-[#1e1e1e]/50 backdrop-blur-lg border border-[#3c3c3c] rounded-lg p-8">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Image 
            key={i}
            src="/icons/stars-five.svg" 
            alt="Star" 
            width={16} 
            height={16}
            className="w-4 h-4"
            style={{ filter: 'brightness(0) saturate(100%) invert(82%) sepia(89%) saturate(1352%) hue-rotate(25deg) brightness(103%) contrast(96%)' }}
          />
        ))}
      </div>
      <p className="text-base text-[#8e8e8e] leading-relaxed mb-6">{quote}</p>
      <div className="flex items-center gap-3">
        <Image 
          src={image} 
          alt={name} 
          width={40} 
          height={40}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="text-xs text-[#8e8e8e]">{title}</p>
        </div>
      </div>
    </div>
  );
}