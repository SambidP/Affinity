import { Component, OnInit } from '@angular/core';
import { trigger, keyframes, animate, transition } from '@angular/animations';
import * as kf from './keyframes';
import { UserService } from '../../../shared/services/user/user.service';
import { ChatDialogComponent } from '../chat/dialog/chatdialog/chatdialog.component';
import { MatDialog } from '@angular/material/dialog';

interface Card {
  id: number;
  name: string;
  location: string;
  image: string;
}

@Component({
  selector: 'app-suggestions',
  templateUrl: './suggestions.component.html',
  styleUrl: './suggestions.component.scss',
  animations: [
    trigger('cardAnimator', [
      transition('* => slideOutLeft', animate(600, keyframes(kf.slideOutLeft))),
      transition(
        '* => slideOutRight',
        animate(600, keyframes(kf.slideOutRight))
      ),
      transition('* => slideOutUp', animate(600, keyframes(kf.slideOutUp))),
      transition('* => slideInDown', animate(600, keyframes(kf.slideInDown))),
    ]),
  ],
})
export class SuggestionsComponent implements OnInit {
  cards: Card[] = [];
  previousCards: Card[] = [];
  animationState = '';

  constructor(private userService: UserService, private dialog: MatDialog) {}

  ngOnInit() {
    this.userService.getUsers().subscribe((users) => {
      // map each user into a Card
      this.cards = users.map((u) => ({
        id: u.id,
        name: u.name,
        location: u.location,
        image: u.photos.length
          ? `http://localhost:3000${u.photos[0]}`
          : 'assets/images/avatar-placeholder.png',
      }));
    });
  }

  startAnimation(state: string): void {
    if (!this.animationState && this.cards.length) {
      this.animationState = state;
      setTimeout(() => {
        this.previousCards.push(this.cards.shift()!);
        this.animationState = '';
      }, 600);
    }
  }

  goBack(): void {
    if (!this.animationState && this.previousCards.length) {
      const last = this.previousCards.pop()!;
      this.animationState = 'slideInDown';
      this.cards = [last, ...this.cards];
      setTimeout(() => (this.animationState = ''), 600);
    }
  }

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

  openChat(msg: any) {
    this.dialog.open(ChatDialogComponent, {
      data: msg,
      panelClass: 'chat-popup-dialog',
    });
  }
}
