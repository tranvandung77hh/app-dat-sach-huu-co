import React from 'react';
import { Leaf, Plus, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onProductClick }: ProductCardProps) {
  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col cursor-pointer"
      onClick={() => onProductClick?.(product)}
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.organic_certified && (
          <div className="absolute top-3 left-3 bg-emerald-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            Hữu cơ
          </div>
        )}
      </div>
      
      <div className="p-3 sm:p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between text-[10px] sm:text-xs text-gray-500 mb-2">
          <span className="font-medium bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md">{product.category}</span>
          <span className="flex items-center gap-1">
            <Leaf className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            {product.weight} kg
          </span>
        </div>
        
        <h3 className="text-gray-900 font-semibold text-sm sm:text-base mb-1 line-clamp-2 leading-tight">
          {product.name}
        </h3>
        
        <p className="text-gray-500 text-xs sm:text-sm mb-3 sm:mb-4">{product.supplier}</p>
        
        <div className="mt-auto flex items-end justify-between">
          <div>
            <div className="text-base sm:text-lg font-bold text-gray-900 leading-none">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
            </div>
            <div className="text-[10px] sm:text-xs text-gray-400 mt-1 sm:mt-0.5">
              Đã bán {product.sold}
            </div>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
