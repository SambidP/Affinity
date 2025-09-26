// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable } from 'rxjs';
import { ChatMessage } from '../../models/chat-message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private afs: AngularFirestore) {}

  private buildChatId(a: string, b: string): string {
    return [a, b].sort().join('_');
  }

  /**
   * Returns a real-time, ascending-ordered stream of ALL messages
   * in the chat between senderId and receiverId.
   */
  getMessages(senderId: string, receiverId: string): Observable<ChatMessage[]> {
    const chatId = this.buildChatId(senderId, receiverId);
    return this.afs
      .collection<ChatMessage>('messages', (ref) =>
        ref.where('chatId', '==', chatId).orderBy('timestamp', 'asc')
      )
      .valueChanges({ idField: 'id' });
  }

  /**
   * Adds a new message; the above listener will pick it up and
   * push it into your component’s stream automatically.
   */
  sendMessage(msg: ChatMessage): Promise<void> {
    const chatId = this.buildChatId(msg.senderId, msg.receiverId);
    return this.afs
      .collection('messages')
      .add({ ...msg, chatId })
      .then(() => {});
  }
}
