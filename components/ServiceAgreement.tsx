import React from 'react';

interface ServiceAgreementProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceAgreement: React.FC<ServiceAgreementProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#262626] border border-amber-500/20 w-full max-w-2xl max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col">
        <div className="p-6 pb-4 flex justify-between items-center border-b border-white/5">
          <h2 className="text-xl font-bold text-white">用户服务协议</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full text-gray-500 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-gray-300 custom-scrollbar">
          <div className="space-y-4">
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
              <h3 className="font-bold text-amber-400 mb-2">1. 服务概述</h3>
              <p className="text-xs leading-relaxed">
                传统文化与现代心理AI助手（以下简称"本服务"）是由易道文化科技有限公司提供的AI驱动的传统文化与现代心理学咨询服务平台。本协议约定您与易道文化之间的权利义务关系。
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">2. 服务内容</h3>
              <div className="pl-4 space-y-2">
                <p className="text-xs">• 基于人工智能的传统文化智慧咨询服务</p>
                <p className="text-xs">• 现代心理学知识的AI辅助分析</p>
                <p className="text-xs">• 个性化情感疏导与心理建议</p>
                <p className="text-xs">• 文化启迪与生活智慧指导</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">3. 用户权利与义务</h3>
              <div className="pl-4 space-y-2">
                <div className="text-xs">
                  <strong className="text-amber-400">用户权利：</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• 获得高质量的AI咨询服务</li>
                    <li>• 享受会员专属功能和服务</li>
                    <li>• 要求技术支持和问题解决</li>
                  </ul>
                </div>
                <div className="text-xs">
                  <strong className="text-amber-400">用户义务：</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• 遵守法律法规和平台规则</li>
                    <li>• 提供真实准确的信息</li>
                    <li>• 妥善保管账户安全</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">4. 收费标准与支付</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 基础服务：每日限额算力免费使用</p>
                <p>• 专家模式：￥19.9/月，提供增强算力</p>
                <p>• 私人顾问：￥99.0/月，提供无限算力</p>
                <p>• 所有费用一次性支付，不支持退款</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">5. 知识产权</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 本服务及其相关技术的知识产权归易道文化所有</p>
                <p>• 用户在本服务中产生的原创内容，其知识产权归用户所有</p>
                <p>• 严禁未经授权复制、传播本服务内容</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">6. 免责声明</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 本服务仅提供信息参考，不构成专业医疗或心理治疗建议</p>
                <p>• 重大心理问题请及时寻求专业医疗机构帮助</p>
                <p>• 对使用本服务产生的任何后果，本公司不承担法律责任</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">7. 服务终止</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 用户可随时终止使用本服务</p>
                <p>• 违反协议约定，本公司有权终止服务</p>
                <p>• 服务终止后，已支付费用不予退还</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white">8. 协议修改</h3>
              <div className="pl-4 space-y-2 text-xs">
                <p>• 本公司保留修改本协议的权利</p>
                <p>• 重大变更将通过平台公告通知用户</p>
                <p>• 继续使用服务即视为接受新协议</p>
              </div>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-white/5">
            <p className="text-xs text-gray-500">
              本协议自您注册账号或使用服务之日起生效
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
            我已阅读并同意
          </button>
        </div>
      </div>
    </div>
  );
};
