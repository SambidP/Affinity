// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import {
  collection,
  collectionData,
  addDoc,
  query,
  orderBy,
  where,
  limit,
} from '@angular/fire/firestore';
import { Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ChatMessage } from '../../models/chat-message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private firestore: Firestore) {}

  private buildChatId(a: string, b: string): string {
    return [a, b].sort().join('_');
  }

  getMessages(senderId: string, receiverId: string): Observable<ChatMessage[]> {
    const chatRef = collection(this.firestore, 'messages');
    const q = query(
      chatRef,
      where('chatId', '==', this.buildChatId(senderId, receiverId)),
      orderBy('timestamp')
    );

    return collectionData(q, { idField: 'id' }) as Observable<ChatMessage[]>;
  }

  sendMessage(msg: ChatMessage) {
    const chatRef = collection(this.firestore, 'messages');
    const chatId = this.buildChatId(msg.senderId, msg.receiverId);
    return addDoc(chatRef, { ...msg, chatId });
  }

  getLastMessage(
    senderId: string,
    receiverId: string
  ): Observable<ChatMessage | undefined> {
    const chatRef = collection(this.firestore, 'messages');
    const q = query(
      chatRef,
      where('chatId', '==', this.buildChatId(senderId, receiverId)),
      orderBy('timestamp', 'desc'),
      limit(1)
    );

    return collectionData(q).pipe(
      map((msgs) => msgs[0] as ChatMessage | undefined)
    );
  }
}
