
import React from 'react';
import { Headset, RefreshCw, MessageCircleHeart, Star } from 'lucide-react';

interface CustomerServiceProps {
  onConsultClick?: () => void;
}

const CustomerService: React.FC<CustomerServiceProps> = ({ onConsultClick }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl border border-blue-100 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center shadow-lg shadow-blue-200 mb-6 rotate-3">
            <Headset size={40} />
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-4">“蓝色管家”服务</h3>
          <p className="text-slate-500 leading-relaxed mb-6">
            我们不只是客服，更是您的私人海洋食材顾问。提供食材搭配建议、烹饪方法指导以及定期回访服务。
          </p>
          <button 
            onClick={onConsultClick}
            className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition shadow-lg"
          >
            立即咨询管家
          </button>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <RefreshCw className="text-blue-600" />
            极致售后保障
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
              <h4 className="font-bold text-red-800 text-sm uppercase">破损包赔</h4>
              <p className="text-red-600 text-sm mt-1">如签收时发现包装破损，提供照片即刻享受“全额退款”或“免费补发”。</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
              <h4 className="font-bold text-orange-800 text-sm uppercase">口感不满包换</h4>
              <p className="text-orange-600 text-sm mt-1">如因食材品质导致口感不佳，24小时内联系客服免费更换同价值商品。</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-10 rounded-3xl text-white">
        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <Star className="text-yellow-400 fill-yellow-400" />
          客户心声统计
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: '服务满意度', value: '98.5%' },
            { label: '复购率 (季度)', value: '62%' },
            { label: '平均响应时间', value: '4min' }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-slate-800 rounded-2xl border border-slate-700 text-center">
              <p className="text-slate-400 text-sm font-medium mb-1">{item.label}</p>
              <p className="text-4xl font-black text-blue-400">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerService;
