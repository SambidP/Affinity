import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
  animations: [
    trigger('slideUpDown', [
      state('open', style({ transform: 'translateY(0%)', opacity: 1 })),
      state('closed', style({ transform: 'translateY(100%)', opacity: 0 })),
      transition('closed => open', [animate('300ms ease-out')]),
      transition('open => closed', [animate('300ms ease-in')]),
    ]),
  ],
})
export class SettingsComponent {
  @Input() isOpen = false;

    locations = ['Chicago, USA', 'New York, USA', 'San Francisco, USA'];
  location = 'Chicago, USA';

  interest: 'girls' | 'boys' | 'both' = 'girls';
  matchHobbies: boolean = true;
}
