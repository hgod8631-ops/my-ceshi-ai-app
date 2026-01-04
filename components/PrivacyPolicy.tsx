import React from 'react';

interface PrivacyPolicyProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#262626] border border-amber-500/20 w-full max-w-2xl max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col">
        <div className="p-6 pb-4 flex justify-between items-center border-b border-white/5">
          <h2 className="text-xl font-bold text-white">隐私保护指引</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full text-gray-500 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-gray-300 custom-scrollbar">
          <div className="space-y-4">
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
              <h3 className="font-bold text-amber-400 mb-2">隐私保护承诺</h3>
              <p className="text-xs leading-relaxed">
                易道文化科技有限公司（以下简称"我们"）深知个人信息对您的重要性，我们将按照法律法规要求，采取相应安全保护措施，保护您的个人信息安全可控。
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">1. 信息收集范围</h3>
              <div className="pl-4 space-y-2">
                <div className="text-xs">
                  <strong className="text-amber-400">基本信息：</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• 账号注册信息（用户名、邮箱等）</li>
                    <li>• 设备信息（设备型号、操作系统版本）</li>
                    <li>• 网络信息（IP地址、地理位置）</li>
                  </ul>
                </div>
                <div className="text-xs">
                  <strong className="text-amber-400">使用信息：</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• 对话内容和使用记录</li>
                    <li>• 功能使用频率和偏好</li>
                    <li>• 服务访问日志</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">2. 信息使用目的</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 提供AI咨询服务和个性化体验</p>
                <p>• 改进服务质量和用户体验</p>
                <p>• 保障平台安全和合规运营</p>
                <p>• 发送重要通知和服务更新</p>
                <p>• 法律要求下的信息披露</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">3. 信息存储与保护</h3>
              <div className="pl-4 space-y-2">
                <div className="text-xs">
                  <strong className="text-amber-400">存储方式：</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• 采用加密存储技术保护数据安全</li>
                    <li>• 敏感信息通过多重加密处理</li>
                    <li>• 数据备份采用异地容灾方案</li>
                  </ul>
                </div>
                <div className="text-xs">
                  <strong className="text-amber-400">安全措施：</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• SSL/TLS加密传输保护</li>
                    <li>• 定期安全审计和漏洞扫描</li>
                    <li>• 严格的访问控制和权限管理</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">4. 信息共享原则</h3>
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                <div className="pl-4 space-y-2 text-xs">
                  <p className="text-red-400 font-medium">我们承诺：</p>
                  <p>• 不会向第三方出售、出租或以其他方式披露您的个人信息</p>
                  <p>• 除法律法规要求外，不会与第三方共享个人信息</p>
                  <p>• 仅在获得您明确同意后才会共享必要信息</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">5. Cookie使用</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 用于记住登录状态和个性化设置</p>
                <p>• 分析网站使用情况以改进服务</p>
                <p>• 您可通过浏览器设置禁用Cookie</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">6. 儿童隐私保护</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 本服务主要面向18周岁以上用户</p>
                <p>• 如发现未成年人使用，我们将立即删除相关信息</p>
                <p>• 建议监护人指导未成年人使用网络服务</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">7. 您的权利</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 访问、更正、删除您的个人信息</p>
                <p>• 撤销同意或要求停止处理</p>
                <p>• 获取数据副本</p>
                <p>• 投诉和建议渠道</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">8. 联系我们</h3>
              <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
                <div className="pl-4 space-y-2 text-xs">
                  <p><strong className="text-blue-400">邮箱：</strong>privacy@yidaowh.xyz</p>
                  <p><strong className="text-blue-400">电话：</strong>400-888-8888</p>
                  <p><strong className="text-blue-400">地址：</strong>北京市朝阳区传统文化与现代心理产业园</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">9. 政策更新</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 本政策可能适时更新</p>
                <p>• 重大变更将通过平台公告或邮件通知</p>
                <p>• 继续使用服务即视为接受更新后的政策</p>
              </div>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-white/5">
            <p className="text-xs text-gray-500">
              我们致力于保护您的隐私权，让您安心使用我们的服务
            </p>
            <p className="text-xs text-gray-500 mt-1">
              最后更新时间：2025年1月4日
            </p>
          </div>
        </div>

        <div className="p-6 pt-4 border-t border-white/5">
          <button
            onClick={onClose}
            className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition-all"
          >
            我已了解
          </button>
        </div>
      </div>
    </div>
  );
};
