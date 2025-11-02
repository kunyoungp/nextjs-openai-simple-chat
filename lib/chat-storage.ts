import { UIMessage } from 'ai';

export interface ChatConversation {
  id: string;
  title: string;
  messages: UIMessage[];
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'chat_conversations';

export function getAllConversations(): ChatConversation[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading conversations:', error);
    return [];
  }
}

export function getConversation(id: string): ChatConversation | null {
  const conversations = getAllConversations();
  return conversations.find(conv => conv.id === id) || null;
}

export function saveConversation(conversation: ChatConversation): void {
  if (typeof window === 'undefined') return;
  try {
    const conversations = getAllConversations();
    const existingIndex = conversations.findIndex(conv => conv.id === conversation.id);

    if (existingIndex >= 0) {
      conversations[existingIndex] = conversation;
    } else {
      conversations.push(conversation);
    }

    // Sort by updatedAt (most recent first)
    conversations.sort((a, b) => b.updatedAt - a.updatedAt);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch (error) {
    console.error('Error saving conversation:', error);
  }
}

export function deleteConversation(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const conversations = getAllConversations();
    const filtered = conversations.filter(conv => conv.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting conversation:', error);
  }
}

export function updateConversationTitle(id: string, title: string): void {
  if (typeof window === 'undefined') return;
  try {
    const conversations = getAllConversations();
    const conversation = conversations.find(conv => conv.id === id);
    if (conversation) {
      conversation.title = title;
      conversation.updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  } catch (error) {
    console.error('Error updating conversation title:', error);
  }
}

export function generateConversationId(): string {
  return `chat_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export function generateTitleFromMessage(message: string): string {
  const maxLength = 50;
  const cleaned = message.trim();
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return cleaned.substring(0, maxLength).trim() + '...';
}
