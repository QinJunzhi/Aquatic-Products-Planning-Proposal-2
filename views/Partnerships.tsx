
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import { PixelAnchor } from '../components/PixelArt';
import { PartnerService } from '../services/api';

const Partnerships: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    await PartnerService.submitInquiry(data);
    
    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-black text-slate-800 mb-6">携手共创海洋未来</h3>
            <p className="text-slate-500 leading-relaxed mb-10">
              我们欢迎全球优质供应商、高端餐饮渠道、商超通路以及跨界合作伙伴的加入。
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-600">
                <div className="p-3 bg-slate-50 rounded-xl"><Mail size={20} /></div>
                <span className="font-bold">bd@azureocean.com</span>
              </div>
              <div className="flex items-center gap-4 text-slate-600">
                <div className="p-3 bg-slate-50 rounded-xl"><Phone size={20} /></div>
                <span className="font-bold">400-888-9999</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h4 className="text-xl font-bold mb-6">商业咨询留言</h4>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <input required name="name" type="text" placeholder="您的姓名" className="px-4 py-3 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition" />
                <input required name="phone" type="text" placeholder="联系电话" className="px-4 py-3 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition" />
              </div>
              <input name="company" type="text" placeholder="所属行业/公司" className="w-full px-4 py-3 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition" />
              <textarea name="message" placeholder="您的合作设想..." rows={4} className="w-full px-4 py-3 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition resize-none"></textarea>
              <button 
                disabled={status !== 'idle'}
                className={`w-full py-4 rounded-xl font-black flex items-center justify-center gap-2 transition shadow-lg ${
                  status === 'success' ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {status === 'loading' && <Loader2 className="animate-spin" size={18} />}
                {status === 'success' && <CheckCircle size={18} />}
                {status === 'idle' && <Send size={18} />}
                {status === 'loading' ? '提交中...' : status === 'success' ? '提交成功' : '提交合作申请'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partnerships;
