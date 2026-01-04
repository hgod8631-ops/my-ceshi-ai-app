
import React, { useState, useEffect, useMemo } from 'react';

interface WelcomeSplashProps {
  onStart: () => void;
}

const HEART_SUTRA = "观自在菩萨行深般若波罗蜜多时照见五蕴皆空度一切苦厄舍利子色不异空空不异色色即是空空即是色受想行识亦复如是舍利子是诸法空相不生不灭不垢不净不增不减".split("");

const TypewriterEffect: React.FC = () => {
  const groups = [["天", "地", "人"], ["身", "心", "意"]];
  const [groupIndex, setGroupIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const currentGroup = groups[groupIndex].join(" · ");
    const typingSpeed = 80; // 加快打字速度
    const deletingSpeed = 40; // 加快删除速度
    const pauseDuration = 1200; // 缩短停留时间

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentGroup.length) {
        setDisplayText(currentGroup.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setDisplayText(currentGroup.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else if (!isDeleting && charIndex === currentGroup.length) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setGroupIndex(prev => (prev + 1) % groups.length);
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, groupIndex]);

  return (
    <div className="h-8 text-amber-400 font-mono text-xl tracking-[0.5em] flex justify-center items-center drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]">
      {displayText}
      <span className="w-0.5 h-6 bg-amber-500 animate-pulse ml-1"></span>
    </div>
  );
};

export const WelcomeSplash: React.FC<WelcomeSplashProps> = ({ onStart }) => {
  const [opacity, setOpacity] = useState(1);

  const handleClick = () => {
    setOpacity(0);
    setTimeout(onStart, 800);
  };

  // 生成 DNA 文字粒子，支持多组排列
  const dnaColumns = useMemo(() => {
    const columnCount = 5;
    const particlesPerColumn = 35;
    return Array.from({ length: columnCount }).map((_, colIdx) => {
      return Array.from({ length: particlesPerColumn }).map((__, i) => ({
        char: HEART_SUTRA[(colIdx * particlesPerColumn + i) % HEART_SUTRA.length],
        delay: i * 0.15 + (colIdx * 0.5),
        yPos: (i / particlesPerColumn) * 100,
        id: `dna-${colIdx}-${i}`
      }));
    });
  }, []);

  return (
    <div 
      onClick={handleClick}
      className="fixed inset-0 z-[300] bg-[#050505] flex flex-col items-center justify-center overflow-hidden cursor-pointer transition-opacity duration-1000"
      style={{ opacity }}
    >
      {/* 赛博扫描线与网格背景 */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_3px,40px_40px,40px_40px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
      </div>
      
      {/* 5 组 DNA 纽带动画 - 分散排列 */}
      <div className="absolute inset-0 flex justify-around pointer-events-none">
        {dnaColumns.map((particles, colIdx) => (
          <div key={`col-${colIdx}`} className="relative h-full w-4 flex items-center justify-center">
            {particles.map((p) => (
              <React.Fragment key={p.id}>
                {/* 左螺旋支点 */}
                <div 
                  className="text-[9px] text-amber-500/30 blur-[0.3px] animate-dna-left whitespace-nowrap"
                  style={{ 
                    animationDelay: `-${p.delay}s`,
                    position: 'absolute',
                    top: `${p.yPos}%`,
                    textShadow: '0 0 5px rgba(245, 158, 11, 0.5)'
                  }}
                >
                  {p.char}
                </div>
                {/* 右螺旋支点 */}
                <div 
                  className="text-[9px] text-amber-200/20 blur-[0.3px] animate-dna-right whitespace-nowrap"
                  style={{ 
                    animationDelay: `-${p.delay}s`,
                    position: 'absolute',
                    top: `${p.yPos}%`,
                    textShadow: '0 0 5px rgba(254, 243, 199, 0.3)'
                  }}
                >
                  {p.char}
                </div>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>

      {/* 科技感装饰元素：随机二进制流或装饰框 */}
      <div className="absolute top-10 left-10 text-[8px] font-mono text-cyan-500/20 space-y-1 hidden sm:block">
        <div>SYS_INIT: 0x7E001FC</div>
        <div>DATA_LINK: ACTIVE</div>
        <div>TRAD_CORE: SYNC_88%</div>
      </div>
      <div className="absolute bottom-10 right-10 text-[8px] font-mono text-amber-500/20 space-y-1 text-right hidden sm:block">
        <div>ZEN_STATE: QUANTUM</div>
        <div>MIND_MATRIX: V1.2.0</div>
        <div>COORD: 31.2304°N, 121.4737°E</div>
      </div>

      {/* 主体文字 */}
      <div className="relative z-10 text-center space-y-10 select-none">
        <div className="space-y-4">
          <h2 className="text-cyan-500/40 text-[10px] tracking-[1.2em] uppercase ml-[1.2em] font-light">Traditional Culture & Modern Psychology</h2>
          <h1 className="text-4xl sm:text-7xl font-black tracking-[0.25em] relative group">
            {/* 使用青蓝到亮白的渐变增强科技感 */}
            <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-b from-white via-cyan-100 to-cyan-300 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              传统文化与现代心理
            </span>
            {/* 赛博故障层 - 强化色彩对比 */}
            <span className="absolute inset-0 text-amber-500 opacity-0 group-hover:opacity-60 group-hover:animate-glitch-1 -z-10 translate-x-1.5">传统文化与现代心理</span>
            <span className="absolute inset-0 text-cyan-400 opacity-0 group-hover:opacity-40 group-hover:animate-glitch-2 -z-20 -translate-x-1.5">传统文化与现代心理</span>
          </h1>
        </div>

        <TypewriterEffect />

        <div className="pt-16">
          <div className="relative inline-block px-8 py-3 group">
            <div className="absolute inset-0 border border-white/10 group-hover:border-cyan-500/50 transition-colors rounded-full"></div>
            <div className="absolute inset-0 border border-white/5 scale-110 rounded-full animate-pulse"></div>
            <p className="text-gray-500 text-[10px] tracking-[0.5em] uppercase animate-pulse group-hover:text-cyan-200 transition-colors">点击进入 · 点击进入</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes dna-left {
          0%, 100% { transform: translateX(-35px) scale(0.8); opacity: 0.1; }
          50% { transform: translateX(35px) scale(1.2); opacity: 0.9; color: #fbbf24; }
        }
        @keyframes dna-right {
          0%, 100% { transform: translateX(35px) scale(0.8); opacity: 0.1; }
          50% { transform: translateX(-35px) scale(1.2); opacity: 0.9; color: #fcd34d; }
        }
        .animate-dna-left { animation: dna-left 3.5s ease-in-out infinite; }
        .animate-dna-right { animation: dna-right 3.5s ease-in-out infinite; }
        
        @keyframes glitch-1 {
          0% { transform: translate(3px, 3px); filter: hue-rotate(90deg); }
          25% { transform: translate(-3px, -3px); filter: hue-rotate(0deg); }
          50% { transform: translate(3px, -3px); filter: hue-rotate(180deg); }
          75% { transform: translate(-3px, 3px); filter: hue-rotate(270deg); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-2 {
          0% { transform: translate(-3px, -3px); }
          25% { transform: translate(3px, 3px); }
          50% { transform: translate(-3px, 3px); }
          75% { transform: translate(3px, -3px); }
          100% { transform: translate(0); }
        }
        .animate-glitch-1 { animation: glitch-1 0.25s infinite; }
        .animate-glitch-2 { animation: glitch-2 0.2s infinite linear; }
      `}</style>
    </div>
  );
};
