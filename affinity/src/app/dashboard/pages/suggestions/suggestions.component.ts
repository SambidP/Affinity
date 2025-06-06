import { Component } from '@angular/core';

import { trigger, keyframes, animate, transition } from '@angular/animations';
import * as kf from './keyframes';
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
  //stack implementation for now
  previousCards: any[] = [];

  cards = [
    {
      id: 1,
      name: 'Alice',
      location: 'NYC',
      image: 'assets/images/card-img1.png',
    },
    {
      id: 2,
      name: 'Lia',
      location: 'LA',
      image: 'assets/images/leilani.png',
    },
    {
      id: 3,
      name: 'Cara',
      location: 'Chicago',
      image: 'assets/images/hadley.png',
    },
    {
      id: 4,
      name: 'Sara',
      location: 'Chicago',
      image: 'assets/images/card-img1.png',
    },
  ];
  animationState: string = '';

  //mocking filters

  showFilter = false;

  filters = {
    location: '',
    minAge: null,
    maxAge: null,
    interests: '',
  };

  toggleFilter() {
    this.showFilter = !this.showFilter;
  }

  applyFilters() {
    this.showFilter = false;
  }

  clearFilters() {
    this.filters = {
      location: '',
      minAge: null,
      maxAge: null,
      interests: '',
    };
  }

  startAnimation(state: string): void {
    if (!this.animationState && this.cards.length > 0) {
      this.animationState = state;
      setTimeout(() => {
        this.previousCards.push(this.cards[0]);
        this.cards.shift();
        this.animationState = '';
      }, 600);
    }
  }

  goBack(): void {
    if (!this.animationState && this.previousCards.length > 0) {
      const lastCard = this.previousCards.pop();
      this.animationState = 'slideInDown';
      this.cards = [lastCard, ...this.cards];
      setTimeout(() => {
        this.animationState = '';
      }, 600);
    }
  }
}
