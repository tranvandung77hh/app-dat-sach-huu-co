import React from 'react';
import { X, ShieldCheck, Leaf, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/40 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-gray-100 transition-colors z-10 shadow-sm"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-2/5 relative">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-64 md:h-full object-cover"
            />
            {product.organic_certified && (
              <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                <ShieldCheck className="w-4 h-4" />
                Hữu cơ
              </div>
            )}
          </div>
          
          <div className="w-full md:w-3/5 p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
              <span className="font-medium bg-gray-100 px-2.5 py-1 rounded-md">{product.category}</span>
              <span className="flex items-center gap-1">
                <Leaf className="w-4 h-4 text-emerald-500" />
                {product.weight} kg
              </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
              {product.name}
            </h2>
            <p className="text-gray-500 font-medium mb-4">{product.supplier}</p>
            
            <div className="flex items-end gap-3 mb-6">
              <div className="text-3xl font-bold text-orange-600">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
              </div>
              <div className="text-sm text-gray-400 pb-1">
                Đã bán {product.sold}
              </div>
            </div>

            <div className="prose prose-sm text-gray-600 mb-8 flex-grow">
              {product.description.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-2 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <button 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full py-3.5 px-6 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <ShoppingBag className="w-5 h-5" />
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
