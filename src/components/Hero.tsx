import React from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreProducts: () => void;
  onJoinReseller: () => void;
}

export default function Hero({ onExploreProducts, onJoinReseller }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-[#F2F2F2]/40 dark:bg-zinc-950 pt-10 pb-20 md:py-28 transition-colors duration-300">
      
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80002008_1px,transparent_1px),linear-gradient(to_bottom,#80002008_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Ambient background glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#800020]/5 rounded-full blur-3xl"></div>
      <div className="absolute top-20 right-0 w-80 h-80 bg-[#800020]/5 rounded-full blur-3xl"></div>

      {/* --- 3 Decorative Background Animated Full-Height rectangular Panels (Task 3) --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 h-[130%] -mt-[15%] w-full px-4 sm:px-8 opacity-85 dark:opacity-75">
          
          {/* Panel 1: Linen Premium (Cream/Beige) */}
          <motion.div 
            className="relative h-full w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#800020]/10 shadow-sm"
            animate={{ y: [0, -60, 0] }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            <img 
              src="/assets/img/gambar1.jpg" 
              alt="Premium linen fabric panel" 
              className="w-full h-full object-cover filter brightness-105 contrast-100"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Panel 2: Fleece / Cotton Premium (Maroon/Crimson) */}
          <motion.div 
            className="relative h-full w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#800020]/10 shadow-md"
            animate={{ y: [-60, 0, -60] }}
            transition={{ 
              duration: 24, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            <img 
              src="/assets/img/gambar2.jpg" 
              alt="Burgundy wool knit panel" 
              className="w-full h-full object-cover filter brightness-105 contrast-100"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Panel 3: Denim / Indigo Canvas (Navy/Gray) */}
          <motion.div 
            className="relative h-full w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#800020]/10 shadow-sm"
            animate={{ y: [-20, -80, -20] }}
            transition={{ 
              duration: 28, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            <img 
              src="/assets/img/gambar3.jpg" 
              alt="Indigo canvas panel" 
              className="w-full h-full object-cover filter brightness-105 contrast-100"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>

        {/* Elegant transparent gradient mask covering the hero area to guarantee readability of the text on the left while keeping the animated panels fully bright on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F2F2F2]/80 via-[#F2F2F2]/50 to-transparent dark:from-zinc-950/85 dark:via-zinc-950/40 dark:to-transparent transition-colors duration-300"></div>
        {/* Universal Bottom Gradient Mask: fades bottom edge smoothly */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#F2F2F2]/40 dark:to-zinc-950"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Content Wrapper */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800020]/10 dark:bg-[#800020]/20 border border-[#800020]/15 dark:border-[#800020]/30 animate-fadeIn">
              <span className="w-2 h-2 rounded-full bg-[#800020] animate-pulse"></span>
              <span className="text-xxs font-extrabold text-[#800020] dark:text-red-400 uppercase tracking-widest">
                Loomitex Textile Modern
              </span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
               Temukan Supplier Tekstil<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#800020] to-[#b5495b] dark:from-red-400 dark:to-maroon-400">
                 Terpercaya di Indonesia 
                </span> <br />
                Bersama Loomitex
              </h1>

              {/* Subtitle */}
              <p className="max-w-xl text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans font-medium">
               Menghubungkan supplier tekstil terpercaya dengan pelaku usaha dalam satu platform. Temukan berbagai pilihan kain berkualitas dan nikmati proses transaksi yang cepat, aman, serta efisien.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <button
                id="hero-btn-primary"
                onClick={onJoinReseller}
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-[#800020] hover:bg-[#6b001a] text-white font-bold rounded-xl shadow-lg shadow-[#800020]/15 hover:shadow-[#800020]/30 transition-all transform hover:-translate-y-0.5 cursor-pointer text-center text-sm"
              >
                Gabung Sekarang
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
              
              <button
                id="hero-btn-secondary"
                onClick={onExploreProducts}
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-zinc-950 dark:text-white border border-gray-200 dark:border-zinc-850 font-bold rounded-xl transition-all shadow-sm cursor-pointer text-center text-sm"
              >
                <ShoppingBag className="h-4.5 w-4.5 text-[#800020] dark:text-red-400" />
                Jelajahi Katalog
              </button>
            </div>

            {/* Stats Trust Badges */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-zinc-800 w-full max-w-lg">
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white font-display">1.2k+</p>
                <p className="text-xxs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Supplier Aktif</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white font-display">15k+</p>
                <p className="text-xxs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Kain Pilihan</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white font-display">5k+</p>
                <p className="text-xxs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Mitra Reseller</p>
              </div>
            </div>

          </div>

          {/* Right Column (For Desktop - spacing placeholder to balance layout since background handles the decoration) */}
          <div className="lg:col-span-5 relative z-10 hidden lg:block h-[400px]"></div>

        </div>
      </div>
    </div>
  );
}
