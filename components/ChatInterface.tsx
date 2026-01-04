
import React, { useRef, useEffect } from 'react';
import { Message, Role, ChatViewMode } from '../types';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';

interface ChatInterfaceProps {
  messages: Message[];
  isStreaming: boolean;
  viewMode: ChatViewMode;
  onSendMessage: (content: string) => void;
  onToggleSidebar: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  isStreaming,
  viewMode,
  onSendMessage,
  onToggleSidebar
}) => {
  const [inputValue, setInputValue] = React.useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  const handleSend = () => {
    if (inputValue.trim() && !isStreaming) {
      onSendMessage(inputValue.trim());
      setInputValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  return (
    <div className="flex-1 flex flex-col bg-[#212121] h-screen overflow-hidden relative">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-gray-800/50 flex-shrink-0 z-10 bg-[#212121]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleSidebar}
            className="p-2 hover:bg-[#2f2f2f] rounded-lg lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div className="font-semibold text-base sm:text-lg flex items-center gap-2">
            {viewMode === 'dify' ? (
              <span className="flex items-center gap-2 text-amber-500">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                专家咨询
              </span>
            ) : (
              "传统文化与现代心理"
            )}
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-0">
            {/* Wrapper for responsiveness to prevent scrolling on mobile */}
            <div className="w-full max-w-2xl flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-amber-900/20 border border-amber-700/30 flex items-center justify-center mb-4 sm:mb-6 shadow-2xl flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="1.5" className="sm:w-8 sm:h-8">
                  <path d="M12 3L4 9V21H20V9L12 3Z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 21V12H15V21" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              
              <h1 className="text-xl sm:text-2xl font-bold mb-2 text-center">
                传统文化与现代心理
              </h1>
              
              <p className="text-gray-400 mb-6 sm:mb-8 text-center text-xs sm:text-sm px-4">
                {viewMode === 'dify' 
                  ? "由资深专家知识库驱动，为您提供更有针对性的咨询建议。" 
                  : "结合国学智慧与现代心理学，为您提供深度启发。"}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 w-full px-2">
                {[
                  { label: "文化启迪", desc: "如何用儒家思想缓解职场焦虑？" },
                  { label: "心理疏导", desc: "探讨现代生活中的孤独感" },
                  { label: "周易智慧", desc: "周易中的‘时位’对决策的启示" },
                  { label: "家庭关系", desc: "传统家风如何影响现代子女心理" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSendMessage(item.desc)}
                    className="text-left p-3 sm:p-4 border border-gray-800 bg-[#262626] rounded-xl hover:border-amber-700/50 hover:bg-[#2f2f2f] transition-all group shadow-sm flex flex-col justify-center"
                  >
                    <div className="font-semibold text-[10px] sm:text-xs text-amber-200/80 mb-0.5 sm:mb-1 uppercase tracking-wider">{item.label}</div>
                    <div className="text-[11px] sm:text-xs text-gray-500 group-hover:text-gray-300 truncate">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto w-full py-8 px-4 space-y-8">
            {messages.map((msg) => (
              <div key={msg.id} className="flex gap-4 group">
                <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden shadow-md">
                  {msg.role === Role.USER ? (
                    <div className="w-full h-full bg-gradient-to-tr from-amber-600 to-yellow-600 flex items-center justify-center text-[10px] font-bold">访客</div>
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${viewMode === 'dify' ? 'bg-amber-700' : 'bg-emerald-800'}`}>
                      {viewMode === 'dify' ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                           <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" fillOpacity="0.4"/>
                          <path d="M2 17L12 22L22 17"/>
                        </svg>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0 prose prose-invert max-w-none prose-p:leading-relaxed text-sm sm:text-base">
                  {msg.role === Role.USER ? (
                    <div className="text-gray-100 font-medium whitespace-pre-wrap">{msg.content}</div>
                  ) : (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({ node, inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || '');
                          return !inline && match ? (
                            <SyntaxHighlighter
                              style={vscDarkPlus}
                              language={match[1]}
                              PreTag="div"
                              className="rounded-lg my-4"
                              {...props}
                            >
                              {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                          ) : (
                            <code className="bg-[#2f2f2f] px-1 rounded text-amber-400" {...props}>
                              {children}
                            </code>
                          );
                        }
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  )}
                </div>
              </div>
            ))}
            {isStreaming && (
              <div className="flex gap-4">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 animate-pulse ${viewMode === 'dify' ? 'bg-amber-700' : 'bg-emerald-800'}`}>
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" fillOpacity="0.4"/>
                  </svg>
                </div>
                <div className="flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="w-full max-w-3xl mx-auto px-4 pb-4 sm:pb-8 flex-shrink-0">
        <div className="relative border border-gray-700 bg-[#2f2f2f] rounded-2xl p-1 focus-within:border-gray-500 transition-colors shadow-xl">
          <textarea
            ref={textareaRef}
            rows={1}
            value={inputValue}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder={viewMode === 'dify' ? "请描述您的咨询需求..." : "向 AI 助手提问..."}
            className="w-full bg-transparent border-none focus:ring-0 text-white p-3 pr-12 resize-none max-h-48 custom-scrollbar placeholder-gray-500 outline-none text-sm sm:text-base"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isStreaming}
            className={`absolute right-3 bottom-3 p-1.5 rounded-lg transition-all ${
              inputValue.trim() && !isStreaming 
                ? (viewMode === 'dify' ? 'bg-amber-600' : 'bg-emerald-700') + ' text-white hover:scale-105 shadow-lg' 
                : 'bg-gray-700 text-gray-500 cursor-not-allowed opacity-50'
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </button>
        </div>
        <div className="text-[10px] text-gray-500 text-center mt-3 hidden sm:block">
          AI 可能会产生误差。建议结合专业心理咨询进行参考。
        </div>
      </div>
    </div>
  );
};
