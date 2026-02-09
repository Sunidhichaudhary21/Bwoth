import { Linkedin, Instagram, Facebook, Twitter } from 'lucide-react';
import logo from '../assets/logo-footer.webp';

export function Footer() {
  return (
    <footer className="bg-[#1e3a5f] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Side: Logo Text */}
          <a href="#home" className="flex items-center">
            <img src={logo} alt="Bworth logo" className="h-8" />
          </a>

          {/* Middle: Copyright Text */}
          <p className="text-white text-sm text-center md:text-left">
            Powered by ❤️ by BWorth © 2026 .
          </p>

          {/* Right Side: Social Media Logos */}
          <div className="flex items-center gap-4">
            <a 
              href="https://www.linkedin.com/company/bworth-technologies/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#0077b5] hover:text-white transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#E1306C] hover:text-white transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            
            <a 
              href="https://www.facebook.com/people/BWorth" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#1877F2] hover:text-white transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            
            <a 
              href="https://x.com/BworthT" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-black hover:text-white transition-all duration-300"
              aria-label="Twitter / X"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}