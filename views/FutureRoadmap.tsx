
import React from 'react';
import { Milestone, Flag, Rocket, Globe } from 'lucide-react';

const FutureRoadmap: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <div className="relative border-l-4 border-blue-600/20 ml-6 pl-12 space-y-16">
        {[
          {
            year: '2024 Q1-Q2',
            title: '品牌元年：体系搭建',
            icon: <Flag className="text-white" />,
            desc: '完成全渠道供应链整合，确立高端水产视觉体系，开启一线城市首批前置仓试点。',
            status: 'Done'
          },
          {
            year: '2024 Q3-Q4',
            title: '全速扩张：生态赋能',
            icon: <Rocket className="text-white" />,
            desc: '启动“蔚蓝管家”深度服务计划，覆盖全国10个核心消费城市，实现月流水千万级突破。',
            status: 'Active'
          },
          {
            year: '2025',
            title: '多元生态：品类拓宽',
            icon: <Milestone className="text-white" />,
            desc: '进军预制菜、海洋滋补品领域，建立品牌专属的深海生态牧场。',
            status: 'Future'
          },
          {
            year: '2026+',
            title: '全球化愿景：行业领导者',
            icon: <Globe className="text-white" />,
            desc: '通过数字化手段重塑传统水产业，成为亚洲第一梯队的海洋食品全产业链服务商。',
            status: 'Future'
          }
        ].map((item, i) => (
          <div key={i} className="relative">
            <div className={`absolute -left-[76px] top-0 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
              item.status === 'Done' ? 'bg-green-500' : item.status === 'Active' ? 'bg-blue-600' : 'bg-slate-300'
            }`}>
              {item.icon}
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  item.status === 'Done' ? 'bg-green-100 text-green-700' : item.status === 'Active' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                }`}>
                  {item.year}
                </span>
                <span className="text-slate-300 font-mono text-sm">#{i+1}</span>
              </div>
              <h4 className="text-2xl font-black text-slate-800 mb-3">{item.title}</h4>
              <p className="text-slate-500 leading-relaxed text-lg">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FutureRoadmap;
