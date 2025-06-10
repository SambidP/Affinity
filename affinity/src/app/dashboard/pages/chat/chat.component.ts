import { Component, OnInit } from '@angular/core';
import { ChatDialogComponent } from './dialog/chatdialog/chatdialog.component';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../../../shared/services/user/user.service';
import { User } from '../../../shared/models/user.model';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { ChatService } from '../../../shared/services/firebase/chat.service';
import { Router } from '@angular/router';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class ChatComponent{
  messages: any[] = [];
  currentUserId: number | null = null;
  private hostUrl = 'http://localhost:3000';

  constructor(
    private dialog: MatDialog,
    private userService: UserService,
    private auth: AuthService,
    private chatService: ChatService,
    private router: Router,
    private breakpoint: BreakpointObserver
  ) {}

  ngAfterViewInit(): void {
    this.breakpoint.observe(['(min-width: 1024px)']).subscribe((result) => {
      if (result.matches) {
        this.router.navigate(['user/dashboard/suggestions']);
      }
    });
  }

  ngOnInit(): void {
    this.currentUserId = this.auth.getUserId();

    this.userService.getUsers().subscribe((users: User[]) => {
      const otherUsers = users.filter((user) => user.id !== this.currentUserId);
      this.messages = otherUsers.map((user) => ({
        name: user.name,
        image:
          user.photos.length > 0
            ? `${this.hostUrl}${user.photos[0]}`
            : 'assets/images/default-profile.png',
        preview: 'No messages yet',
        time: '',
        userData: user,
      }));

      otherUsers.forEach((user, index) => {
        this.chatService
          .getLastMessage(this.currentUserId!.toString(), user.id.toString())
          .subscribe((last) => {
            if (last) {
              this.messages[index].preview = last.message;
              this.messages[index].time = new Date(
                last.timestamp
              ).toLocaleTimeString();
            } else {
              this.messages[index].preview = 'No messages yet';
              this.messages[index].time = '';
            }
          });
      });
    });
  }

  openChat(msg: any) {
    this.dialog.open(ChatDialogComponent, {
      data: msg.userData,
      panelClass: 'chat-popup-dialog',
    });
  }
}
