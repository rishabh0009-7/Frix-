import Image from 'next/image';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-[#1e1e1e]/50 backdrop-blur-lg border border-[#3c3c3c] rounded-lg p-8 hover:border-[#8e8e8e] transition-colors">
      <div className="w-12 h-12 rounded-sm bg-[#a5f60a] flex items-center justify-center mb-6">
        <Image 
          src={icon} 
          alt={title} 
          width={20} 
          height={20}
          className="w-5 h-5"
          style={{ filter: 'brightness(0)' }}
        />
      </div>
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <p className="text-sm text-[#8e8e8e] leading-relaxed">{description}</p>
    </div>
  );
}