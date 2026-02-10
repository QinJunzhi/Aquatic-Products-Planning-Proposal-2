
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { PixelAnchor } from '../components/PixelArt';

const Partnerships: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-black text-slate-800 mb-6">携手共创海洋未来</h3>
            <p className="text-slate-500 leading-relaxed mb-10">
              我们欢迎全球优质供应商、高端餐饮渠道、商超通路以及跨界合作伙伴的加入。如果您认同蔚蓝海洋的品质理念，请通过以下方式联系我们。
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-600 hover:text-blue-600 transition cursor-default">
                <div className="p-3 bg-slate-50 rounded-xl"><Mail size={20} /></div>
                <span className="font-bold">bd@azureocean.com</span>
              </div>
              <div className="flex items-center gap-4 text-slate-600 hover:text-blue-600 transition cursor-default">
                <div className="p-3 bg-slate-50 rounded-xl"><Phone size={20} /></div>
                <span className="font-bold">400-888-9999 (商拓部)</span>
              </div>
              <div className="flex items-center gap-4 text-slate-600 hover:text-blue-600 transition cursor-default">
                <div className="p-3 bg-slate-50 rounded-xl"><MapPin size={20} /></div>
                <span className="font-bold">上海市浦东新区蓝海商务中心 24F</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h4 className="text-xl font-bold mb-6">商业咨询留言</h4>
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="您的姓名" className="px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" />
                <input type="text" placeholder="联系电话" className="px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" />
              </div>
              <input type="text" placeholder="所属行业/公司" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" />
              <textarea placeholder="您的合作设想..." rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition resize-none"></textarea>
              <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                <Send size={18} />
                提交合作申请
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl p-12 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 opacity-10">
          <PixelAnchor size={200} color="white" />
        </div>
        <h4 className="text-slate-500 uppercase tracking-widest text-sm font-bold mb-6">全球供应商名录</h4>
        <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="px-6 py-3 border border-white/20 rounded-xl text-white font-mono text-xl">
              PARTNER_LOGO_{i}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partnerships;
