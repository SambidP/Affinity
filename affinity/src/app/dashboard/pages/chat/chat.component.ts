// src/app/dashboard/chat/chat.component.ts
import { Component } from '@angular/core';
import { Subscription, forkJoin } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

import { UserService } from '../../../shared/services/user/user.service';
import { LikedService } from '../../../shared/services/user/liked.service';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { ChatService } from '../../../shared/services/firebase/chat.service';
import { ChatDialogComponent } from './dialog/chatdialog/chatdialog.component';
import { User } from '../../../shared/models/user.model';
import { ChatMessage } from '../../../shared/models/chat-message.model';

//to route to suggestions
import { Router } from '@angular/router';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';

interface ConversationView {
  userData: User;
  name: string;
  image: string;
  preview: string;
  time: string;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class ChatComponent {
  conversations: ConversationView[] = [];

  filteredConversations: ConversationView[] = [];

  searchTerm = '';

  currentUserId: string | null = null;

  private hostUrl = 'http://localhost:3000';

  private subs: Subscription[] = [];

  constructor(
    private dialog: MatDialog,
    private userService: UserService,
    private likedService: LikedService,
    private auth: AuthService,
    private chatService: ChatService,
    private router: Router,
    private breakpoint: BreakpointObserver
  ) {}

  ngOnInit(): void {
    this.currentUserId = this.auth.getUserId()?.toString() ?? null;
    if (!this.currentUserId) {
      return;
    }

    const uidNum = parseInt(this.currentUserId, 10);

    // Load matched users only
    const initSub = forkJoin({
      matches: this.likedService.getMatches(uidNum),
      users: this.userService.getUsers(),
    }).subscribe(({ matches, users }) => {
      const others = users.filter(
        (u) => u.id !== uidNum && matches.includes(u.id)
      );

      // Initialize conversation views
      this.conversations = others.map((u) => ({
        userData: u,
        name: u.name,
        image: `${this.hostUrl}${u.photos[0]}`,
        preview: 'No messages yet',
        time: '',
      }));

      this.filterConversations();

      // For each conversation, subscribe to the full message stream
      this.conversations.forEach((conv) => {
        const msgsSub = this.chatService
          .getMessages(this.currentUserId!, conv.userData.id.toString())
          .subscribe((msgs: ChatMessage[]) => {
            if (msgs.length) {
              const last = msgs[msgs.length - 1];
              conv.preview = last.message;
              conv.time = new Date(last.timestamp).toLocaleTimeString();
            } else {
              conv.preview = 'No messages yet';
              conv.time = '';
            }
          });
        this.subs.push(msgsSub);
      });
    });

    this.subs.push(initSub);

    //route to suggestions on breakpoint
    this.breakpoint
      .observe([`(min-width: 1024px)`])
      .subscribe((state: BreakpointState) => {
        if (state.matches) {
          this.router.navigate(['/user/dashboard/suggestions']);
        }
      });
  }

  openChat(conv: ConversationView) {
    this.dialog.open(ChatDialogComponent, {
      data: conv.userData,
      panelClass: 'chat-popup-dialog',
    });
  }

  filterConversations(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredConversations = this.conversations.filter((c) =>
      c.name.toLowerCase().includes(term)
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach((s) => s.unsubscribe());
  }
}
