import React, { useState } from 'react';
import { X, Minus, Plus, MapPin, Phone, Clock, ShieldCheck, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';
import { sendZaloNotification } from '../utils';

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (productId: string, delta: number) => void;
  onClearCart: () => void;
}

export default function CheckoutDrawer({ isOpen, onClose, cart, updateQuantity, onClearCart }: CheckoutDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'payment' | 'success'>('cart');
  
  const [formData, setFormData] = useState({
    phone: '',
    address: '',
    timeSlot: 'Morning (08:00 - 12:00)'
  });

  const totalWeight = cart.reduce((sum, item) => sum + (item.product.weight * item.quantity), 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  // Fake shipping calculation based on weight
  let shippingFee = 0;
  if (totalWeight > 0) {
    if (totalWeight < 20) shippingFee = 15000;
    else if (totalWeight <= 50) shippingFee = 25000;
    else if (totalWeight <= 100) shippingFee = 45000;
    else shippingFee = 80000;
  }

  const total = subtotal + shippingFee;
  const deposit = total / 2;
  const remaining = total - deposit;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-white">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            {step === 'cart' && 'Giỏ hàng của bạn'}
            {step === 'checkout' && 'Thông tin giao hàng'}
            {step === 'payment' && 'Thanh toán đặt cọc'}
            {step === 'success' && 'Đặt hàng thành công'}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 -mr-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50/50">
          
          {step === 'cart' && (
            <div className="p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-gray-900 font-medium">Giỏ hàng trống</h3>
                  <p className="text-gray-500 text-sm mt-1">Hãy thêm một vài sản phẩm hữu cơ nhé.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg bg-gray-50"
                      />
                      <div className="flex-1 flex flex-col">
                        <h4 className="text-sm font-semibold text-gray-900 leading-tight mb-1">
                          {item.product.name}
                        </h4>
                        <div className="text-xs text-gray-500 mb-2">
                          {item.product.weight} kg • {item.product.supplier}
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="text-emerald-600 font-semibold text-sm">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.product.price)}
                          </div>
                          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-100">
                            <button 
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="w-6 h-6 flex items-center justify-center text-gray-500 hover:bg-white hover:shadow-sm rounded-md transition-all"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-medium text-gray-900 w-4 text-center">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="w-6 h-6 flex items-center justify-center text-gray-500 hover:bg-white hover:shadow-sm rounded-md transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="bg-orange-50 rounded-xl p-4 mt-6 border border-orange-100">
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-semibold text-orange-900">Thanh toán an toàn 2 giai đoạn (Escrow)</h4>
                        <p className="text-xs text-orange-700/80 mt-1">
                          Bạn chỉ cần đặt cọc 50% hôm nay. 50% còn lại thanh toán khi nhận hàng. Sàn sẽ giữ tiền để bảo vệ quyền lợi của bạn.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'checkout' && (
            <div className="p-6 space-y-5">
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" /> Số điện thoại
                  </label>
                  <input 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Nhập SĐT để nhận OTP..."
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" /> Địa chỉ giao hàng
                  </label>
                  <textarea 
                    rows={3}
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    placeholder="Số nhà, đường, phường/xã, quận/huyện..."
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors resize-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" /> Khung giờ mong muốn
                  </label>
                  <select 
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({...formData, timeSlot: e.target.value})}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors"
                  >
                    <option>08:00 - 10:00</option>
                    <option>10:00 - 12:00</option>
                    <option>12:00 - 14:00</option>
                    <option>14:00 - 16:00</option>
                    <option>16:00 - 18:00</option>
                    <option>18:00 - 20:00</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="p-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                <h3 className="text-gray-900 font-semibold mb-2">Quét mã QR để đặt cọc</h3>
                <p className="text-sm text-gray-500 mb-6">Sử dụng ứng dụng ngân hàng hoặc ví điện tử (Momo/ZaloPay).</p>
                
                <div className="w-48 h-48 mx-auto rounded-xl border border-gray-200 flex items-center justify-center mb-6 overflow-hidden bg-white shadow-sm">
                  <img 
                    src={`https://img.vietqr.io/image/techcombank-19035021205019-compact2.png?amount=${deposit}&addInfo=Thanh toan don hang&accountName=Tran Van Dung`} 
                    alt="VietQR" 
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <div className="bg-orange-50 rounded-lg p-3 text-orange-800 font-medium text-lg">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(deposit)}
                </div>
                <div className="text-xs text-gray-400 mt-3">Mã đơn hàng: #ORD-{Math.random().toString(36).substring(2, 8).toUpperCase()}</div>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="p-6 text-center pt-12">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Đặt cọc thành công!</h3>
              <p className="text-gray-500 mb-8 max-w-xs mx-auto">
                Đơn hàng của bạn đã được xác nhận. Chúng tôi đã gửi thông báo Zalo ZNS từ số 0983221911.
              </p>
              
              <div className="bg-white p-5 rounded-xl border border-gray-100 text-left space-y-3 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Đã thanh toán (50%)</span>
                  <span className="font-medium text-gray-900">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(deposit)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Cần thanh toán khi nhận (50%)</span>
                  <span className="font-bold text-orange-600">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(remaining)}</span>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  onClearCart();
                  onClose();
                  setTimeout(() => setStep('cart'), 300);
                }}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3.5 rounded-xl transition-colors"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          )}

        </div>

        {/* Footer / Summary (Not shown on success step) */}
        {cart.length > 0 && step !== 'success' && (
          <div className="bg-white border-t border-gray-100 p-6 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tổng trọng lượng</span>
                <span className="font-medium text-gray-900">{totalWeight} kg</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tạm tính ({cart.length} sản phẩm)</span>
                <span className="font-medium text-gray-900">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Phí vận chuyển (ước tính)</span>
                <span className="font-medium text-gray-900">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(shippingFee)}
                </span>
              </div>
              
              <div className="pt-3 border-t border-gray-100 flex justify-between items-end">
                <span className="font-semibold text-gray-900">Tổng cộng</span>
                <div className="text-right">
                  <span className="text-xl font-bold text-orange-600 block leading-none mb-1">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                  </span>
                </div>
              </div>
            </div>

            {step === 'cart' && (
              <button 
                onClick={() => setStep('checkout')}
                className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Tiến hành đặt hàng
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {step === 'checkout' && (
              <div className="flex gap-3">
                <button 
                  onClick={() => setStep('cart')}
                  className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-xl transition-colors"
                >
                  Quay lại
                </button>
                <button 
                  onClick={() => setStep('payment')}
                  disabled={!formData.phone || !formData.address}
                  className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors"
                >
                  Xác nhận & Cọc 50%
                </button>
              </div>
            )}
            
            {step === 'payment' && (
              <div className="flex gap-3">
                <button 
                  onClick={() => setStep('checkout')}
                  className="px-5 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-xl transition-colors"
                >
                  Quay lại
                </button>
                <button 
                  onClick={() => {
                    // Mock payment processing
                    setTimeout(() => {
                      setStep('success');
                      sendZaloNotification(`ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`, 'Đã thanh toán cọc', total);
                    }, 800);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition-colors"
                >
                  Đã thanh toán (Giả lập)
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
