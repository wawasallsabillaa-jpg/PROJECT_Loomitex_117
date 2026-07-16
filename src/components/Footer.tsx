import React from 'react';
import { Layers, Mail, Phone, MapPin, Instagram, Youtube, ArrowUpRight } from 'lucide-react';
import { LoomitexLogoWithText } from './BrandLogo';

interface FooterProps {
  onNavigate: (tab: any) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-900 text-zinc-300 border-t border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Brand Column (4 Cols) */}
          <div className="md:col-span-4 flex flex-col space-y-4 items-start text-left">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onNavigate('home')}>
              <LoomitexLogoWithText />
            </div>
            
            <p className="text-sm text-zinc-400 leading-relaxed font-sans max-w-sm">
              Loomitex adalah platform ekosistem digital tekstil di Indonesia yang menyatukan supplier kain, industri konveksi, reseller, dan pemilik brand fashion dalam satu ekosistem digital yang modern dan efisien.
            </p>

            {/* Social Medias */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 bg-zinc-800 hover:bg-blue-600 hover:text-white rounded-lg transition-colors text-zinc-400" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-zinc-800 hover:bg-blue-600 hover:text-white rounded-lg transition-colors text-zinc-400" aria-label="Youtube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column (3 Cols) */}
          <div className="md:col-span-3 flex flex-col space-y-4 items-start text-left">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Navigasi Platform
            </h4>
            <div className="flex flex-col space-y-2.5 text-sm">
              <button onClick={() => onNavigate('home')} className="hover:text-blue-400 transition-colors text-left flex items-center gap-1">
                Beranda Utama
              </button>
              <button onClick={() => onNavigate('marketplace')} className="hover:text-blue-400 transition-colors text-left flex items-center gap-1">
                Marketplace Bahan Kain
              </button>
              <button onClick={() => onNavigate('suppliers')} className="hover:text-blue-400 transition-colors text-left flex items-center gap-1">
                Katalog Supplier & Konveksi
              </button>
              <button onClick={() => onNavigate('fashion')} className="hover:text-blue-400 transition-colors text-left flex items-center gap-1">
                Inspirasi Fashion Tren
              </button>
              <button onClick={() => onNavigate('reseller')} className="hover:text-blue-400 transition-colors text-left flex items-center gap-1 text-emerald-400 font-semibold">
                Reseller Center <ArrowUpRight className="h-3 w-3 inline" />
              </button>
            </div>
          </div>

          {/* Core Categories (2 Cols) */}
          <div className="md:col-span-2 flex flex-col space-y-4 items-start text-left">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Kategori Populer
            </h4>
            <div className="flex flex-col space-y-2 text-sm text-zinc-400">
              <span className="hover:text-white cursor-pointer">Katun Combed</span>
              <span className="hover:text-white cursor-pointer">Linen Premium</span>
              <span className="hover:text-white cursor-pointer">Rayon Viscose</span>
              <span className="hover:text-white cursor-pointer">Fleece & Terry</span>
              <span className="hover:text-white cursor-pointer">Kain Seragam</span>
            </div>
          </div>

          {/* Contact Column (3 Cols) */}
          <div className="md:col-span-3 flex flex-col space-y-4 items-start text-left">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Hubungi Kami
            </h4>
            <div className="flex flex-col space-y-3 text-sm text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>Jl. Tekstil Raya No. 45, Tanah Abang, Jakarta Pusat, Indonesia</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <a href="mailto:support@textilehub.co.id" className="hover:text-white transition-colors">
                  support@Loomitex.co.id
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <span>+62 21-5555-3211</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="border-t border-zinc-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {currentYear} Loomitex Indonesia. Semua hak cipta dilindungi.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-zinc-300">Kebijakan Privasi</a>
            <a href="#" className="hover:text-zinc-300">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-zinc-300">Peta Situs</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
