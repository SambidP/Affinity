import { Component, OnInit } from '@angular/core';
import { trigger, transition, animate, keyframes } from '@angular/animations';
import * as kf from './keyframes';
import { UserService } from '../../../shared/services/user/user.service';
import { LikedService } from '../../../shared/services/user/liked.service';
import { AuthService } from '../../../shared/services/auth/auth.service';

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
  showSettings: boolean = false;

  toggleSettings(): void {
    this.showSettings = !this.showSettings;
  }

  cards: Card[] = [];
  previousCards: Card[] = [];
  animationState = '';
  currentUserId: number | null = null;

  constructor(
    private userService: UserService,
    private likedService: LikedService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.currentUserId = this.authService.getUserId();
    this.userService.getUsers().subscribe((users) => {
      this.cards = users
        .filter((u) => u.id !== this.currentUserId)
        .map((u) => ({
          id: u.id,
          name: u.name,
          location: u.location,
          image: u.photos.length
            ? `http://localhost:3000${u.photos[0]}`
            : 'assets/images/avatar-placeholder.png',
        }));
    });
  }

  startAnimation(state: string, liked: boolean | null = null): void {
    if (!this.animationState && this.cards.length) {
      this.animationState = state;

      if (liked !== null && this.currentUserId !== null) {
        if (liked) {
          this.likedService.addLike(this.cards[0].id).subscribe();
        }
      }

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
}
