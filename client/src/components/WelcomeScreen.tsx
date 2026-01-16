import { motion } from "framer-motion";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import interiorBg from "@assets/stock_images/luxury_modern_interi_fa9835d5.jpg";
import logoImg from "@assets/image_1768546009912.png";
import bgVideo from "@assets/13123420_1080_1920_30fps_1768546590638.mp4";

interface WelcomeScreenProps {
  onEnterCatalog: () => void;
}

export function WelcomeScreen({ onEnterCatalog }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center py-20">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster={interiorBg}
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex flex-col items-center"
        >
          {/* Logo Section */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <img 
              src={logoImg} 
              alt="Aesthetic Homes Logo" 
              className="w-32 h-32 md:w-40 md:h-40 object-contain rounded-full border-2 border-gold/30 p-1"
              data-testid="img-logo"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4"
            data-testid="heading-brand-name"
          >
            <span className="block text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" data-testid="text-brand-name">AESTHETIC HOMES</span>
            <span className="block text-white text-2xl sm:text-3xl tracking-[0.2em] mt-2 font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" data-testid="text-tagline-main">INTERIOR DESIGNING</span>
          </motion.h1>

          {/* Social Icons */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex gap-6 mb-8"
          >
            <a href="#" className="text-white hover:text-white/80 transition-colors drop-shadow-md" data-testid="link-instagram">
              <Instagram className="h-8 w-8" />
            </a>
            <a href="#" className="text-white hover:text-white/80 transition-colors drop-shadow-md" data-testid="link-facebook">
              <Facebook className="h-8 w-8" />
            </a>
            <a href="#" className="text-white hover:text-white/80 transition-colors drop-shadow-md" data-testid="link-youtube">
              <Youtube className="h-8 w-8" />
            </a>
          </motion.div>

          {/* Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-12"
          >
            <Button
              size="lg"
              onClick={onEnterCatalog}
              className="bg-white hover:bg-white/90 text-[#513B33] font-bold px-10 py-7 text-xl gap-3 rounded-full shadow-xl shadow-black/40 group border-2 border-white"
              data-testid="button-view-catalog"
            >
              EXPLORE CATALOG
            </Button>
          </motion.div>

          {/* Rating Section */}
          <div className="mb-12 text-center">
            <p className="text-white font-semibold text-lg mb-2 drop-shadow-md">Rate our Designs on Google</p>
            <div className="flex justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-4xl text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">★</span>
              ))}
            </div>
          </div>

          {/* Address and Contact Section */}
          <div className="space-y-6 w-full max-w-sm">
            <div className="flex flex-col items-center gap-2">
              <div className="px-4 py-1 bg-white/10 backdrop-blur-sm border border-white/40 rounded-full text-white text-[10px] font-bold tracking-widest uppercase">
                ADDRESS
              </div>
              <p className="text-white text-sm font-medium leading-relaxed drop-shadow-md text-center" data-testid="text-address">
                Shop No 30, Mayuresh Delta, Plot No-1, Sector-10/B,<br />
                Ulwe, Navi Mumbai, Maharashtra 410206
              </p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="px-4 py-1 bg-white/10 backdrop-blur-sm border border-white/40 rounded-full text-white text-[10px] font-bold tracking-widest uppercase">
                CONTACT
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <a href="tel:+919594789823" className="text-white hover:text-white/80 transition-colors text-xl font-bold drop-shadow-md" data-testid="text-phone">
                  +91 9594789823
                </a>
                <p className="text-white text-xs font-medium drop-shadow-md">info@aesthetichomes.in</p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-white/40 text-[10px] uppercase tracking-widest">
            Developed By<br />
            <span className="text-white/60 font-medium">AIRAVATA TECHNOLOGIES</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
