import { Component, OnInit } from '@angular/core';
import { ChatDialogComponent } from './dialog/chatdialog/chatdialog.component';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../../../shared/services/user/user.service';
import { User } from '../../../shared/models/user.model';
import { AuthService } from '../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class ChatComponent {
  messages: any[] = [];
  currentUserId: number | null = null;
  private hostUrl = 'http://localhost:3000';

  constructor(private dialog: MatDialog, private userService: UserService, private auth: AuthService) {}

  ngOnInit(): void {
this.currentUserId = this.auth.getUserId();

    this.userService.getUsers().subscribe((users: User[]) => {
      this.messages = users
      .filter((user) => user.id !== this.currentUserId)
      .map((user) => ({
        name: user.name,
        image: user.photos.length > 0 ? `${this.hostUrl}${user.photos[0]}` : 'assets/images/default-profile.png',
        preview: 'Hello! 👋',
        time: 'Just now',
        userData: user,
      }));
    });
  }

  openChat(msg: any) {
    this.dialog.open(ChatDialogComponent, {
      data: msg.userData,
      panelClass: 'chat-popup-dialog',
    });
  }
}
