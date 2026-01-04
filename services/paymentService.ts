
/**
 * 支付服务：对接微信/支付宝
 * 注意：真实的支付流程必须经过后端服务器以保证密钥安全
 */

export type PaymentMethod = 'wechat' | 'alipay';

export interface OrderInfo {
  orderId: string;
  payUrl: string; // 支付链接，用于生成二维码
  expireAt: number;
}

const API_BASE = '/api/payment'; // 建议后端接口基础路径

export const paymentService = {
  /**
   * 1. 创建支付订单
   * @param planId 订阅计划ID (如: monthly, yearly)
   * @param method 支付方式
   */
  async createOrder(planId: string, method: PaymentMethod): Promise<OrderInfo> {
    
    // =========================================================================
    // [真实对接位置]：在此处调用您的后端接口
    // =========================================================================
    /*
    const res = await fetch(`${API_BASE}/create`, { 
       method: 'POST', 
       headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
       body: JSON.stringify({ plan_id: planId, pay_type: method }) 
    });
    if (!res.ok) throw new Error('下单失败');
    return await res.json();
    */
    // =========================================================================

    // 模拟返回
    console.log(`正在创建 ${method} 订单，计划: ${planId}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          orderId: `ORDER_${Date.now()}`,
          payUrl: 'https://qr.alipay.com/mock_pay_link',
          expireAt: Date.now() + 300000
        });
      }, 800);
    });
  },

  /**
   * 2. 查询支付状态 (轮询)
   * @param orderId 订单ID
   */
  async checkStatus(orderId: string): Promise<'pending' | 'success' | 'expired'> {
    
    // =========================================================================
    // [真实对接位置]：在此处调用您的后端查询接口
    // =========================================================================
    /*
    const res = await fetch(`${API_BASE}/status?orderId=${orderId}`);
    const data = await res.json();
    return data.status; // 返回 'success' 触发前端成功逻辑
    */
    // =========================================================================

    return new Promise((resolve) => {
      setTimeout(() => resolve('pending'), 500);
    });
  }
};
