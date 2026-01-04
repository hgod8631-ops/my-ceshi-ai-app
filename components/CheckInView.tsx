
import React, { useMemo } from 'react';

interface CheckInViewProps {
  type: 'weight_loss' | 'vegetarian';
  checkInData: string[];
  onCheckIn: (date: string) => void;
  onToggleSidebar: () => void;
}

export const CheckInView: React.FC<CheckInViewProps> = ({
  type,
  checkInData,
  onCheckIn,
  onToggleSidebar
}) => {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const isCheckedToday = checkInData.includes(todayStr);

  const title = type === 'weight_loss' ? '减肥打卡' : '吃素打卡';
  const themeColor = type === 'weight_loss' ? 'orange' : 'emerald';
  const icon = type === 'weight_loss' ? (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20.42 4.58a5 5 0 0 0-7.07 0l-1.35 1.35-1.35-1.35a5 5 0 0 0-7.07 7.07l1.35 1.35L12 20.42l7.07-7.07 1.35-1.35a5 5 0 0 0 0-7.07z"></path>
    </svg>
  ) : (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a9 9 0 0 1-18 0c0-1.5.26-3 .78-4.43"></path>
    </svg>
  );

  const calendarDays = useMemo(() => {
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    // 填充空白
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    // 填充日期
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  }, [today.getMonth(), today.getFullYear()]);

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
          <div className={`font-semibold text-lg flex items-center gap-2 text-${themeColor}-400`}>
            {icon}
            {title}
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 sm:p-8 custom-scrollbar">
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* 总览卡片 */}
          <div className={`bg-gradient-to-br from-${themeColor}-900/30 to-black/40 border border-${themeColor}-500/20 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl`}>
            <div className="text-center sm:text-left">
              <h2 className="text-gray-400 text-sm mb-1">累计打卡天数</h2>
              <div className="flex items-baseline gap-2">
                <span className={`text-6xl font-bold text-${themeColor}-500 tabular-nums`}>{checkInData.length}</span>
                <span className="text-gray-400">天</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {type === 'weight_loss' ? '每一分努力，都是对更好的自己负责。' : '素心素食，养身养心，回归自然。'}
              </p>
            </div>
            
            <button
              onClick={() => !isCheckedToday && onCheckIn(todayStr)}
              disabled={isCheckedToday}
              className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center transition-all shadow-glow ${
                isCheckedToday 
                ? `bg-${themeColor}-600/20 border-${themeColor}-600/50 text-${themeColor}-400 cursor-default` 
                : `bg-${themeColor}-600 hover:bg-${themeColor}-500 border-white/20 text-white active:scale-95`
              }`}
            >
              {isCheckedToday ? (
                <>
                  <svg className="w-8 h-8 mb-1" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span className="text-xs font-bold">今日已成</span>
                </>
              ) : (
                <span className="text-lg font-bold">立即打卡</span>
              )}
            </button>
          </div>

          {/* 日历部分 */}
          <div className="bg-[#262626] rounded-3xl border border-gray-800 p-6">
            <div className="flex items-center justify-between mb-6 px-2">
              <h3 className="font-bold text-gray-200">
                {today.getFullYear()}年{today.getMonth() + 1}月
              </h3>
              <div className="flex gap-2">
                <span className={`flex items-center gap-1 text-[10px] text-gray-500`}>
                  <div className={`w-2 h-2 rounded-full bg-${themeColor}-500`}></div> 打卡
                </span>
                <span className="flex items-center gap-1 text-[10px] text-gray-500">
                  <div className="w-2 h-2 rounded-full bg-gray-700"></div> 未打卡
                </span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {['日', '一', '二', '三', '四', '五', '六'].map(day => (
                <div key={day} className="text-center text-[10px] text-gray-600 font-bold mb-2">{day}</div>
              ))}
              {calendarDays.map((dateStr, idx) => {
                if (!dateStr) return <div key={`empty-${idx}`} />;
                const isChecked = checkInData.includes(dateStr);
                const isToday = dateStr === todayStr;
                const dayNum = dateStr.split('-')[2];

                return (
                  <div 
                    key={dateStr}
                    className={`aspect-square flex items-center justify-center rounded-xl text-xs font-medium transition-all ${
                      isChecked 
                      ? `bg-${themeColor}-500/20 text-${themeColor}-400 border border-${themeColor}-500/30` 
                      : isToday 
                        ? 'border border-gray-600 text-white bg-gray-800' 
                        : 'text-gray-600'
                    }`}
                  >
                    {dayNum}
                    {isChecked && (
                      <div className={`absolute w-1 h-1 bg-${themeColor}-500 rounded-full mt-5`}></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center text-xs text-gray-600 pb-8">
            <p>“君子慎独，不欺暗室” —— 诚实记录，是对心灵的修行。</p>
          </div>
        </div>
      </div>
    </div>
  );
};
