
import React from 'react';
import { PixelAnchor } from '../components/PixelArt';

const BrandIdentity: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <div className="w-2 h-6 bg-blue-600 rounded-full"></div>
            色彩体系
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="h-20 bg-blue-600 rounded-xl shadow-inner flex items-end p-3">
                <span className="text-white text-xs font-mono">#2563EB</span>
              </div>
              <p className="text-sm font-bold">深海蓝 (Primary)</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-cyan-400 rounded-xl shadow-inner flex items-end p-3">
                <span className="text-slate-800 text-xs font-mono">#22D3EE</span>
              </div>
              <p className="text-sm font-bold">浅滩青 (Secondary)</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-orange-400 rounded-xl shadow-inner flex items-end p-3">
                <span className="text-white text-xs font-mono">#FB923C</span>
              </div>
              <p className="text-sm font-bold">珊瑚橙 (Accent)</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-slate-800 rounded-xl shadow-inner flex items-end p-3">
                <span className="text-white text-xs font-mono">#1E293B</span>
              </div>
              <p className="text-sm font-bold">礁石灰 (Base)</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center items-center text-center">
          <div className="p-10 border-4 border-dashed border-slate-200 rounded-full mb-6">
            <PixelAnchor size={120} color="#2563EB" />
          </div>
          <h3 className="text-2xl font-black text-blue-600">蔚蓝海洋 Logo</h3>
          <p className="text-slate-400 mt-2 max-w-xs">图标采用像素艺术风格，象征科技赋能传统水产业的数字化未来。</p>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-10 rounded-2xl shadow-xl">
        <h3 className="text-xl font-bold mb-8">排版与图形标准</h3>
        <div className="space-y-6">
          <div className="border-l-4 border-blue-500 pl-6">
            <h4 className="text-4xl font-bold mb-2">Noto Sans SC</h4>
            <p className="text-slate-400 text-lg italic">The quick brown fish jumps over the lazy crab.</p>
          </div>
          <div className="flex gap-8 items-center mt-10 opacity-50 overflow-hidden">
             {[...Array(6)].map((_, i) => (
               <PixelAnchor key={i} size={48} color="#475569" />
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandIdentity;
