import React, { useState } from 'react';
import { MemberInfo } from '../types';
import { ServiceAgreement } from './ServiceAgreement';
import { PrivacyPolicy } from './PrivacyPolicy';

interface MyAccountViewProps {
  memberInfo: MemberInfo;
  onToggleSidebar: () => void;
  onLogout: () => void;
}

export const MyAccountView: React.FC<MyAccountViewProps> = ({
  memberInfo,
  onToggleSidebar,
  onLogout
}) => {
  const [theme, setTheme] = useState<'light' | 'dark' | 'auto'>('dark');
  const [language, setLanguage] = useState<'zh' | 'en'>('zh');
  const [notifications, setNotifications] = useState(true);
  const [showServiceAgreement, setShowServiceAgreement] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showComputePowerModal, setShowComputePowerModal] = useState(false);

  // 用户数据
  const userData = {
    avatar: '文',
    name: '传统文化探索者',
    email: 'user@yidaowh.xyz',
    joinDate: '2024-01-15',
    totalConversations: 156,
    totalTokens: 12580,
    favoriteTopics: ['儒家智慧', '传统文化', '现代心理学'],
    lastActive: '2024-01-04',
    accountLevel: memberInfo.level,
    membershipExpiry: memberInfo.expiryDate || '永久'
  };

  // 使用统计数据
  const usageStats = {
    thisMonthConversations: 156,
    thisMonthTokens: 2340,
    totalConversations: 1256,
    totalTokens: 45678,
    satisfaction: 98.5
  };

  const handleSettingClick = (setting: string) => {
    switch(setting) {
      case 'theme':
        setTheme(prev => prev === 'dark' ? 'light' : prev === 'light' ? 'auto' : 'dark');
        break;
      case 'language':
        setLanguage(prev => prev === 'zh' ? 'en' : 'zh');
        break;
      case 'notifications':
        setNotifications(prev => !prev);
        break;
      case 'privacy':
        setShowPrivacyPolicy(true);
        break;
      case 'terms':
        setShowServiceAgreement(true);
        break;
      case 'help':
        alert('帮助中心功能开发中...');
        break;
      case 'feedback':
        alert('意见反馈功能开发中...');
        break;
      case 'export':
        alert('数据导出功能开发中...');
        break;
      case 'security':
        alert('账户安全设置开发中...');
        break;
      case 'logout':
        if (window.confirm('确定要退出登录吗？')) {
          onLogout();
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#1a1a1a] h-screen overflow-hidden text-white">
      <header className="h-14 flex items-center justify-between px-4 border-b border-white/5 bg-[#1a1a1a]/80 backdrop-blur-xl z-20">
        <div className="flex items-center gap-3">
          <button onClick={onToggleSidebar} className="p-2 hover:bg-white/5 rounded-lg lg:hidden">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <div className="font-bold text-lg">个人中心</div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-md mx-auto p-4 space-y-6">

          {/* 用户信息卡片 */}
          <div className="bg-[#262626] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-amber-500 flex items-center justify-center text-black font-black text-2xl">
                {userData.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{userData.name}</h3>
                <p className="text-gray-400 text-sm">{userData.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    memberInfo.level === 'standard'
                      ? 'bg-gray-600 text-gray-300'
                      : memberInfo.level === 'expert'
                        ? 'bg-amber-500 text-black'
                        : 'bg-purple-500 text-white'
                  }`}>
                    {memberInfo.level === 'standard' ? '免费用户' : memberInfo.level === 'expert' ? '专家会员' : '私人顾问'}
                  </span>
                </div>
              </div>
            </div>

            {/* 算力信息 */}
            <div className="bg-[#1a1a1a] rounded-xl p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-400">剩余算力</span>
                <span
                  className="text-xs text-amber-500 cursor-pointer hover:text-amber-400"
                  onClick={() => setShowComputePowerModal(true)}
                >
                  了解算力
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-2xl font-black tabular-nums">{memberInfo.remainingTokens}</span>
                <span className="text-gray-500 text-sm">/ {memberInfo.totalTokens}</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-1000"
                  style={{ width: `${(memberInfo.remainingTokens / memberInfo.totalTokens) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* 使用统计 */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-400 px-2">使用统计</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#262626] border border-white/5 rounded-2xl p-4 text-center">
                <div className="text-2xl font-black text-amber-500 mb-1">{usageStats.thisMonthConversations}</div>
                <div className="text-xs text-gray-400">本月对话数</div>
              </div>
              <div className="bg-[#262626] border border-white/5 rounded-2xl p-4 text-center">
                <div className="text-2xl font-black text-amber-500 mb-1">{usageStats.thisMonthTokens.toLocaleString()}</div>
                <div className="text-xs text-gray-400">本月算力消耗</div>
              </div>
              <div className="bg-[#262626] border border-white/5 rounded-2xl p-4 text-center">
                <div className="text-2xl font-black text-amber-500 mb-1">{usageStats.totalConversations}</div>
                <div className="text-xs text-gray-400">累计对话数</div>
              </div>
              <div className="bg-[#262626] border border-white/5 rounded-2xl p-4 text-center">
                <div className="text-2xl font-black text-amber-500 mb-1">{usageStats.satisfaction}%</div>
                <div className="text-xs text-gray-400">满意度评分</div>
              </div>
            </div>
          </div>

          {/* 设置选项 */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-400 px-2">通用设置</h4>

            {/* 主题设置 */}
            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('theme')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-400">
                      <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                    </svg>
                  </div>
                  <span className="font-medium">主题</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">
                    {theme === 'dark' ? '深色' : theme === 'light' ? '浅色' : '跟随系统'}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                    <path d="M9 18l6-6-6-6"/>
                  </svg>
                </div>
              </button>
            </div>

            {/* 语言设置 */}
            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('language')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-400">
                      <path d="M5 8l6 6M5 16l6-6"/>
                    </svg>
                  </div>
                  <span className="font-medium">语言</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">
                    {language === 'zh' ? '中文' : 'English'}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                    <path d="M9 18l6-6-6-6"/>
                  </svg>
                </div>
              </button>
            </div>

            {/* 通知设置 */}
            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('notifications')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-orange-400">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                  </div>
                  <span className="font-medium">通知</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSettingClick('notifications');
                    }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${notifications ? 'bg-amber-500' : 'bg-gray-600'}`}
                  >
                    <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${notifications ? 'translate-x-5' : 'translate-x-1'}`} />
                  </button>
                </div>
              </button>
            </div>
          </div>

          {/* 账户管理 */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-400 px-2">账户管理</h4>

            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('security')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-400">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <circle cx="12" cy="16" r="1"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                  <span className="font-medium">账户安全</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>

            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('export')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-400">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                  </div>
                  <span className="font-medium">数据导出</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>

            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('privacy')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-400">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <circle cx="12" cy="16" r="1"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                  <span className="font-medium">隐私政策</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>

            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('terms')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-teal-400">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14,2 14,8 20,8"/>
                    </svg>
                  </div>
                  <span className="font-medium">服务协议</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>

            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('help')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan-400">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                      <path d="M12 17h.01"/>
                    </svg>
                  </div>
                  <span className="font-medium">帮助中心</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>

            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('feedback')}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-pink-400">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                  </div>
                  <span className="font-medium">意见反馈</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>

            <div className="bg-[#262626] border border-white/5 rounded-2xl overflow-hidden">
              <button
                onClick={() => handleSettingClick('logout')}
                className="w-full flex items-center justify-between p-4 hover:bg-red-500/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-400">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                      <polyline points="16 17 21 12 16 7"/>
                      <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                  </div>
                  <span className="font-medium text-red-400">退出登录</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>
          </div>

          {/* 底部信息 */}
          <div className="text-center py-4">
            <p className="text-xs text-gray-500 mb-2">传统文化与现代心理</p>
            <p className="text-xs text-gray-600">版本 1.0.0</p>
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