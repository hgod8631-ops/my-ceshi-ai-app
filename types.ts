
/**
 * Core type definitions for the YiDaoWenHua AI Consulting application
 */

export enum Role {
  USER = 'user',
  ASSISTANT = 'assistant'
}

/**
 * Represents a single chat message
 */
export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
}

/**
 * Represents a conversation thread
 */
export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
  difyConversationId?: string; // Only used for Dify conversations
}

/**
 * Member subscription information
 */
export interface MemberInfo {
  level: 'standard' | 'expert' | 'consultant';
  expiryDate: string; // Format: YYYY-MM-DD, empty string for permanent
  remainingTokens: number; // Available compute tokens
  totalTokens: number; // Total allocated tokens
}

/**
 * Referral program data for commission tracking
 */
export interface ReferralData {
  myCode: string; // User's unique referral code
  totalEarnings: number; // Total commission earned (in CNY)
  invitedCount: number; // Number of direct referrals
  secondLevelCount: number; // Number of second-level referrals
}

/**
 * Application view modes
 */
export type ViewMode = 'gemini' | 'dify' | 'weight_loss' | 'vegetarian' | 'referral' | 'member_center' | 'consultant_service' | 'my_account';

/**
 * Chat interface view modes (subset of ViewMode)
 */
export type ChatViewMode = 'gemini' | 'dify' | 'consultant_service';

/**
 * Main application state interface
 */
export interface ChatState {
  conversations: Conversation[];
  currentId: string | null; // Currently active conversation
  isSidebarOpen: boolean;
  isStreaming: boolean; // Whether AI is generating response
  viewMode: ViewMode;
  isSubscribed: boolean; // Legacy field, prefer memberInfo.level
  isAuthenticated: boolean;
  checkInData: {
    weightLoss: string[]; // Dates of weight loss check-ins (YYYY-MM-DD)
    vegetarian: string[]; // Dates of vegetarian check-ins (YYYY-MM-DD)
  };
  referralData: ReferralData;
  memberInfo: MemberInfo;
}
