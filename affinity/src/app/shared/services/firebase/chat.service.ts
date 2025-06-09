// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import { collection, collectionData, addDoc, query, orderBy } from '@angular/fire/firestore';
import { Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { ChatMessage } from '../../models/chat-message.model';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private firestore: Firestore) {}

  getMessages(senderId: string, receiverId: string): Observable<ChatMessage[]> {
    const chatRef = collection(this.firestore, 'messages');
    const q = query(chatRef, orderBy('timestamp'));
    return collectionData(q, { idField: 'id' }) as Observable<ChatMessage[]>;
  }

  sendMessage(msg: ChatMessage) {
    const chatRef = collection(this.firestore, 'messages');
    return addDoc(chatRef, msg);
  }
}
