import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { Component, Input, HostBinding } from '@angular/core';
import { LOCATIONS } from '../../../shared/constants/locations.constants';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
  animations: [
    trigger('slideInOut', [
      state(
        'open',
        style({
          transform: '{{openTransform}}',
          opacity: 1,
        }),
        { params: { openTransform: 'translateY(0%)' } }
      ),
      state(
        'closed',
        style({
          transform: '{{closedTransform}}',
          opacity: 0,
        }),
        { params: { closedTransform: 'translateY(100%)' } }
      ),
      transition('closed => open', [animate('300ms ease-out')]),
      transition('open => closed', [animate('300ms ease-in')]),
    ]),
  ],
})
export class SettingsComponent {
  @Input() isOpen = false;

  @HostBinding('style.pointer-events')
  get pointerEvents() {
    return this.isOpen ? 'auto' : 'none';
  }
  age = 18;
  isMobile = false;
  openTransform = 'translateY(0%)';
  closedTransform = 'translateY(100%)';

  locations = LOCATIONS;
  location = LOCATIONS[0];

  preference: 'women' | 'men' | 'both' = 'women';
  matchHobbies: boolean = true;

  constructor(private breakpoint: BreakpointObserver) {
    this.breakpoint.observe(['(max-width: 1000px)']).subscribe((res) => {
      this.isMobile = res.matches;
      this.updateTransforms();
    });
  }

  private updateTransforms() {
    if (this.isMobile) {
      this.openTransform = 'translateY(0%)';
      this.closedTransform = 'translateY(100%)';
    } else {
      this.openTransform = 'translateX(0%)';
      this.closedTransform = 'translateX(-100%)';
    }
  }

  // double‐slider bounds:
  minLimit = 18;
  maxLimit = 60;

  // current values:
  minAge = this.minLimit;
  maxAge = this.maxLimit;
}
