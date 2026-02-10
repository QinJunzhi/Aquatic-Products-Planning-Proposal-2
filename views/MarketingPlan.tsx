
import React, { useState } from 'react';
import { Smartphone, Store, Gift, Share2, Server, LayoutTemplate } from 'lucide-react';
import ActionModal from '../components/ActionModal';
import { MarketingService } from '../services/api';

const MarketingPlan: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [copy, setCopy] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('蓝鳍金枪鱼');

  const fetchTemplate = async () => {
    setIsSyncing(true);
    setIsModalOpen(true);
    setCopy(null);

    const result = await MarketingService.generateCopy(selectedProduct);
    
    // Simulated Markdown response from Backend
    const mockTemplate = `
### ${selectedProduct} 营销方案模版 (V2.0)

**1. 品牌金句 (Slogan)**
> "蔚蓝深处，只为这一口原鲜。"

**2. 核心卖点架构**
- **#源头直采**: 数据库追踪显示该产品来自 S 级产地。
- **#极致冷链**: 服务器监测到平均配送时长为 3.2 小时。
- **#视觉符号**: 配备专用 **像素风格** 限量礼包。

**3. 渠道投放建议**
针对 **高端家庭** 用户，建议通过后端推送系统在周五 18:00 定点投放。
    `;
    
    setCopy(result ? result.copy : mockTemplate);
    setIsSyncing(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h3 className="text-2xl font-black text-white mb-4 flex items-center gap-2">
              <LayoutTemplate className="text-blue-400" />
              营销方案模版库
            </h3>
            <p className="text-slate-400 mb-6">从后端模版引擎中调用针对性的产品营销案。</p>
            <div className="flex gap-3 mb-6 flex-wrap">
              {['蓝鳍金枪鱼', '澳洲红龙', '帝王蟹', '黑虎虾'].map(p => (
                <button 
                  key={p}
                  onClick={() => setSelectedProduct(p)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition ${selectedProduct === p ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button 
              onClick={fetchTemplate}
              disabled={isSyncing}
              className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-500 transition shadow-lg shadow-blue-900/40 flex items-center gap-2"
            >
              <Server size={18} />
              {isSyncing ? "读取模版中..." : "生成当前单品营销案"}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
          <h3 className="text-2xl font-bold text-slate-800">全域整合营销矩阵</h3>
          <p className="text-slate-500 mt-2">通过线上种草与线下体验，构建闭环式品牌传播体系。</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x border-slate-100">
          {[
            { title: '线上私域', icon: <Smartphone />, desc: '企业微信 + 小程序商城。' },
            { title: '内容种草', icon: <Share2 />, desc: '小红书/抖音深度合作。' },
            { title: '线下快闪', icon: <Store />, desc: '入驻高端商超精品区。' },
            { title: '跨界合作', icon: <Gift />, desc: '高端健身中心联名。' }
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

      <ActionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={`${selectedProduct} 营销模版预览`} 
        type="server-data" 
        data={copy} 
      />
    </div>
  );
};

export default MarketingPlan;
