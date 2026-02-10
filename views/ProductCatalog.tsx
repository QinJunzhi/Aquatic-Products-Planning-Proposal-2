
import React from 'react';
import { PixelFish, PixelCrab, PixelShrimp } from '../components/PixelArt';

interface ProductCatalogProps {
  onDetailClick?: (product: any) => void;
}

const products = [
  { id: 1, name: '新西兰蓝鳍金枪鱼', cat: '深海鱼类', price: '￥899/kg', icon: <PixelFish size={64} color="#1d4ed8" /> },
  { id: 2, name: '澳洲红岩龙虾', cat: '虾蟹类', price: '￥1280/只', icon: <PixelCrab size={64} color="#b91c1c" /> },
  { id: 3, name: '黑虎虾王', cat: '虾蟹类', price: '￥258/盒', icon: <PixelShrimp size={64} color="#c2410c" /> },
  { id: 4, name: '大连极品海参', cat: '滋补类', price: '￥4500/盒', icon: <PixelFish size={64} color="#334155" /> },
  { id: 5, name: '北极深海甜虾', cat: '冷冻原鲜', price: '￥168/袋', icon: <PixelShrimp size={64} color="#f87171" /> },
  { id: 6, name: '帝王蟹脚', cat: '虾蟹类', price: '￥599/kg', icon: <PixelCrab size={64} color="#ef4444" /> },
];

const ProductCatalog: React.FC<ProductCatalogProps> = ({ onDetailClick }) => {
  return (
    <div className="space-y-8">
      <div className="flex gap-4 mb-6">
        {['全部', '鱼类', '虾蟹', '贝类', '精品礼盒'].map((tag, i) => (
          <button key={i} className={`px-4 py-2 rounded-full text-sm font-bold ${i === 0 ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
            <div className="mb-6 flex justify-center py-8 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-colors">
              {p.icon}
            </div>
            <div>
              <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">{p.cat}</span>
              <h4 className="text-xl font-black text-slate-800 mt-1">{p.name}</h4>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-2xl font-bold text-slate-900">{p.price}</span>
                <button 
                  onClick={() => onDetailClick?.(p)}
                  className="px-4 py-2 bg-slate-900 text-white text-sm rounded-xl hover:bg-blue-600 transition shadow-md"
                >
                  详情
                </button>
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-white/80 px-2 py-1 rounded-md text-[10px] font-bold border border-slate-100">
              STOCK: OK
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
