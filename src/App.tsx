/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Search, Leaf, Package, MessageCircle, ArrowUp } from 'lucide-react';
import ProductCard from './components/ProductCard';
import CheckoutDrawer from './components/CheckoutDrawer';
import AdminDashboard from './components/AdminDashboard';
import ProductModal from './components/ProductModal';
import MyOrders from './components/MyOrders';
import { products } from './data';
import { CartItem, Product } from './types';

export default function App() {
  const [viewMode, setViewMode] = useState<'marketplace' | 'admin' | 'my-orders'>(window.location.search.includes('admin') ? 'admin' : 'marketplace');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSupplierClick = (supplierId: string) => {
    setSelectedSupplier(supplierId === selectedSupplier ? null : supplierId);
    // Use a small timeout to allow React to update the state and DOM before scrolling
    setTimeout(() => {
      if (productsRef.current) {
        const headerOffset = 100;
        const elementPosition = productsRef.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };
  
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCheckoutOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const filteredProducts = products.filter(p => 
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (!selectedSupplier || p.supplier === selectedSupplier)
  );

  const suppliersList = [
    { id: 'Namix Việt Nam', name: 'Namix Việt Nam', desc: 'Đất sạch & Giá thể', image: 'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&w=300&q=80' },
    { id: 'SFarm Hữu Cơ', name: 'SFarm Hữu Cơ', desc: 'Phân trùn quế cao cấp', image: 'https://images.unsplash.com/photo-1592424001807-162eb3af9806?auto=format&fit=crop&w=300&q=80' },
    { id: 'EcoGarden', name: 'EcoGarden', desc: 'Vật tư nông nghiệp', image: 'https://images.unsplash.com/photo-1416879598553-3375b472e391?auto=format&fit=crop&w=300&q=80' }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-gray-900 font-sans selection:bg-orange-200">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setViewMode('marketplace')}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#ECFDF5] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm border border-[#D1FAE5] group-hover:shadow-md group-hover:-translate-y-0.5 transition-all duration-300">
              <Leaf className="w-6 h-6 sm:w-7 sm:h-7 text-[#059669]" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-lg sm:text-2xl font-black tracking-tight leading-none text-gray-900 group-hover:text-emerald-700 transition-colors">
                Đất Sạch Hữu Cơ
              </h1>
              <span className="text-[10px] sm:text-[11px] uppercase font-extrabold tracking-widest text-orange-500 mt-0.5 sm:mt-1">
                Marketplace
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm đất trồng, giá thể..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-full focus:ring-2 focus:ring-orange-500/20 focus:bg-white transition-all outline-none"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setViewMode(viewMode === 'my-orders' ? 'marketplace' : 'my-orders')}
              className={`flex items-center gap-2 p-2 rounded-full transition-colors ${viewMode === 'my-orders' ? 'text-orange-600 bg-orange-50' : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'}`}
              title="Đơn hàng của tôi"
            >
              <Package className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsCheckoutOpen(true)}
              className="relative p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-colors"
            >
            <ShoppingBag className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-orange-500 text-white text-xs font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                {cartItemCount}
              </span>
            )}
          </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {viewMode === 'admin' ? (
          <AdminDashboard />
        ) : viewMode === 'my-orders' ? (
          <MyOrders />
        ) : (
          <>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Nhà cung cấp nổi bật</h2>
            {selectedSupplier && (
              <button 
                onClick={() => setSelectedSupplier(null)}
                className="text-sm font-medium text-orange-500 hover:text-orange-600"
              >
                Xem tất cả
              </button>
            )}
          </div>
          
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {suppliersList.map(supplier => (
              <div 
                key={supplier.id}
                onClick={() => handleSupplierClick(supplier.id)}
                className={`snap-start w-[calc(50vw-24px)] sm:w-[calc(33.333%-11px)] flex-shrink-0 rounded-2xl border transition-all cursor-pointer overflow-hidden ${
                  selectedSupplier === supplier.id 
                    ? 'border-orange-500 shadow-md ring-1 ring-orange-500' 
                    : 'border-gray-100 hover:border-orange-200 bg-white hover:bg-orange-50/30'
                }`}
              >
                <div className="h-24 w-full bg-gray-100 relative">
                  <img src={supplier.image} alt={supplier.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-3 right-3">
                    <h3 className="font-bold text-white text-sm leading-tight truncate">{supplier.name}</h3>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-xs text-gray-500 line-clamp-1">{supplier.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={productsRef} className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {selectedSupplier ? `Sản phẩm từ ${selectedSupplier}` : 'Tất cả sản phẩm'}
          </h2>
        </div>

        <div className="md:hidden mb-6 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 outline-none"
          />
        </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500">Không tìm thấy sản phẩm nào phù hợp.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={handleAddToCart} 
                    onProductClick={setSelectedProduct}
                  />
                ))}
              </div>
            )}
            
            <a
              href="https://zalo.me/0983221911"
              target="_blank"
              rel="noopener noreferrer"
              className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-blue-500 hover:bg-blue-600 text-white p-3.5 sm:p-4 rounded-full shadow-lg shadow-blue-500/30 transition-all hover:scale-105 flex items-center justify-center z-40 group"
              title="Hỗ trợ qua Zalo"
            >
              <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap pl-0 group-hover:pl-2 font-medium">
                Chat với Hỗ trợ
              </span>
            </a>

            {showBackToTop && (
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-24 right-6 sm:bottom-28 sm:right-8 bg-white border border-gray-200 text-gray-700 hover:text-orange-500 hover:border-orange-500 p-3 sm:p-3.5 rounded-full shadow-lg transition-all hover:scale-105 flex items-center justify-center z-40"
                title="Lên đầu trang"
              >
                <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </>
        )}
      </main>

      <CheckoutDrawer 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        onClearCart={() => setCart([])}
      />
      
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}

