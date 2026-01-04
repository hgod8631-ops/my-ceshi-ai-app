
import React, { useState, useEffect } from 'react';
import { paymentService, PaymentMethod, OrderInfo } from '../services/paymentService';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<'plan' | 'pay'>('plan');
  const [method, setMethod] = useState<PaymentMethod>('wechat');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<OrderInfo | null>(null);

  // 模拟轮询逻辑
  useEffect(() => {
    let timer: number;
    if (step === 'pay' && order) {
      timer = window.setInterval(async () => {
        // 在真实环境中，这里会不停检查后端状态
        // 为了演示，我们添加一个手动模拟成功的按钮或逻辑
        const status = await paymentService.checkStatus(order.orderId);
        if (status === 'success') {
          handleSuccess();
        }
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [step, order]);

  if (!isOpen) return null;

  const handleStartPay = async () => {
    setLoading(true);
    try {
      const orderInfo = await paymentService.createOrder('monthly_19_9', method);
      setOrder(orderInfo);
      setStep('pay');
    } catch (e) {
      alert('订单创建失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = () => {
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#262626] border border-amber-500/30 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/10 animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="p-6 pb-0 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">
            {step === 'plan' ? '升级专家模式' : '确认支付'}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full text-gray-500 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {step === 'plan' ? (
          <div className="p-6 space-y-6">
            {/* 权益卡片 (KIMI 风格) */}
            <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/30 rounded-2xl p-4 space-y-3 shadow-lg">
              {[
                { t: '超长上下文', d: '支持输入万字长文，深度解析经典' },
                { t: '专家级模型', d: '接入 Dify Paid 增强型推理引擎' },
                { t: '优先响应', d: '高峰时段免排队，极速出字' }
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="mt-1 text-amber-500 flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-gray-200">{item.t}</div>
                    <div className="text-xs text-gray-400 leading-relaxed">{item.d}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 价格选择 */}
            <div className="border-2 border-amber-500 bg-gradient-to-r from-amber-500/10 to-amber-500/5 rounded-2xl p-4 flex justify-between items-center relative overflow-hidden shadow-lg shadow-amber-500/10">
               <div className="absolute top-0 right-0 bg-amber-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md">推荐</div>
               <div>
                 <div className="text-sm font-bold text-white">连续包月计划</div>
                 <div className="text-xs text-gray-400">自动续费，可随时取消</div>
               </div>
               <div className="text-right">
                 <div className="text-3xl font-black text-amber-500">￥199</div>
                 <div className="text-xs text-gray-500 line-through">￥26800</div>
               </div>
            </div>

            {/* 支付方式选择 */}
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setMethod('wechat')}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${method === 'wechat' ? 'border-emerald-500 bg-emerald-500/5 text-emerald-500' : 'border-gray-800 bg-[#1a1a1a] text-gray-500'}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.016 2c-5.523 0-10 4.029-10 9 0 2.828 1.468 5.341 3.75 7.02l-.634 2.226 2.378-1.218a10.954 10.954 0 0 0 4.506.972c5.523 0 10-4.029 10-9s-4.477-9-10-9zm5.5 6.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-4.5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm1 6.5c-.828 0-1.5-.448-1.5-1s.672-1 1.5-1 1.5.448 1.5 1-.672 1-1.5 1zm4 0c-.828 0-1.5-.448-1.5-1s.672-1 1.5-1 1.5.448 1.5 1-.672 1-1.5 1z"/></svg>
                <span className="text-sm font-bold">微信支付</span>
              </button>
              <button 
                onClick={() => setMethod('alipay')}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${method === 'alipay' ? 'border-blue-500 bg-blue-500/5 text-blue-500' : 'border-gray-800 bg-[#1a1a1a] text-gray-500'}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.128 13.914l-.625.321c-1.346.691-3.23.865-4.414.156-.842-.505-1.125-1.428-.79-2.315.335-.887 1.127-1.47 2.112-1.47h2.89v-.43c0-1.077-.852-1.93-1.929-1.93h-2.12c-.225 0-.41-.184-.41-.41V9.03c0-.226.185-.41.41-.41h2.12c1.47 0 2.668 1.198 2.668 2.668v4.626h.088zm-3.715-2.583c-.482 0-.877.262-.971.614-.093.352.015.684.288.847.45.27 1.25.21 1.838-.1l.133-.068v-1.293h-1.288z"/></svg>
                <span className="text-sm font-bold">支付宝</span>
              </button>
            </div>

            <button
              onClick={handleStartPay}
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-black py-4 rounded-2xl transition-all shadow-lg shadow-amber-500/20 active:scale-[0.98] disabled:opacity-50 disabled:shadow-none"
            >
              {loading ? '正在调起支付...' : '确认协议并支付'}
            </button>
          </div>
        ) : (
          <div className="p-8 flex flex-col items-center">
            {/* 支付二维码区域 */}
            <div className={`p-4 bg-white rounded-2xl mb-6 border-4 shadow-lg ${method === 'wechat' ? 'border-emerald-500/30 shadow-emerald-500/10' : 'border-blue-500/30 shadow-blue-500/10'}`}>
               <div className="w-48 h-48 bg-gray-100 flex flex-col items-center justify-center relative overflow-hidden rounded-lg">
                  {/* 这里实际开发中应放：<QRCode value={order.payUrl} /> */}
                  <div className="grid grid-cols-6 gap-1 w-full h-full p-2 opacity-20">
                     {Array.from({length: 36}).map((_, i) => <div key={i} className="bg-black rounded-sm"></div>)}
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     {method === 'wechat' ? (
                       <div className="text-emerald-600 font-bold text-center">
                          <div className="text-lg mb-1">微信支付</div>
                          <div className="text-xs text-gray-500 font-normal">扫码完成支付</div>
                       </div>
                     ) : (
                       <div className="text-blue-600 font-bold text-center">
                          <div className="text-lg mb-1">支付宝支付</div>
                          <div className="text-xs text-gray-500 font-normal">扫码完成支付</div>
                       </div>
                     )}
                  </div>
               </div>
            </div>

            <div className="text-center space-y-2">
              <div className="text-sm font-bold text-gray-200">请使用{method === 'wechat' ? '微信' : '支付宝'}扫码支付</div>
              <div className="text-xs text-gray-500">支付完成后系统将自动为您开通</div>
            </div>

            <div className="mt-8 flex gap-4 w-full">
               <button
                 onClick={() => setStep('plan')}
                 className="flex-1 py-3 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
               >
                 返回修改
               </button>
               <button
                 onClick={handleSuccess}
                 className={`flex-1 py-3 rounded-xl text-sm font-bold border-2 transition-all shadow-lg active:scale-[0.98] ${method === 'wechat' ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 shadow-emerald-500/10' : 'border-blue-500/40 text-blue-400 bg-blue-500/5 hover:bg-blue-500/10 shadow-blue-500/10'}`}
               >
                 已完成支付
               </button>
            </div>
          </div>
        )}

        <div className="px-6 pb-6 text-xs text-gray-500 text-center bg-gray-900/50 rounded-b-3xl">
          <div className="flex items-center justify-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-500">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span>安全加密支付环境，保护您的财产安全</span>
          </div>
        </div>
      </div>
    </div>
  );
};
