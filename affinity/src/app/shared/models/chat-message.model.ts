export interface ChatMessage {
  id?: string;
  senderId: string;
  receiverId: string;
  /**
   * Identifier for a chat between two users. This is a sorted
   * concatenation of the sender and receiver ids so that either
   * participant can query the same conversation.
   */
  chatId: string;
  message: string;
  timestamp: number;
}
