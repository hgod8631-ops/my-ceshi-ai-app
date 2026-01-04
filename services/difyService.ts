
const DIFY_API_KEY = 'app-9QrBe9Gdw1pwgDVwALiA14yr';
const DIFY_API_URL = 'https://api.dify.ai/v1/chat-messages';

/**
 * @param query 用户提问
 * @param difyConversationId Dify 会话 ID
 * @param mode 模式：'free' (通用大模型) 或 'paid' (专家咨询)
 * @param onChunk 收到消息片段的回调
 * @param onFinish 对话结束的回调
 */
export const chatWithDifyStream = async (
  query: string,
  difyConversationId: string | undefined,
  mode: 'free' | 'paid',
  onChunk: (text: string, conversationId: string) => void,
  onFinish: () => void
) => {
  try {
    const response = await fetch(DIFY_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${DIFY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: {
          consultation_mode: mode 
        },
        query: query,
        user: "guest_user_123",
        response_mode: "streaming",
        conversation_id: difyConversationId || ""
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `状态码: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) throw new Error("无法读取响应流");

    const decoder = new TextDecoder();
    let buffer = ""; // 用于存储不完整的行

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      
      // 最后一行可能不完整，保留到下一次循环处理
      buffer = lines.pop() || "";

      for (const line of lines) {
        const trimmedLine = line.trim();
        if (!trimmedLine || !trimmedLine.startsWith('data:')) continue;
        
        try {
          const jsonStr = trimmedLine.slice(5).trim();
          if (!jsonStr) continue;
          
          const data = JSON.parse(jsonStr);
          
          if (data.event === 'message' || data.event === 'agent_message') {
            if (data.answer) {
              onChunk(data.answer, data.conversation_id);
            }
          } else if (data.event === 'message_end') {
            onFinish();
            return;
          } else if (data.event === 'error') {
            throw new Error(data.message || "Dify 业务逻辑错误");
          }
        } catch (e) {
          console.warn("解析数据行失败:", e, trimmedLine);
        }
      }
    }
  } catch (error: any) {
    console.error("Dify API Error:", error);
    const errorMsg = error.message || "未知错误";
    onChunk(`\n\n**系统提示：连接失败**\n原因：${errorMsg}\n请检查 Dify 工作流配置或网络连接。`, "");
    onFinish();
  }
};
