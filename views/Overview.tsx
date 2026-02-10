
import React from 'react';
import { PixelFish, PixelCrab, PixelShrimp } from '../components/PixelArt';

const Overview: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-5xl font-black mb-6 leading-tight">重新定义<br/>高端水产销售标杆</h1>
          <p className="text-xl text-blue-50 opacity-90 leading-relaxed mb-8">
            蔚蓝海洋致力于将全球最纯净海域的馈赠，以极致新鲜的方式呈现给追求品质生活的现代家庭。
            我们不只是销售水产，更是传递一种健康、纯净、可持续的海洋生活方式。
          </p>
          <div className="flex gap-4">
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl flex flex-col items-center min-w-[100px]">
              <span className="text-3xl font-bold">100%</span>
              <span className="text-sm opacity-80 uppercase tracking-tighter">产地直采</span>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl flex flex-col items-center min-w-[100px]">
              <span className="text-3xl font-bold">4H</span>
              <span className="text-sm opacity-80 uppercase tracking-tighter">极速冷链</span>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl flex flex-col items-center min-w-[100px]">
              <span className="text-3xl font-bold">24H</span>
              <span className="text-sm opacity-80 uppercase tracking-tighter">响应服务</span>
            </div>
          </div>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] opacity-30">
          <PixelFish size={400} color="white" />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <PixelFish className="mb-4" />
          <h3 className="text-xl font-bold mb-2">品牌使命</h3>
          <p className="text-slate-500 leading-relaxed italic">
            “让海洋深处的纯粹，触手可及。”
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <PixelCrab className="mb-4" />
          <h3 className="text-xl font-bold mb-2">核心愿景</h3>
          <p className="text-slate-500 leading-relaxed">
            成为亚洲最具影响力的精品海洋食品品牌，引领水产行业的标准化与数字化升级。
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <PixelShrimp className="mb-4" />
          <h3 className="text-xl font-bold mb-2">品牌价值观</h3>
          <p className="text-slate-500 leading-relaxed">
            敬畏自然、追求极致、客户至上、诚实正直。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Overview;
