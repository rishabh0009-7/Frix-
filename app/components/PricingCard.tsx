import Image from 'next/image';
import Button from './Button';

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export default function PricingCard({ 
  title, 
  price, 
  period, 
  description, 
  features, 
  isPopular = false 
}: PricingCardProps) {
  return (
    <div className={`relative ${
      isPopular 
        ? 'bg-gradient-to-b from-[#a5f60a]/10 to-[#a5f60a]/5 border-[#a5f60a]/30' 
        : 'bg-[#1e1e1e]/50'
    } backdrop-blur-lg border rounded-lg p-8`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-[#a5f60a] text-black text-xs font-medium px-4 py-1 rounded-sm">
            Most Popular
          </span>
        </div>
      )}
      
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-4xl font-bold text-white">{price}</span>
        <span className="text-lg text-[#8e8e8e]">{period}</span>
      </div>
      <p className="text-base text-[#8e8e8e] mb-6">{description}</p>
      
      <div className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3">
            <Image 
              src="/icons/checkmark-circle.svg" 
              alt="Check" 
              width={17} 
              height={17}
              className="w-4 h-4 flex-shrink-0"
              style={{ filter: 'brightness(0) saturate(100%) invert(82%) sepia(89%) saturate(1352%) hue-rotate(25deg) brightness(103%) contrast(96%)' }}
            />
            <span className="text-sm text-[#8e8e8e]">{feature}</span>
          </div>
        ))}
      </div>
      
      <Button 
        variant={isPopular ? 'primary' : 'secondary'}
        className="w-full"
      >
        Get Started
      </Button>
    </div>
  );
}