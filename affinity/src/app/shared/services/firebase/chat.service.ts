// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import {
  collection,
  collectionData,
  addDoc,
  query,
  orderBy,
  where,
} from '@angular/fire/firestore';
import { Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { ChatMessage } from '../../models/chat-message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private firestore: Firestore) {}

  private buildChatId(a: string, b: string): string {
    return [a, b].sort().join('_');
  }

  /**
   * Returns a live, ordered stream of *all* messages
   * in the chat between senderId and receiverId.
   */
  getMessages(senderId: string, receiverId: string): Observable<ChatMessage[]> {
    const chatId = this.buildChatId(senderId, receiverId);
    const messagesRef = collection(this.firestore, 'messages');
    const messagesQuery = query(
      messagesRef,
      where('chatId', '==', chatId),
      orderBy('timestamp', 'asc')
    );

    // valueChanges() will immediately emit the full history,
    // and then emit again whenever you add a new message.
    return collectionData(messagesQuery, { idField: 'id' }) as Observable<
      ChatMessage[]
    >;
  }

  /**
   * Adds a new message to Firestore.
   * The real-time listener above will pick it up
   * and push it back into your component’s `getMessages` stream.
   */
  sendMessage(msg: ChatMessage): Promise<void> {
    const chatRef = collection(this.firestore, 'messages');
    // re-compute chatId server-side in case you forgot it on the client
    const chatId = this.buildChatId(msg.senderId, msg.receiverId);
    return addDoc(chatRef, { ...msg, chatId }).then(() => {});
  }
}
