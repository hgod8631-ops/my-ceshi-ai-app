
import React, { useState } from 'react';

interface AuthPageProps {
  onLoginSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const startCountdown = () => {
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendCode = async () => {
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      alert('请输入正确的手机号');
      return;
    }
    setLoading(true);

    // ============================================================
    // [对接位置]：发送短信验证码接口
    // 例如：await fetch('/api/auth/send-sms', { body: JSON.stringify({ phone }) });
    // ============================================================
    
    console.log('正在向手机号发送验证码:', phone);

    setTimeout(() => {
      setLoading(false);
      setStep('code');
      startCountdown();
    }, 1000);
  };

  const handleVerifyAndLogin = async () => {
    if (code.length < 4) {
      alert('请输入验证码');
      return;
    }
    setLoading(true);

    // ============================================================
    // [对接位置]：验证短信码并获取 Token/登录 接口
    // 例如：const res = await fetch('/api/auth/login', { body: JSON.stringify({ phone, code }) });
    // ============================================================

    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#000000] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[360px] flex flex-col items-center">
        {/* Logo Section */}
        <div className="mb-12 text-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-amber-600 to-yellow-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-amber-900/20 mx-auto">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" fillOpacity="0.3"/>
              <path d="M2 17L12 22L22 17"/>
              <path d="M2 12L12 17L22 12"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">欢迎回来</h1>
          <p className="text-gray-400 mt-2 text-sm px-4">登录传统文化与现代心理，开启启发之旅</p>
        </div>

        {/* Input Form */}
        <div className="w-full space-y-4">
          {step === 'phone' ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="relative group">
                <input
                  type="tel"
                  placeholder="手机号码"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-gray-800 focus:border-amber-600 rounded-xl px-4 py-4 text-white outline-none transition-all placeholder:text-gray-600"
                />
              </div>
              <button
                onClick={handleSendCode}
                disabled={loading || !phone}
                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '正在处理...' : '继续'}
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="text-center text-sm text-gray-400 mb-2">
                验证码已发送至 {phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}
              </div>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="6位验证码"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-gray-800 focus:border-amber-600 rounded-xl px-4 py-4 text-white outline-none transition-all text-center tracking-[1em] font-bold placeholder:text-gray-600 placeholder:tracking-normal"
                />
              </div>
              <button
                onClick={handleVerifyAndLogin}
                disabled={loading || code.length < 4}
                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50"
              >
                {loading ? '验证中...' : '登录'}
              </button>
              <div className="flex justify-between items-center px-1">
                <button 
                  onClick={() => setStep('phone')} 
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  修改手机号
                </button>
                <button 
                  disabled={countdown > 0}
                  onClick={handleSendCode}
                  className={`text-xs ${countdown > 0 ? 'text-gray-700' : 'text-amber-500 hover:text-amber-400'} transition-colors`}
                >
                  {countdown > 0 ? `${countdown}s 后重发` : '重新获取验证码'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-24 text-center">
          <p className="text-xs text-gray-600">
            没有账号？系统将自动为您注册。
          </p>
          <div className="mt-8 flex gap-6 justify-center">
            <span className="text-[10px] text-gray-700 uppercase tracking-tighter">yidaowh.xyz</span>
          </div>
        </div>
      </div>
    </div>
  );
};
