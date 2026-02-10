
import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Target, 
  Fish, 
  BarChart3, 
  Megaphone, 
  Truck, 
  ShieldCheck, 
  HeartHandshake, 
  Milestone, 
  Users 
} from 'lucide-react';
import { NavItem } from './types';
import Overview from './views/Overview';
import BrandIdentity from './views/BrandIdentity';
import ProductCatalog from './views/ProductCatalog';
import MarketResearch from './views/MarketResearch';
import MarketingPlan from './views/MarketingPlan';
import Logistics from './views/Logistics';
import QualityControl from './views/QualityControl';
import CustomerService from './views/CustomerService';
import FutureRoadmap from './views/FutureRoadmap';
import Partnerships from './views/Partnerships';
import { PixelFish, PixelBubble } from './components/PixelArt';
import ActionModal from './components/ActionModal';

const navItems: NavItem[] = [
  { id: '1', label: '品牌概览', icon: <Home size={20} />, path: '/' },
  { id: '2', label: '品牌形象', icon: <Target size={20} />, path: '/identity' },
  { id: '3', label: '产品目录', icon: <Fish size={20} />, path: '/products' },
  { id: '4', label: '市场调研', icon: <BarChart3 size={20} />, path: '/market' },
  { id: '5', label: '营销方案', icon: <Megaphone size={20} />, path: '/marketing' },
  { id: '6', label: '物流仓储', icon: <Truck size={20} />, path: '/logistics' },
  { id: '7', label: '质量保障', icon: <ShieldCheck size={20} />, path: '/quality' },
  { id: '8', label: '客户服务', icon: <HeartHandshake size={20} />, path: '/service' },
  { id: '9', label: '未来规划', icon: <Milestone size={20} />, path: '/roadmap' },
  { id: '10', label: '合作伙伴', icon: <Users size={20} />, path: '/partners' },
];

const App: React.FC = () => {
  const location = useLocation();
  const [modal, setModal] = useState<{ isOpen: boolean; type: any; title: string; data?: any }>({
    isOpen: false,
    type: 'download',
    title: '',
    data: null
  });

  const openModal = (type: string, title: string, data?: any) => {
    setModal({ isOpen: true, type, title, data });
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 fixed h-full z-10 shadow-xl border-r border-slate-800">
        <div className="p-6 flex items-center gap-3 relative overflow-hidden">
          <PixelFish size={32} color="#60a5fa" className="relative z-10" />
          <h1 className="text-xl font-bold tracking-wider text-blue-400 relative z-10">蔚蓝海洋</h1>
          <div className="absolute inset-0 pointer-events-none opacity-20">
             <PixelBubble className="absolute top-2 left-4 animate-bounce" style={{ animationDelay: '0.2s' }} />
             <PixelBubble className="absolute top-8 left-10 animate-bounce" style={{ animationDelay: '0.5s' }} />
             <PixelBubble className="absolute top-4 right-6 animate-bounce" style={{ animationDelay: '0.8s' }} />
          </div>
        </div>
        <nav className="mt-4 px-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                location.pathname === item.path
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">当前版本</p>
            <p className="text-sm font-bold text-blue-400">V2.0 战略策划案</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
              {navItems.find(item => item.path === location.pathname)?.label || '蔚蓝海洋'}
            </h2>
            <p className="text-slate-500 mt-1 uppercase text-sm tracking-widest font-medium">AzureOcean Brand Strategy 2024</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => openModal('download', '正在准备导出...')}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition shadow-sm font-medium"
            >
              下载PDF
            </button>
            <button 
              onClick={() => openModal('publish', '方案发布流程')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md font-medium"
            >
              发布方案
            </button>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/identity" element={<BrandIdentity />} />
            <Route path="/products" element={<ProductCatalog onDetailClick={(p: any) => openModal('detail', '产品规格详情', p)} />} />
            <Route path="/market" element={<MarketResearch />} />
            <Route path="/marketing" element={<MarketingPlan />} />
            <Route path="/logistics" element={<Logistics />} />
            <Route path="/quality" element={<QualityControl />} />
            <Route path="/service" element={<CustomerService onConsultClick={() => openModal('contact', '在线咨询服务')} />} />
            <Route path="/roadmap" element={<FutureRoadmap />} />
            <Route path="/partners" element={<Partnerships />} />
          </Routes>
        </div>
      </main>

      {/* Global Modal System */}
      <ActionModal 
        isOpen={modal.isOpen} 
        onClose={() => setModal({ ...modal, isOpen: false })} 
        type={modal.type} 
        title={modal.title} 
        data={modal.data}
      />
    </div>
  );
};

export default App;
