import React, { useState } from 'react';
import { Users, Package, AlertTriangle, CheckCircle2, ShieldAlert, Search, ShieldCheck, ChevronRight, Ban } from 'lucide-react';

const mockSuppliers = [
  { id: '1', name: 'Namix Việt Nam', status: 'Hoạt động', revenue: 12500000, rating: 4.8, joined: '2026-01-15' },
  { id: '2', name: 'SFarm Hữu Cơ', status: 'Hoạt động', revenue: 8400000, rating: 4.9, joined: '2026-02-20' },
  { id: '3', name: 'EcoGarden', status: 'Chờ duyệt', revenue: 0, rating: 0, joined: '2026-07-03' },
];

const mockOrders = [
  { id: 'ORD-A1B2C3', customer: '0983221911', supplier: 'Namix Việt Nam', total: 350000, status: 'Đã giao / Chờ Escrow', date: '04/07/2026 09:15' },
  { id: 'ORD-X9Y8Z7', customer: '0912345678', supplier: 'SFarm Hữu Cơ', total: 120000, status: 'Đang giao', date: '04/07/2026 10:30' },
  { id: 'ORD-K5L6M7', customer: '0909998888', supplier: 'EcoGarden', total: 550000, status: 'Hoàn tất / Đã giải ngân', date: '26/06/2026 14:20' },
];

const mockComplaints = [
  { id: 'CPL-001', orderId: 'ORD-M9N8P1', supplier: 'EcoGarden', issue: 'Đất bị ẩm mốc, bao bì rách', status: 'App xử lý (Leo thang)', time: 'Quá hạn 24h' },
  { id: 'CPL-002', orderId: 'ORD-T7U8V9', supplier: 'Namix Việt Nam', issue: 'Giao thiếu 1 bao', status: 'NCC đang xử lý', time: 'Còn 12h' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'suppliers' | 'orders' | 'complaints'>('suppliers');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[600px] flex flex-col">
      <div className="border-b border-gray-100 bg-gray-50/50 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-orange-500" />
            Quản trị viên (Admin)
          </h2>
          <p className="text-sm text-gray-500 mt-1">Quản lý nhà cung cấp, đối soát escrow & xử lý khiếu nại</p>
        </div>
        
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex border-b border-gray-100 px-2 sm:px-6 overflow-x-auto hide-scrollbar">
        <button
          onClick={() => setActiveTab('suppliers')}
          className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === 'suppliers' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <Users className="w-4 h-4" /> Nhà cung cấp
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === 'orders' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <Package className="w-4 h-4" /> Đơn hàng & Escrow
        </button>
        <button
          onClick={() => setActiveTab('complaints')}
          className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === 'complaints' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <AlertTriangle className="w-4 h-4" /> Khiếu nại (SLA)
          <span className="bg-red-100 text-red-600 py-0.5 px-2 rounded-full text-[10px] ml-1">1</span>
        </button>
      </div>

      <div className="p-4 sm:p-6 flex-1 bg-gray-50/30 overflow-x-auto">
        {activeTab === 'suppliers' && (
          <div className="min-w-[800px]">
            <table className="w-full text-left text-sm">
              <thead className="text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="pb-3 font-medium">Nhà cung cấp</th>
                  <th className="pb-3 font-medium">Trạng thái</th>
                  <th className="pb-3 font-medium">Ngày tham gia</th>
                  <th className="pb-3 font-medium">Đánh giá</th>
                  <th className="pb-3 font-medium text-right">Doanh thu (Escrow)</th>
                  <th className="pb-3 font-medium text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockSuppliers.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50/50">
                    <td className="py-4 font-medium text-gray-900">{s.name}</td>
                    <td className="py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center w-max gap-1.5 ${s.status === 'Hoạt động' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'}`}>
                        {s.status === 'Hoạt động' ? <CheckCircle2 className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                        {s.status}
                      </span>
                    </td>
                    <td className="py-4 text-gray-500">{s.joined}</td>
                    <td className="py-4 text-gray-900">{s.rating > 0 ? `⭐ ${s.rating}/5.0` : 'Chưa có'}</td>
                    <td className="py-4 text-right font-medium text-gray-900">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(s.revenue)}
                    </td>
                    <td className="py-4 text-right">
                      {s.status === 'Chờ duyệt' ? (
                        <button className="text-emerald-600 hover:text-emerald-700 font-medium bg-emerald-50 px-3 py-1.5 rounded-lg text-xs transition-colors">Duyệt hồ sơ</button>
                      ) : (
                        <button className="text-gray-400 hover:text-red-500 transition-colors p-1.5"><Ban className="w-4 h-4" /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="min-w-[800px]">
            <table className="w-full text-left text-sm">
              <thead className="text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="pb-3 font-medium">Mã ĐH</th>
                  <th className="pb-3 font-medium">Khách hàng</th>
                  <th className="pb-3 font-medium">Nhà cung cấp</th>
                  <th className="pb-3 font-medium">Trạng thái Escrow</th>
                  <th className="pb-3 font-medium text-right">Tổng tiền</th>
                  <th className="pb-3 font-medium text-right">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockOrders.map(o => (
                  <tr key={o.id} className="hover:bg-gray-50/50">
                    <td className="py-4 font-medium text-gray-900">{o.id}</td>
                    <td className="py-4 text-gray-600">{o.customer}</td>
                    <td className="py-4 text-gray-600">{o.supplier}</td>
                    <td className="py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center w-max gap-1.5 ${
                        o.status.includes('Chờ') ? 'bg-blue-50 text-blue-700' : 
                        o.status.includes('giải ngân') ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          o.status.includes('Chờ') ? 'bg-blue-500' : 
                          o.status.includes('giải ngân') ? 'bg-emerald-500' : 'bg-orange-500'
                        }`} />
                        {o.status}
                      </span>
                    </td>
                    <td className="py-4 text-right font-medium text-gray-900">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(o.total)}
                    </td>
                    <td className="py-4 text-right text-gray-500">{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'complaints' && (
          <div className="grid grid-cols-1 gap-4">
            {mockComplaints.map(c => (
              <div key={c.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900">{c.id}</span>
                    <span className="text-gray-400 text-sm">•</span>
                    <span className="text-gray-600 text-sm">Đơn hàng: {c.orderId}</span>
                    <span className="text-gray-400 text-sm">•</span>
                    <span className="text-gray-600 text-sm">NCC: {c.supplier}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-800">Lý do: {c.issue}</p>
                </div>
                
                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right flex flex-col items-start md:items-end">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold mb-1 ${c.status.includes('Leo thang') ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                      {c.status}
                    </span>
                    <span className={`text-xs font-medium ${c.time.includes('Quá hạn') ? 'text-red-600' : 'text-gray-500'}`}>
                      {c.time}
                    </span>
                  </div>
                  <button className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
