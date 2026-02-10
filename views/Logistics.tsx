
import React from 'react';
import { Truck, Thermometer, MapPin, PackageCheck } from 'lucide-react';

const Logistics: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="relative p-10 bg-slate-100 rounded-3xl border-4 border-white shadow-inner">
        <div className="max-w-xl">
          <h3 className="text-4xl font-black text-slate-800 mb-6">“锁鲜”供应链系统</h3>
          <p className="text-slate-600 leading-relaxed mb-10">
            我们采用全程温感监控系统，确保从海域捕捞到客户餐桌，温度波动控制在±1℃以内。
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-6 items-start">
              <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600">
                <Thermometer />
              </div>
              <div>
                <h4 className="font-bold text-lg">-18℃ & 0-4℃ 分类温控</h4>
                <p className="text-slate-500 text-sm">针对活鲜、冰鲜及冻品，采用独立的分级冷藏物流车。</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600">
                <MapPin />
              </div>
              <div>
                <h4 className="font-bold text-lg">智能前置仓布局</h4>
                <p className="text-slate-500 text-sm">在核心城市建立半径5公里的智慧前置仓，覆盖率达95%。</p>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-80 h-80 opacity-20 grayscale">
          <Truck size={300} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <PackageCheck className="text-blue-600" />
            标准化包装流程
          </h3>
          <ol className="space-y-4">
            <li className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">1</span>
              <span className="text-slate-700 font-medium">生态级液氮极速锁鲜技术</span>
            </li>
            <li className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">2</span>
              <span className="text-slate-700 font-medium">三层式防撞、隔热气泡膜封装</span>
            </li>
            <li className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">3</span>
              <span className="text-slate-700 font-medium">长效蓄冷剂（维持48小时低温）</span>
            </li>
          </ol>
        </div>
        <div className="bg-blue-900 rounded-2xl p-8 text-white flex flex-col justify-center">
          <h4 className="text-2xl font-bold mb-4">实时物流追踪</h4>
          <p className="text-blue-200 text-sm mb-6 leading-relaxed">
            客户可通过APP实时查看产品的环境温度、湿度以及当前地理位置，实现全流程透明化。
          </p>
          <div className="h-2 bg-blue-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-400 w-3/4 animate-pulse"></div>
          </div>
          <p className="mt-4 text-xs font-mono opacity-60">ID: AZ-TRACK-99812-LIVE</p>
        </div>
      </div>
    </div>
  );
};

export default Logistics;
