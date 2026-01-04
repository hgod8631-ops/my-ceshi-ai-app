
import React, { useState } from 'react';
import { MemberInfo } from '../types';
import { paymentService, PaymentMethod } from '../services/paymentService';
import { ServiceAgreement } from './ServiceAgreement';
import { PrivacyPolicy } from './PrivacyPolicy';

interface MemberCenterViewProps {
  memberInfo: MemberInfo;
  onToggleSidebar: () => void;
  onPaymentSuccess: () => void;
}

export const MemberCenterView: React.FC<MemberCenterViewProps> = ({
  memberInfo,
  onToggleSidebar,
  onPaymentSuccess
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'expert' | 'consultant'>('expert');
  const [method, setMethod] = useState<PaymentMethod>('wechat');
  const [isPaying, setIsPaying] = useState(false);
  const [showComputePowerModal, setShowComputePowerModal] = useState(false);
  const [showServiceAgreement, setShowServiceAgreement] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const plans = {
    expert: { name: '专家模式订阅', price: '￥19.9', original: '￥39.9', features: ['增强型推理', '长文本支持', '优先响应'] },
    consultant: { name: '私人顾问服务', price: '￥99.0', original: '￥199', features: ['深度 1-on-1 模拟', '专属知识库', '无限算力'] }
  };

  const handlePay = async () => {
    setIsPaying(true);
    // 模拟支付流程
    setTimeout(() => {
      setIsPaying(false);
      onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#1a1a1a] h-screen overflow-hidden text-white">
      <header className="h-14 flex items-center justify-between px-4 border-b border-white/5 bg-[#1a1a1a]/80 backdrop-blur-xl z-20">
        <div className="flex items-center gap-3">
          <button onClick={onToggleSidebar} className="p-2 hover:bg-white/5 rounded-lg lg:hidden"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>
          <div className="font-bold text-lg">会员中心</div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* 用户资产看板 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                   <div className="px-2 py-0.5 rounded bg-amber-500 text-black text-[10px] font-bold">LV.{memberInfo.level === 'standard' ? '1' : '5'}</div>
                   <span className="text-sm font-medium opacity-60">当前等级</span>
                </div>
                <div className="text-3xl font-black mb-2">{memberInfo.level === 'standard' ? '普通用户' : '尊享会员'}</div>
              </div>
              <div className="text-xs text-gray-500">有效期至：{memberInfo.expiryDate || '永久'}</div>
            </div>

            <div className="bg-[#262626] border border-white/5 rounded-3xl p-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-medium text-gray-400">剩余算力</span>
                <span
                  className="text-xs text-amber-500 underline cursor-pointer hover:text-amber-400"
                  onClick={() => setShowComputePowerModal(true)}
                >
                  什么是算力？
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-black tabular-nums">{memberInfo.remainingTokens}</span>
                <span className="text-gray-500 text-sm">/ {memberInfo.totalTokens} Tokens</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 transition-all duration-1000" 
                  style={{ width: `${(memberInfo.remainingTokens / memberInfo.totalTokens) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* 订阅选项 */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold px-2">订阅升级</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(['expert', 'consultant'] as const).map(pKey => (
                <div 
                  key={pKey}
                  onClick={() => setSelectedPlan(pKey)}
                  className={`relative p-6 rounded-3xl cursor-pointer transition-all border-2 ${selectedPlan === pKey ? 'border-amber-500 bg-amber-500/5 shadow-[0_0_30px_rgba(217,119,6,0.1)]' : 'border-white/5 bg-[#262626] hover:border-white/20'}`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="font-bold text-lg mb-1">{plans[pKey].name}</div>
                      <div className="flex items-baseline gap-2">
                         <span className="text-2xl font-black text-amber-500">{plans[pKey].price}</span>
                         <span className="text-xs text-gray-600 line-through">{plans[pKey].original}</span>
                      </div>
                    </div>
                    {selectedPlan === pKey && <div className="bg-amber-500 rounded-full p-1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg></div>}
                  </div>
                  <ul className="space-y-2">
                    {plans[pKey].features.map((f, i) => (
                      <li key={i} className="text-xs text-gray-400 flex items-center gap-2">
                        <div className="w-1 h-1 bg-amber-500 rounded-full"></div> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 支付收银台 */}
          <div className="bg-[#262626] border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-6 w-full">
              <h4 className="font-bold">选择支付方式</h4>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setMethod('wechat')}
                  className={`flex items-center justify-center gap-3 py-4 rounded-2xl border-2 transition-all ${method === 'wechat' ? 'border-emerald-500 bg-emerald-500/5 text-emerald-500' : 'border-white/5 text-gray-500 hover:bg-white/5'}`}
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12.016 2c-5.523 0-10 4.029-10 9 0 2.828 1.468 5.341 3.75 7.02l-.634 2.226 2.378-1.218a10.954 10.954 0 0 0 4.506.972c5.523 0 10-4.029 10-9s-4.477-9-10-9z"/></svg>
                  <span className="font-bold">微信支付</span>
                </button>
                <button 
                  onClick={() => setMethod('alipay')}
                  className={`flex items-center justify-center gap-3 py-4 rounded-2xl border-2 transition-all ${method === 'alipay' ? 'border-blue-500 bg-blue-500/5 text-blue-500' : 'border-white/5 text-gray-500 hover:bg-white/5'}`}
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"/></svg>
                  <span className="font-bold">支付宝</span>
                </button>
              </div>
              <button 
                onClick={handlePay}
                disabled={isPaying}
                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-black py-4 rounded-2xl transition-all shadow-lg shadow-amber-500/10 disabled:opacity-50"
              >
                {isPaying ? '正在跳转支付...' : `确认支付 ${plans[selectedPlan].price}`}
              </button>
            </div>
            
            <div className="w-full md:w-48 flex flex-col items-center">
              <div className="w-40 h-40 bg-white rounded-2xl p-2 mb-3 shadow-2xl">
                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300 text-[10px] text-center px-4">
                  {isPaying ? "正在生成..." : "扫码二维码完成支付"}
                </div>
              </div>
              <p className="text-[10px] text-gray-600 text-center">
                支付即视为同意
                <button
                  onClick={() => setShowServiceAgreement(true)}
                  className="text-amber-500 hover:text-amber-400 underline mx-1"
                >
                  《用户服务协议》
                </button>
                与
                <button
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="text-amber-500 hover:text-amber-400 underline ml-1"
                >
                  《隐私保护指引》
                </button>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 算力定义弹窗 */}
      {showComputePowerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#262626] border border-amber-500/20 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">什么是算力？</h3>
                <button
                  onClick={() => setShowComputePowerModal(false)}
                  className="p-1 hover:bg-white/10 rounded-full text-gray-500 transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              <div className="space-y-4 text-sm text-gray-300">
                <p>算力是您使用AI对话服务的计量单位。每一次对话都会消耗一定数量的算力。</p>
                <div className="bg-[#1a1a1a] rounded-xl p-4">
                  <h4 className="font-medium mb-2">算力消耗规则：</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• 普通对话：10算力/次</li>
                    <li>• 专家模式：15算力/次</li>
                    <li>• 私人顾问：20算力/次</li>
                  </ul>
                </div>
                <div className="bg-[#1a1a1a] rounded-xl p-4">
                  <h4 className="font-medium mb-2">会员算力福利：</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• 免费用户：1000算力</li>
                    <li>• 专家会员：10000算力</li>
                    <li>• 私人顾问：无限算力</li>
                  </ul>
                </div>
                <div className="bg-[#1a1a1a] rounded-xl p-4">
                  <h4 className="font-medium mb-2">算力恢复：</h4>
                  <ul className="space-y-1 text-xs">
                    <li>• 免费用户：每日恢复100算力</li>
                    <li>• 专家会员：每日恢复500算力</li>
                    <li>• 私人顾问：无需恢复，永久无限</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 用户服务协议页面 */}
      <ServiceAgreement
        isOpen={showServiceAgreement}
        onClose={() => setShowServiceAgreement(false)}
      />

      {/* 隐私保护指引页面 */}
      <PrivacyPolicy
        isOpen={showPrivacyPolicy}
        onClose={() => setShowPrivacyPolicy(false)}
      />
    </div>
  );
};
