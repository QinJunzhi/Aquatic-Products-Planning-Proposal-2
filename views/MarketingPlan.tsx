
import React from 'react';
import { Smartphone, Store, Gift, Share2 } from 'lucide-react';

const MarketingPlan: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
          <h3 className="text-2xl font-bold text-slate-800">全域整合营销矩阵</h3>
          <p className="text-slate-500 mt-2">通过线上种草与线下体验，构建闭环式品牌传播体系。</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x border-slate-100">
          {[
            { title: '线上私域', icon: <Smartphone />, desc: '企业微信 + 小程序商城，通过每日“鲜报”实现精准触达。' },
            { title: '内容种草', icon: <Share2 />, desc: '小红书/抖音深度合作，打造“家庭高级料理”社交标签。' },
            { title: '线下快闪', icon: <Store />, desc: '入驻高端商超精品区，提供现场切割与定制化烹饪演示。' },
            { title: '跨界合作', icon: <Gift />, desc: '与高端健身中心、私立医疗机构联名，精准获客。' }
          ].map((item, i) => (
            <div key={i} className="p-8 hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h4 className="font-bold text-lg mb-3">{item.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-indigo-900 text-white p-10 rounded-2xl flex flex-col md:flex-row gap-10 items-center">
        <div className="flex-1">
          <h3 className="text-3xl font-black mb-4">蔚蓝会员计划 (Azure Circle)</h3>
          <p className="text-indigo-200 mb-6 leading-relaxed">
            核心用户忠诚度计划。分为“探索者”、“深潜者”与“守望者”三个层级，提供专属开箱仪式、产地溯源名额及年度定制晚宴。
          </p>
          <div className="flex gap-4">
            <div className="px-6 py-2 bg-white/10 rounded-full border border-white/20 text-sm font-bold">积分倍增</div>
            <div className="px-6 py-2 bg-white/10 rounded-full border border-white/20 text-sm font-bold">优先采购权</div>
            <div className="px-6 py-2 bg-white/10 rounded-full border border-white/20 text-sm font-bold">主厨定制菜单</div>
          </div>
        </div>
        <div className="w-full md:w-64 aspect-square bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-3xl shadow-2xl flex items-center justify-center">
          <div className="text-center">
            <p className="text-6xl font-black">VIP</p>
            <p className="text-xs tracking-widest mt-2 uppercase font-bold opacity-80">Elite Experience</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingPlan;
