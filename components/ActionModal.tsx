
import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Download, Send, Loader2, FileText, ClipboardList, Database } from 'lucide-react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

interface ActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type: 'download' | 'publish' | 'detail' | 'contact' | 'track' | 'server-data';
  data?: any;
}

const ActionModal: React.FC<ActionModalProps> = ({ isOpen, onClose, title, type, data }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      if (type === 'download' || type === 'publish') {
        const timer = setTimeout(() => setStep(1), 1500);
        const timer2 = setTimeout(() => setStep(2), 3000);
        return () => { clearTimeout(timer); clearTimeout(timer2); };
      }
    }
  }, [isOpen, type]);

  const renderMarkdown = (text: string) => {
    const rawHtml = marked.parse(text) as string;
    return { __html: DOMPurify.sanitize(rawHtml) };
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        <div className="p-6 border-b flex justify-between items-center bg-slate-50 shrink-0">
          <div className="flex items-center gap-2">
            {type === 'server-data' && <Database size={20} className="text-blue-600" />}
            <h3 className="text-xl font-bold text-slate-800">{title}</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 overflow-y-auto flex-1">
          {type === 'download' && (
            <div className="text-center space-y-6">
              {step < 2 ? (
                <div className="flex flex-col items-center">
                  <Loader2 size={48} className="text-blue-600 animate-spin mb-4" />
                  <p className="text-slate-600 font-medium">正在从服务器请求最新策划案...</p>
                  <div className="w-full h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">
                    <div className={`h-full bg-blue-600 transition-all duration-1000 ${step === 1 ? 'w-2/3' : 'w-1/3'}`}></div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-2">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <p className="text-xl font-bold text-slate-800">数据库同步完成</p>
                  <p className="text-slate-500 mt-2">PDF 报表已成功从服务器生成。</p>
                  <button onClick={onClose} className="mt-6 w-full py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2">
                    <Download size={18} /> 立即下载
                  </button>
                </div>
              )}
            </div>
          )}

          {type === 'publish' && (
            <div className="text-center space-y-6">
              {step < 2 ? (
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-4 relative overflow-hidden">
                    <Database size={32} className={`text-blue-600 transition-transform duration-500 ${step === 1 ? '-translate-y-2 translate-x-2' : ''}`} />
                  </div>
                  <p className="text-slate-600 font-medium">正在将方案写入远程数据库...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center animate-in fade-in scale-95">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mb-4 shadow-lg shadow-blue-200">
                    <CheckCircle2 size={32} />
                  </div>
                  <p className="text-xl font-bold text-slate-800">数据发布成功</p>
                  <p className="text-slate-500 mt-2">内容已成功同步至生产环境数据库。</p>
                  <button onClick={onClose} className="mt-6 w-full py-3 bg-blue-600 text-white rounded-xl font-bold">
                    返回工作台
                  </button>
                </div>
              )}
            </div>
          )}

          {type === 'server-data' && (
            <div className="space-y-6">
              {!data ? (
                <div className="flex flex-col items-center py-12">
                  <Loader2 size={40} className="text-blue-500 animate-spin mb-4" />
                  <p className="text-slate-500">正在与后端数据库通讯中...</p>
                </div>
              ) : (
                <div className="prose prose-slate max-w-none animate-in fade-in duration-700">
                   <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 rounded-r-xl">
                    <p className="text-blue-800 font-bold flex items-center gap-2 text-sm uppercase">
                      <ClipboardList size={18} />
                      后端系统返回内容
                    </p>
                  </div>
                  <div 
                    className="text-slate-700 leading-relaxed font-sans text-sm md:text-base"
                    dangerouslySetInnerHTML={renderMarkdown(data)} 
                  />
                </div>
              )}
            </div>
          )}

          {type === 'detail' && data && (
            <div className="space-y-6">
              <div className="flex gap-6 items-center">
                <div className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-100">
                  {data.icon}
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-800">{data.name}</h4>
                  <p className="text-blue-600 font-bold">{data.price}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">数据库状态</p>
                  <p className="font-bold text-green-600">IN STOCK</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">后端 ID</p>
                  <p className="font-mono text-slate-700 text-xs">SKU_{data.id || 'N/A'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {type === 'server-data' && data && (
          <div className="p-4 bg-slate-50 border-t shrink-0 flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
            >
              确认并同步
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActionModal;
