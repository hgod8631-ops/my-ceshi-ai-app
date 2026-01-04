
import React from 'react';
import { Conversation, MemberInfo } from '../types';

interface SidebarProps {
  conversations: Conversation[];
  currentId: string | null;
  isOpen: boolean;
  viewMode: string;
  isSubscribed: boolean;
  memberInfo: MemberInfo;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
  onSwitchToView: (view: any) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  conversations,
  currentId,
  isOpen,
  viewMode,
  isSubscribed,
  memberInfo,
  onSelect,
  onNewChat,
  onDeleteChat,
  onSwitchToView,
  onLogout
}) => {
  // 权限判断
  const hasExpertAccess = memberInfo.level === 'expert' || memberInfo.level === 'consultant';
  const hasConsultantAccess = memberInfo.level === 'consultant';

  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#171717] transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col border-r border-white/5`}>
      <div className="p-4 space-y-2">
        <div className="px-3 py-4 mb-2">
          <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-500">传统文化与现代心理</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">Tradition & Modernity</p>
        </div>

        <button onClick={onNewChat} className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium border rounded-lg transition-colors ${viewMode === 'gemini' ? 'bg-[#2f2f2f] border-gray-600' : 'border-gray-700 text-gray-400 hover:bg-[#2f2f2f]'}`}>
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            新建对话
          </div>
        </button>

        {/* 专家咨询 - 带锁定状态 */}
        <button onClick={() => onSwitchToView('dify')} className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-medium border rounded-lg transition-colors ${viewMode === 'dify' ? 'bg-amber-900/30 border-amber-600 text-amber-200' : 'border-gray-700 text-gray-400 hover:bg-[#2f2f2f]'}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          专家咨询
          {!hasExpertAccess && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto text-amber-500/50"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>}
        </button>

        {/* 顾问服务入口 - 带锁定状态 */}
        <button onClick={() => onSwitchToView('consultant_service')} className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-medium border rounded-lg transition-colors group ${viewMode === 'consultant_service' ? 'bg-indigo-900/30 border-indigo-600 text-indigo-300' : 'border-gray-700 text-gray-400 hover:bg-[#2f2f2f]'}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:animate-pulse"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          私人顾问
          {!hasConsultantAccess ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto text-indigo-500/50"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          ) : (
            <span className="ml-auto text-[9px] bg-indigo-500 text-white px-1.5 rounded-full">SVIP</span>
          )}
        </button>

        <div className="pt-2 flex flex-col gap-1 border-t border-gray-800">
          <button onClick={() => onSwitchToView('weight_loss')} className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-400 rounded-lg hover:bg-[#2f2f2f] ${viewMode === 'weight_loss' && 'text-orange-400'}`}>减肥打卡</button>
          <button onClick={() => onSwitchToView('vegetarian')} className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-400 rounded-lg hover:bg-[#2f2f2f] ${viewMode === 'vegetarian' && 'text-emerald-400'}`}>吃素打卡</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 space-y-1">
        {conversations.length > 0 && <div className="text-xs font-semibold text-gray-500 px-3 py-2 uppercase tracking-wider">近期对话</div>}
        {conversations.map((conv) => (
          <div 
            key={conv.id} 
            className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer text-sm transition-all ${currentId === conv.id ? 'bg-[#2f2f2f] text-white' : 'text-gray-400 hover:bg-[#2f2f2f] hover:text-gray-200'}`} 
            onClick={() => onSelect(conv.id)}
          >
            <span className="truncate flex-1 pr-2">{conv.title}</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                if(window.confirm('确定要删除这段对话吗？')) onDeleteChat(conv.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-opacity"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-800 space-y-3">
        <button
          onClick={() => onSwitchToView('member_center')}
          className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all border ${viewMode === 'member_center' ? 'bg-white/10 border-white/20' : 'bg-gradient-to-r from-gray-800 to-gray-900 border-gray-700 hover:border-gray-500'}`}
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-black font-black text-xs">V</div>
          <div className="flex flex-col items-start text-left">
            <span className="text-xs font-bold text-white">会员中心</span>
            <span className="text-[10px] text-gray-500">
              {memberInfo.level === 'standard' ? '未开通' : `${memberInfo.level === 'expert' ? '专家会员' : '私人顾问'}`}
            </span>
          </div>
          <svg className="ml-auto opacity-40" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>

        <button onClick={() => onSwitchToView('referral')} className="w-full flex items-center gap-3 px-3 py-2 text-xs text-amber-500/80 hover:text-amber-500 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          推广中心
        </button>

        <div
          onClick={() => onSwitchToView('my_account')}
          className="flex items-center justify-between gap-3 px-3 py-2 text-sm text-gray-300 bg-[#1a1a1a] border border-white/5 rounded-xl transition-colors cursor-pointer hover:bg-[#2f2f2f] hover:border-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-[10px] font-bold">访客</div>
            <span className="text-xs">我的账户</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onLogout();
            }} 
            className="p-1.5 hover:text-red-400 text-gray-500 transition-colors group"
            title="退出登录"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:scale-110 transition-transform">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};
