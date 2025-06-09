import { Component } from '@angular/core';
import { ChatDialogComponent } from './dialog/chatdialog/chatdialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent {
  activities = [
    { name: 'You', image: 'assets/images/giselle.png' },
    { name: 'Emma', image: 'assets/images/giselle.png' },
    { name: 'Ava', image: 'assets/images/giselle.png' },
    { name: 'Sophia', image: 'assets/images/giselle.png' },
  ];

  messages = [
    {
      name: 'Emelie',
      image: 'assets/images/giselle.png',
      preview: 'Sticker 😍',
      time: '23 min',
      unread: 1,
    },
    {
      name: 'Abigail',
      image: 'assets/images/giselle.png',
      preview: 'Typing..',
      time: '27 min',
      unread: 2,
    },
    {
      name: 'Elizabeth',
      image: 'assets/images/giselle.png',
      preview: 'Ok, see you then.',
      time: '33 min',
      unread: null,
    },
    {
      name: 'Penelope',
      image: 'assets/images/giselle.png',
      preview: 'You: Hey! What’s up, long time..',
      time: '50 min',
      unread: null,
    },
    {
      name: 'Chloe',
      image: 'assets/images/giselle.png',
      preview: 'You: Hello how are you?',
      time: '55 min',
      unread: null,
    },
    {
      name: 'Grace',
      image: 'assets/images/giselle.png',
      preview: 'You: Great! I will write later..',
      time: '1 hour',
      unread: null,
    },
  ];

  constructor(private dialog: MatDialog) {}

  openChat(msg: any) {
    this.dialog.open(ChatDialogComponent, {
      data: msg,
      panelClass: 'chat-popup-dialog',
    });
  }
}
