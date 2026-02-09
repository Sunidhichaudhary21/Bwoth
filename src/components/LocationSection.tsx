import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Phone, Mail, Star, ChevronDown, ChevronUp } from 'lucide-react';

export function LocationSection() {
  // Collapsed by default
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="contact" className="relative py-24 bg-[#0f172a] text-white border-t border-white/5">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* --- HEADER --- */}
        <div className="mb-12 text-center lg:text-left">
            <span className="text-emerald-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                Visit HQ
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif">
                Where the <span className="text-emerald-400">Action Happens.</span>
            </h2>
        </div>

        {/* --- MAP CONTAINER --- */}
        <div className="relative w-full h-[500px] lg:h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group isolate">
            
            {/* 1. GOOGLE STYLE TOP CARD */}
            <div className="absolute top-4 left-4 z-20 bg-white p-4 rounded shadow-lg max-w-[280px] sm:max-w-[320px] w-full">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg text-gray-900 leading-tight">Minarch Tower</h3>
                        <p className="text-xs text-gray-500 mt-1">4, Sector 44 Rd, Kanahi, Gurugram, Haryana 122003</p>
                    </div>
                    <a 
                        href="https://www.google.com/maps/dir//Minarch+Tower,+4,+Sector+44+Rd,+Kanahi,+Gurugram,+Haryana+122003" 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex flex-col items-center justify-center ml-4 group cursor-pointer min-w-[50px]"
                    >
                        <div className="w-7 h-7 rounded-full border border-blue-600 flex items-center justify-center bg-transparent group-hover:bg-blue-50 transition-colors">
                            <Navigation className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
                        </div>
                        <span className="text-[10px] text-blue-600 mt-1 font-medium">Directions</span>
                    </a>
                </div>
                <div className="flex items-center mt-2 space-x-2">
                    <span className="text-sm font-medium text-gray-700">4.1</span>
                    <div className="flex text-orange-400">
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 text-gray-300 fill-gray-300" />
                    </div>
                    <a href="https://www.google.com/maps/place/Minarch+Tower/@28.4548867,77.0699217,17z/data=!4m8!3m7!1s0x390d18907b8b28a9:0x877051752251368c!8m2!3d28.454882!4d77.0721104!9m1!1b1!16s%2Fg%2F11b6g9x4z9?entry=ttu" target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:underline">
                        29 reviews
                    </a>
                </div>
            </div>

            {/* 2. IFRAME */}
            <iframe 
                src="https://maps.google.com/maps?q=Minarch+Tower+Gurugram&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full opacity-90 hover:opacity-100 transition-opacity duration-500 relative z-0"
            ></iframe>

            {/* 3. COLLAPSIBLE INFO CARD */}
            <motion.div 
                layout 
                initial={false}
                // Ensure z-index is high enough (z-30) to sit above the iframe
                className="absolute bottom-6 left-6 right-6 lg:right-auto lg:bottom-12 lg:left-12 bg-[#050914]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-30 lg:max-w-sm"
            >
                {/* FIX: Changed outer element to <button> for proper mobile touch handling.
                   Removed the inner <button> around the Chevron to prevents click conflicts.
                */}
                <button
                    type="button"
                    className="w-full p-5 flex items-center justify-between cursor-pointer active:bg-white/5 transition-colors text-left focus:outline-none"
                    onClick={() => setIsExpanded(!isExpanded)}
                >
                    <div className="flex items-center gap-3 lg:gap-4">
                        <div className="p-2 rounded-full bg-emerald-500/20 text-emerald-400">
                            <MapPin className="w-5 h-5" />
                        </div>
                        <h3 className="text-base lg:text-lg font-bold text-white">Bworth HQ</h3>
                    </div>
                    
                    {/* Just the icon here, no nested button */}
                    <div className="text-gray-400">
                        {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                    </div>
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="px-5 pb-6 lg:px-6 lg:pb-8"
                        >
                            <div className="lg:ml-[52px]"> 
                                <p className="text-gray-400 text-sm leading-relaxed mb-2">
                                    Minarch Tower 4, Sector 44 Rd,<br/>
                                    Kanahi, Gurugram,<br/>
                                    Haryana 122003
                                </p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3 text-gray-400 text-sm">
                                        <Phone className="w-4 h-4 text-emerald-500" />
                                        <span>+91-8826668050</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-400 text-sm">
                                        <Mail className="w-4 h-4 text-emerald-500" />
                                        <span>info@bworth.co.in</span>
                                    </div>
                                </div>
                                
                                <a 
                                    href="https://www.google.com/maps/dir//Minarch+Tower,+4,+Sector+44+Rd,+Kanahi,+Gurugram,+Haryana+122003" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
                                    // Stop propagation so clicking this button doesn't trigger the collapse
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Navigation className="w-4 h-4" />
                                    Get Directions
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </motion.div>

        </div>
      </div>
    </section>
  );
}