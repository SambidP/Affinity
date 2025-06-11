import { Component, OnInit } from '@angular/core';
import { trigger, transition, animate, keyframes } from '@angular/animations';
import * as kf from './keyframes';
import { UserService } from '../../../shared/services/user/user.service';
import { LikedService } from '../../../shared/services/user/liked.service';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { User } from '../../../shared/models/user.model';
import { FilterSettings } from '../../../shared/models/filter-settings.model';
import { forkJoin } from 'rxjs';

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
export class SuggestionsComponent {
  showSettings: boolean = true;

  allUsers: User[] = [];
  currentUser: User | null = null;
  filters: FilterSettings = {
    preference: 'women',
    matchHobbies: false,
    location: '',
  };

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
    if (this.currentUserId === null) {
      return;
    }

    forkJoin({
      users: this.userService.getUsers(),
      current: this.userService.getUserById(this.currentUserId),
    }).subscribe(({ users, current }) => {
      this.allUsers = users.filter((u) => u.id !== this.currentUserId);
      this.currentUser = current;

      this.filters.preference = current.preference as 'women' | 'men' | 'both';
      this.filters.location = current.location;

      this.applyFilters();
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

  onFiltersChange(filters: FilterSettings): void {
    this.filters = filters;
    this.showSettings = false;
    this.applyFilters();
  }

  applyFilters(): void {
    if (!this.currentUser) {
      return;
    }

    let filtered = [...this.allUsers];

    if (this.filters.preference !== 'both') {
      const gender = this.filters.preference === 'women' ? 'woman' : 'man';
      filtered = filtered.filter((u) => u.gender === gender);
    }

    if (this.filters.location) {
      filtered = filtered.filter((u) => u.location === this.filters.location);
    }

    if (this.filters.matchHobbies) {
      filtered = filtered.filter((u) =>
        u.hobbies.some((h) => this.currentUser!.hobbies.includes(h))
      );
    }

    this.cards = filtered.map((u) => ({
      id: u.id,
      name: u.name,
      location: u.location,
      image: `http://localhost:3000${u.photos[0]}`,
    }));
  }
}
