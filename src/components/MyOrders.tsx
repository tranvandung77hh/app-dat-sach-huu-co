import React from 'react';
import { Package, Clock, CheckCircle2, ChevronRight, AlertTriangle } from 'lucide-react';

const mockMyOrders = [
  {
    id: 'ORD-X9Y8Z7',
    date: '04/07/2026 10:30',
    total: 120000,
    deposit: 60000,
    remaining: 60000,
    status: 'Đang giao',
    supplier: 'SFarm Hữu Cơ',
    items: [
      { name: 'Phân Trùn Quế Cao Cấp', quantity: 2, price: 25000 },
      { name: 'Giá Thể Trồng Lan SFarm', quantity: 1, price: 45000 }
    ],
    shippingFee: 25000
  },
  {
    id: 'ORD-K5L6M7',
    date: '26/06/2026 14:20',
    total: 550000,
    deposit: 275000,
    remaining: 275000,
    status: 'Hoàn tất',
    supplier: 'EcoGarden',
    items: [
      { name: 'Đất Phối Trộn Sân Vườn', quantity: 10, price: 55000 }
    ],
    shippingFee: 0
  }
];

export default function MyOrders() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
          <Package className="w-6 h-6 text-orange-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Đơn hàng của tôi</h2>
          <p className="text-sm text-gray-500 mt-1">Theo dõi trạng thái và tiến độ thanh toán</p>
        </div>
      </div>

      <div className="space-y-6">
        {mockMyOrders.map(order => (
          <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 p-4 sm:p-6 bg-gray-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-gray-900">#{order.id}</span>
                  <span className="text-gray-400 text-sm">•</span>
                  <span className="text-sm text-gray-500">{order.date}</span>
                </div>
                <p className="text-sm text-gray-600">
                  Cung cấp bởi: <span className="font-medium text-gray-900">{order.supplier}</span>
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                  order.status === 'Đang giao' ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                }`}>
                  {order.status === 'Đang giao' ? <Clock className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                  {order.status}
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-6 grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">Sản phẩm</h4>
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-sm">
                      <div className="flex gap-2 text-gray-600">
                        <span className="font-medium text-gray-900">{item.quantity}x</span>
                        {item.name}
                      </div>
                      <span className="font-medium text-gray-900">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  {order.shippingFee > 0 && (
                    <div className="flex justify-between items-start text-sm pt-2 border-t border-gray-50">
                      <span className="text-gray-500">Phí vận chuyển</span>
                      <span className="font-medium text-gray-900">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.shippingFee)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-start text-sm pt-2 border-t border-gray-100">
                    <span className="font-bold text-gray-900">Tổng cộng</span>
                    <span className="font-bold text-orange-600">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50/50 rounded-xl p-4 sm:p-5 border border-orange-100/50">
                <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider flex items-center gap-2">
                  Tiến độ thanh toán
                  <span className="bg-orange-100 text-orange-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Escrow</span>
                </h4>
                
                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-emerald-200 before:to-gray-200">
                  <div className="relative flex items-center justify-between md:justify-normal md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
                    <div className="order-2 md:order-1 text-left md:text-right flex-1">
                      <h5 className="font-bold text-gray-900 text-sm">Giai đoạn 1: Đặt cọc (50%)</h5>
                      <p className="text-xs text-gray-500 mt-0.5">Đã thanh toán lúc đặt hàng</p>
                    </div>
                    <div className="order-1 md:order-2 z-10 w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-emerald-50 flex items-center justify-center shadow-sm">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                    <div className="order-3 text-right md:text-left flex-1 font-bold text-emerald-600 text-sm">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.deposit)}
                    </div>
                  </div>

                  <div className="relative flex items-center justify-between md:justify-normal md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
                    <div className="order-2 md:order-1 text-left md:text-right flex-1">
                      <h5 className="font-bold text-gray-900 text-sm">Giai đoạn 2: Thanh toán phần còn lại</h5>
                      <p className="text-xs text-gray-500 mt-0.5">{order.status === 'Hoàn tất' ? 'Đã thanh toán khi nhận hàng' : 'Thanh toán COD khi nhận hàng'}</p>
                    </div>
                    <div className={`order-1 md:order-2 z-10 w-5 h-5 rounded-full ring-4 flex items-center justify-center shadow-sm ${order.status === 'Hoàn tất' ? 'bg-emerald-500 ring-emerald-50' : 'bg-white ring-orange-50 border-2 border-orange-300'}`}>
                      {order.status === 'Hoàn tất' ? <CheckCircle2 className="w-3 h-3 text-white" /> : <div className="w-2 h-2 rounded-full bg-orange-400" />}
                    </div>
                    <div className={`order-3 text-right md:text-left flex-1 font-bold text-sm ${order.status === 'Hoàn tất' ? 'text-emerald-600' : 'text-orange-600'}`}>
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.remaining)}
                    </div>
                  </div>
                </div>
                
                {order.status !== 'Hoàn tất' && (
                  <div className="mt-5 bg-white p-3 rounded-lg border border-orange-100 flex items-start gap-2 text-xs text-gray-600">
                    <AlertTriangle className="w-4 h-4 text-orange-500 shrink-0" />
                    <p>Tiền cọc của bạn đang được giữ an toàn trên hệ thống (Escrow) và chỉ giải ngân cho nhà cung cấp sau khi bạn xác nhận nhận hàng thành công.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
