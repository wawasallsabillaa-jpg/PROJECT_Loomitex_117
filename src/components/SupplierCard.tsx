import React from 'react';
import { MapPin, Star, Phone, ShieldCheck, Mail, ArrowUpRight, Award, MessageCircle } from 'lucide-react';
import { Supplier } from '../types';

interface SupplierCardProps {
  key?: any;
  supplier: Supplier;
  onContact: (supplier: Supplier) => void;
}

export default function SupplierCard({ supplier, onContact }: SupplierCardProps) {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 hover:border-blue-100 dark:hover:border-zinc-700 transition-all duration-300 shadow-sm hover:shadow-xl p-6 relative flex flex-col h-full group text-left">


      {/* Supplier Profile Image & Name */}
      <div className="flex items-start gap-4 mb-5">
        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100 dark:bg-zinc-800 border border-gray-200/50 dark:border-zinc-700">
          <img
            src={supplier.image}
            alt={supplier.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {supplier.name}
          </h3>
          
          <div className="flex items-center gap-1.5 mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-blue-500" />
            <span>{supplier.city}</span>
          </div>
        </div>
      </div>

      {/* Rating & Level */}
      <div className="flex items-center gap-4 py-3 border-y border-gray-50 dark:border-zinc-800/60 mb-5">
        <div className="flex items-center gap-1 text-amber-500">
          <Star className="h-4 w-4 fill-current" />
          <span className="text-sm font-bold text-zinc-900 dark:text-white">{supplier.rating}</span>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">(150+ Ulasan)</span>
        </div>
      </div>

      {/* Textile Specialties */}
      <div className="mb-6 flex-grow">
        <h4 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2.5">
          Spesialisasi Bahan
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {supplier.specialty.map((spec, index) => (
            <span
              key={index}
              className="px-2.5 py-1 bg-gray-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium rounded-lg border border-gray-100 dark:border-zinc-700"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Contact Details & Actions */}
      <div className="space-y-3 mt-auto">
        <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span className="flex items-center gap-1">
            <Phone className="h-3.5 w-3.5 text-emerald-500" />
            <span>{supplier.contact}</span>
          </span>
          <span className="text-zinc-400 dark:text-zinc-500">Respon: ~10 mnt</span>
        </div>

        <button
          onClick={() => onContact(supplier)}
          className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 font-semibold rounded-xl text-sm transition-all cursor-pointer border border-blue-100/50 dark:border-blue-900/30"
        >
          <MessageCircle className="h-4 w-4 text-blue-500" />
          Hubungi Hub Konveksi
          <ArrowUpRight className="h-3.5 w-3.5 ml-auto opacity-60" />
        </button>
      </div>
    </div>
  );
}
