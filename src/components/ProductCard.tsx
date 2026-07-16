import React from 'react';
import { ShoppingCart, MessageSquare, Star, ArrowRight, ShieldCheck, Box } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: any;
  product: Product;
  onInquire: (product: Product) => void;
  onOrder: (product: Product) => void;
}

export default function ProductCard({ product, onInquire, onOrder }: ProductCardProps) {
  // Format currency to IDR
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Determine stock color
  const getStockBadge = (stock: number) => {
    if (stock <= 20) {
      return (
        <span className="px-2 py-1 bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400 text-xs font-semibold rounded">
          Stok Sangat Terbatas: {stock} m
        </span>
      );
    }
    if (stock <= 100) {
      return (
        <span className="px-2 py-1 bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 text-xs font-semibold rounded">
          Stok Menipis: {stock} m
        </span>
      );
    }
    return (
      <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 text-xs font-semibold rounded">
        Stok: {stock} m
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 hover:border-blue-100 dark:hover:border-zinc-700 transition-all duration-300 shadow-sm hover:shadow-xl group flex flex-col h-full">
      {/* Product Image */}
      <div className="relative aspect-[4/3] bg-gray-100 dark:bg-zinc-800 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className="px-2.5 py-1 bg-zinc-900/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
            {product.category}
          </span>
        </div>
        
        {/* Rating overlay */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm text-amber-500 rounded-lg text-xs font-bold shadow-sm">
          <Star className="h-3 w-3 fill-current" />
          <span>{product.rating}</span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5 flex flex-col flex-grow text-left">
        <p className="text-xs text-zinc-400 dark:text-zinc-500 font-mono mb-1 flex items-center gap-1">
          <span>Oleh: {product.supplierName}</span>
        </p>
        
        <h3 className="font-display font-bold text-base text-zinc-900 dark:text-white mb-2 line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-4">
          {product.description}
        </p>

        {/* Pricing & Min Order */}
        <div className="mt-auto space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-lg font-extrabold text-blue-600 dark:text-blue-400">
              {formatIDR(product.price)}
              <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400"> / meter</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Box className="h-3.5 w-3.5 text-zinc-400" />
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Min. Order: {product.minOrder || 5} meter</span>
          </div>

          <div className="pt-2 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between gap-2">
            {/* Stock Badge */}
            {getStockBadge(product.stock)}
          </div>
        </div>
      </div>

      {/* Interactive Actions */}
      <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-auto">
        <button
          onClick={() => onInquire(product)}
          className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-semibold rounded-xl border border-gray-100 dark:border-zinc-700 transition-all cursor-pointer"
        >
          <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
          Hubungi
        </button>
        <button
          onClick={() => onOrder(product)}
          className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-all shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 cursor-pointer"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          Beli Sekarang
        </button>
      </div>
    </div>
  );
}
