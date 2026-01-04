
import React, { useState } from 'react';
import { ReferralData } from '../types';

interface ReferralViewProps {
  referralData: ReferralData;
  onToggleSidebar: () => void;
}

export const ReferralView: React.FC<ReferralViewProps> = ({ referralData, onToggleSidebar }) => {
  const [copied, setCopied] = useState(false);
  
  const inviteLink = `https://yidaowh.xyz/?ref=${referralData.myCode}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#212121] h-screen overflow-hidden">
      <header className="h-14 flex items-center justify-between px-4 border-b border-gray-800/50 flex-shrink-0 z-10 bg-[#212121]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleSidebar}
            className="p-2 hover:bg-[#2f2f2f] rounded-lg lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div className="font-bold text-lg text-amber-500 flex items-center gap-2">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
            </svg>
            推广中心
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 sm:p-8 custom-scrollbar">
        <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* 收益大屏 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#262626] border border-gray-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
              <div className="text-gray-500 text-xs mb-1">累计收益 (元)</div>
              <div className="text-3xl font-bold text-amber-500 tabular-nums">¥{referralData.totalEarnings.toFixed(2)}</div>
            </div>
            <div className="bg-[#262626] border border-gray-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
              <div className="text-gray-500 text-xs mb-1">直邀人数</div>
              <div className="text-3xl font-bold text-white tabular-nums">{referralData.invitedCount}</div>
            </div>
            <div className="bg-[#262626] border border-gray-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
              <div className="text-gray-500 text-xs mb-1">二级团队</div>
              <div className="text-3xl font-bold text-white tabular-nums">{referralData.secondLevelCount}</div>
            </div>
          </div>

          {/* 专属工具卡片 */}
          <div className="bg-gradient-to-br from-amber-600/10 to-black border border-amber-600/20 rounded-3xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-amber-200 mb-6 flex items-center gap-2">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
               专属邀请渠道
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="text-xs text-gray-500 block mb-2">我的邀请码</label>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3 font-mono font-bold text-amber-500 text-xl tracking-wider uppercase">
                      {referralData.myCode}
                    </div>
                    <button 
                      onClick={() => handleCopy(referralData.myCode)}
                      className="bg-amber-600 hover:bg-amber-500 text-white px-4 rounded-xl font-bold transition-colors"
                    >
                      复制
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 block mb-2">推广链接</label>
                  <div className="relative group">
                    <input 
                      readOnly
                      value={inviteLink}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3 text-xs text-gray-400 outline-none truncate pr-16"
                    />
                    <button 
                      onClick={() => handleCopy(inviteLink)}
                      className="absolute right-2 top-1.5 bottom-1.5 bg-gray-800 hover:bg-gray-700 text-white text-[10px] px-3 rounded-lg transition-colors border border-gray-700"
                    >
                      {copied ? "已复制" : "复制链接"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-2xl border border-white/10">
                 {/* 模拟二维码 */}
                 <div className="w-32 h-32 bg-white p-2 rounded-lg mb-4 shadow-xl">
                   <div className="w-full h-full border-4 border-black flex flex-col items-center justify-center p-1 overflow-hidden">
                      <div className="grid grid-cols-4 gap-1 w-full h-full opacity-80">
                         {Array.from({length: 16}).map((_, i) => (
                           <div key={i} className={`bg-black ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-20'}`}></div>
                         ))}
                      </div>
                      <div className="absolute bg-white p-1 rounded-sm border border-gray-200">
                         <div className="w-4 h-4 bg-amber-600 rounded-full"></div>
                      </div>
                   </div>
                 </div>
                 <div className="text-[10px] text-gray-400 font-medium">保存专属推广海报</div>
              </div>
            </div>
          </div>

          {/* 规则说明 */}
          <div className="bg-[#262626] border border-gray-800 rounded-3xl p-6">
            <h3 className="font-bold text-gray-200 mb-4">分销合伙人规则</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</div>
                <div>
                  <div className="text-sm font-semibold text-gray-100 mb-0.5">一级邀请奖励 (直邀)</div>
                  <p className="text-xs text-gray-500">邀请好友通过您的链接注册并订阅“专家模式”，您将获得充值金额 <span className="text-amber-500 font-bold">30%</span> (待定) 的即时分成。</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</div>
                <div>
                  <div className="text-sm font-semibold text-gray-100 mb-0.5">二级团队奖励 (间邀)</div>
                  <p className="text-xs text-gray-500">您邀请的好友再次邀请他人订阅，您仍可获得其充值金额 <span className="text-amber-500 font-bold">10%</span> (待定) 的间接分成。</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</div>
                <div>
                  <div className="text-sm font-semibold text-gray-100 mb-0.5">结算方式</div>
                  <p className="text-xs text-gray-500">收益将实时累计，满 100 元即可申请提现。佣金比例后续可由系统统一调整。</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-gray-600 py-4">
             让智慧传递，不仅是修行，更是共赢。
          </div>
        </div>
      </div>
    </div>
  );
};
