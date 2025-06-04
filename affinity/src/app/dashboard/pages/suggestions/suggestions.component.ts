import { Component } from '@angular/core';

import { trigger, keyframes, animate, transition } from '@angular/animations';
import * as kf from './keyframes';
@Component({
  selector: 'app-suggestions',
  templateUrl: './suggestions.component.html',
  styleUrl: './suggestions.component.scss',
  animations: [
    trigger('cardAnimator', [
      transition(
        '* => slideOutLeft',
        animate(1000, keyframes(kf.slideOutLeft))
      ),
    ]),
  ],
})
export class SuggestionsComponent {
  animationState: string = '';

  startAnimation(state: string): void {
    console.log(state);
    if (!this.animationState) {
      this.animationState = state;
    }
  }

  resetAnimationState() {
    this.animationState = '';
  }
}
