
import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { AuthPage } from './components/AuthPage';
import { CheckInView } from './components/CheckInView';
import { ReferralView } from './components/ReferralView';
import { MemberCenterView } from './components/MemberCenterView';
import { MyAccountView } from './components/MyAccountView';
import { WelcomeSplash } from './components/WelcomeSplash';
import { ChatState, Conversation, Message, Role, ReferralData, MemberInfo } from './types';
import { chatWithDifyStream } from './services/difyService';

const generateInvitationCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [state, setState] = useState<ChatState>(() => {
    const saved = localStorage.getItem('chat_history_trad_v6');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.memberInfo) {
        parsed.memberInfo = { level: 'standard', expiryDate: '', remainingTokens: 1000, totalTokens: 5000 };
      }
      return parsed;
    }
    return {
      conversations: [],
      currentId: null,
      isSidebarOpen: false,
      isStreaming: false,
      viewMode: 'gemini',
      isSubscribed: false,
      isAuthenticated: false,
      checkInData: { weightLoss: [], vegetarian: [] },
      referralData: { myCode: generateInvitationCode(), totalEarnings: 0, invitedCount: 0, secondLevelCount: 0 },
      memberInfo: { level: 'standard', expiryDate: '', remainingTokens: 1000, totalTokens: 5000 }
    };
  });

  useEffect(() => {
    localStorage.setItem('chat_history_trad_v6', JSON.stringify(state));
  }, [state]);

  const handleLoginSuccess = useCallback(() => {
    setState(prev => ({ ...prev, isAuthenticated: true }));
  }, []);
  
  const handleLogout = useCallback(() => {
    if (window.confirm('您确定要退出当前账号吗？')) {
      setState(prev => ({ 
        ...prev, 
        isAuthenticated: false,
        currentId: null,
        viewMode: 'gemini',
        isSidebarOpen: false
      }));
    }
  }, []);

  const handleNewChat = useCallback(() => {
    const newId = crypto.randomUUID();
    const newConv: Conversation = { id: newId, title: '新对话', messages: [], updatedAt: Date.now() };
    setState(prev => ({ ...prev, conversations: [newConv, ...prev.conversations], currentId: newId, isSidebarOpen: false, viewMode: 'gemini' }));
  }, []);

  const handleSelectChat = useCallback((id: string) => {
    setState(prev => ({ ...prev, currentId: id, isSidebarOpen: false, viewMode: (prev.viewMode === 'dify' || prev.viewMode === 'gemini' || prev.viewMode === 'consultant_service') ? prev.viewMode : 'gemini' }));
  }, []);

  const handleDeleteChat = useCallback((id: string) => {
    setState(prev => {
      const newConversations = prev.conversations.filter(c => c.id !== id);
      return {
        ...prev,
        conversations: newConversations,
        currentId: prev.currentId === id ? (newConversations[0]?.id || null) : prev.currentId
      };
    });
  }, []);

  const handleSwitchToView = useCallback((view: any) => {
    if (view === 'dify') {
      if (state.memberInfo.level === 'standard') {
        alert('「专家模式」需要开通专家会员或以上。');
        setState(prev => ({ ...prev, viewMode: 'member_center', isSidebarOpen: false }));
        return;
      }
    }
    if (view === 'consultant_service') {
      if (state.memberInfo.level !== 'consultant') {
        alert('「私人顾问」为尊享会员专属服务。');
        setState(prev => ({ ...prev, viewMode: 'member_center', isSidebarOpen: false }));
        return;
      }
    }
    setState(prev => ({ ...prev, viewMode: view, isSidebarOpen: false }));
  }, [state.memberInfo.level]);

  const handlePaymentSuccess = useCallback(() => {
    setState(prev => ({ 
      ...prev, 
      isSubscribed: true, 
      memberInfo: { 
        ...prev.memberInfo, 
        level: 'expert', 
        remainingTokens: 10000, 
        totalTokens: 10000, 
        expiryDate: '2025-12-31' 
      } 
    }));
    alert('支付成功！特权已即时生效。');
  }, []);

  const handleCheckIn = useCallback((date: string) => {
    setState(prev => {
      const type = prev.viewMode === 'weight_loss' ? 'weightLoss' : 'vegetarian';
      if (prev.checkInData[type as 'weightLoss' | 'vegetarian'].includes(date)) return prev;
      return {
        ...prev,
        checkInData: {
          ...prev.checkInData,
          [type]: [...prev.checkInData[type as 'weightLoss' | 'vegetarian'], date]
        }
      };
    });
  }, []);

  const handleSendMessage = async (content: string) => {
    let activeId = state.currentId;
    let conversations = [...state.conversations];
    const targetMode = state.viewMode === 'dify' || state.viewMode === 'consultant_service' ? 'paid' : 'free';

    if (!activeId || (state.viewMode !== 'gemini' && state.viewMode !== 'dify' && state.viewMode !== 'consultant_service')) {
      activeId = crypto.randomUUID();
      conversations = [{ id: activeId, title: content.slice(0, 20), messages: [], updatedAt: Date.now() }, ...conversations];
    }

    const userMessage: Message = { id: crypto.randomUUID(), role: Role.USER, content, timestamp: Date.now() };
    const assistantPlaceholder: Message = { id: 'stream-placeholder', role: Role.ASSISTANT, content: '', timestamp: Date.now() };

    setState(prev => ({
      ...prev,
      isStreaming: true,
      currentId: activeId,
      viewMode: (prev.viewMode === 'gemini' || prev.viewMode === 'dify' || prev.viewMode === 'consultant_service') ? prev.viewMode : 'gemini',
      memberInfo: { ...prev.memberInfo, remainingTokens: Math.max(0, prev.memberInfo.remainingTokens - 10) },
      conversations: conversations.map(c => c.id === activeId ? { ...c, title: c.messages.length === 0 ? content.slice(0, 20) : c.title, messages: [...c.messages, userMessage, assistantPlaceholder], updatedAt: Date.now() } : c)
    }));

    let fullResponse = "";
    await chatWithDifyStream(content, conversations.find(c => c.id === activeId)?.difyConversationId, targetMode as any, (chunk, conversationId) => {
      fullResponse += chunk;
      setState(prev => ({ ...prev, conversations: prev.conversations.map(c => c.id === activeId ? { ...c, difyConversationId: conversationId || c.difyConversationId, messages: c.messages.map(m => m.id === 'stream-placeholder' ? { ...m, content: fullResponse } : m) } : c) }));
    }, () => setState(prev => ({ ...prev, isStreaming: false })));
  };

  const renderMainView = () => {
    switch(state.viewMode) {
      case 'weight_loss':
      case 'vegetarian':
        return <CheckInView type={state.viewMode} checkInData={state.checkInData[state.viewMode === 'weight_loss' ? 'weightLoss' : 'vegetarian']} onCheckIn={handleCheckIn} onToggleSidebar={() => setState(p => ({ ...p, isSidebarOpen: !p.isSidebarOpen }))} />;
      case 'referral':
        return <ReferralView referralData={state.referralData} onToggleSidebar={() => setState(p => ({ ...p, isSidebarOpen: !p.isSidebarOpen }))} />;
      case 'member_center':
        return <MemberCenterView memberInfo={state.memberInfo} onToggleSidebar={() => setState(p => ({ ...p, isSidebarOpen: !p.isSidebarOpen }))} onPaymentSuccess={handlePaymentSuccess} />;
      case 'my_account':
        return <MyAccountView memberInfo={state.memberInfo} onToggleSidebar={() => setState(p => ({ ...p, isSidebarOpen: !p.isSidebarOpen }))} onLogout={handleLogout} />;
      case 'consultant_service':
        return <ChatInterface messages={state.conversations.find(c => c.id === state.currentId)?.messages || []} isStreaming={state.isStreaming} viewMode="dify" onSendMessage={handleSendMessage} onToggleSidebar={() => setState(p => ({ ...p, isSidebarOpen: !p.isSidebarOpen }))} />;
      default:
        const chatViewMode: ChatViewMode = ((state.viewMode as ViewMode) === 'consultant_service' || state.viewMode === 'dify') ? state.viewMode as ChatViewMode : 'dify';
        return <ChatInterface messages={state.conversations.find(c => c.id === state.currentId)?.messages || []} isStreaming={state.isStreaming} viewMode={chatViewMode} onSendMessage={handleSendMessage} onToggleSidebar={() => setState(p => ({ ...p, isSidebarOpen: !p.isSidebarOpen }))} />;
    }
  };

  if (showSplash) return <WelcomeSplash onStart={() => setShowSplash(false)} />;

  if (!state.isAuthenticated) return <AuthPage onLoginSuccess={handleLoginSuccess} />;

  return (
    <div className="flex h-screen w-full text-white overflow-hidden bg-[#212121]">
      <Sidebar 
        conversations={state.conversations} 
        currentId={state.currentId} 
        isOpen={state.isSidebarOpen} 
        viewMode={state.viewMode} 
        isSubscribed={state.isSubscribed} 
        memberInfo={state.memberInfo} 
        onSelect={handleSelectChat} 
        onNewChat={handleNewChat} 
        onDeleteChat={handleDeleteChat} 
        onSwitchToView={handleSwitchToView} 
        onLogout={handleLogout} 
      />
      {state.isSidebarOpen && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" onClick={() => setState(prev => ({ ...prev, isSidebarOpen: false }))} />}
      {renderMainView()}
    </div>
  );
};

export default App;
