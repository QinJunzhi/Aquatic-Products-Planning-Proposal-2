
import React from 'react';
import { ShieldCheck, Search, ClipboardCheck, Microscope } from 'lucide-react';

const QualityControl: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold mb-6">
              <ShieldCheck size={14} />
              SAFETY FIRST
            </div>
            <h3 className="text-4xl font-black text-slate-800 mb-6">六重品质监控屏障</h3>
            <p className="text-slate-500 text-lg leading-relaxed">
              从产地环境监测到终端销售抽检，蔚蓝海洋建立了一套严苛于国标的内部品质标准 QAS-2024。
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
             {[
               { icon: <Search />, label: '产地甄选' },
               { icon: <Microscope />, label: '药残检测' },
               { icon: <ClipboardCheck />, label: '入库质检' },
               { icon: <ShieldCheck />, label: '追溯系统' }
             ].map((item, i) => (
               <div key={i} className="w-32 h-32 bg-slate-50 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-blue-50 transition-colors cursor-default border border-slate-100">
                 <div className="text-blue-600">{item.icon}</div>
                 <span className="text-xs font-bold text-slate-600">{item.label}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl p-10 text-white">
        <h4 className="text-xl font-bold mb-8 text-center uppercase tracking-widest">全链路数字化追溯</h4>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-800 hidden md:block"></div>
          {[
            { step: '01', title: '捕捞记录', desc: '经纬度及船号' },
            { step: '02', title: '初加工', desc: '洁净度及工序' },
            { step: '03', title: '海关清关', desc: '检疫合格证明' },
            { step: '04', title: '最终交付', desc: '配送员健康档案' }
          ].map((item, i) => (
            <div key={i} className="relative z-10 bg-slate-900 px-4 text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 font-black text-lg shadow-lg shadow-blue-900/50">
                {item.step}
              </div>
              <h5 className="font-bold text-lg">{item.title}</h5>
              <p className="text-slate-500 text-xs mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QualityControl;
