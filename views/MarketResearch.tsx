
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';

const data = [
  { name: '2020', value: 450 },
  { name: '2021', value: 580 },
  { name: '2022', value: 720 },
  { name: '2023', value: 950 },
  { name: '2024 (E)', value: 1200 },
];

const segmentData = [
  { name: '高端家庭', value: 45 },
  { name: '精品餐饮', value: 30 },
  { name: '企业团购', value: 15 },
  { name: '其他', value: 10 },
];

const COLORS = ['#2563EB', '#22D3EE', '#FB923C', '#94A3B8'];

const MarketResearch: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6">水产消费增长趋势 (亿/年)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6">核心目标客群占比 (%)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {segmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
        <h3 className="text-xl font-bold text-blue-900 mb-4">市场洞察摘要</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <li className="flex gap-3 text-blue-800">
            <span className="font-bold">01.</span>
            <span>消费升级背景下，高端预制水产及原鲜直供需求年复合增长率超过20%。</span>
          </li>
          <li className="flex gap-3 text-blue-800">
            <span className="font-bold">02.</span>
            <span>消费者对产地透明度和食品安全的可溯源性呈现前所未有的关注。</span>
          </li>
          <li className="flex gap-3 text-blue-800">
            <span className="font-bold">03.</span>
            <span>由于供应链优化，一线城市4小时送达已成为高端品牌竞争的新基准。</span>
          </li>
          <li className="flex gap-3 text-blue-800">
            <span className="font-bold">04.</span>
            <span>品牌化水产溢价能力相比普通白牌水产提升了35%以上。</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default MarketResearch;
