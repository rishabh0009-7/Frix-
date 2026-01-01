import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1e1e1e]/50 backdrop-blur-lg border-t border-[#3c3c3c] pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Frix Studio</h3>
            <p className="text-sm text-[#8e8e8e] leading-relaxed mb-6">
              Bringing your dream into reality with innovative design solutions and cutting-edge technology.
            </p>
            <div className="flex gap-4">
              {[...Array(4)].map((_, i) => (
                <button 
                  key={i}
                  className="w-10 h-10 rounded-full bg-[#8e8e8e] flex items-center justify-center hover:bg-[#a5f60a] transition-colors"
                >
                  <Image 
                    src="/icons/social-icon.svg" 
                    alt="Social" 
                    width={17} 
                    height={17}
                    className="w-4 h-4"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Web Design</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Mobile Apps</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Brand Identity</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">E-commerce</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#3c3c3c] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#8e8e8e]">© 2024 Frix Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-[#8e8e8e] hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}