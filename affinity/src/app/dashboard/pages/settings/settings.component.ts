import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import {
  Component,
  Input,
  HostBinding,
  EventEmitter,
  Output,
} from '@angular/core';
import { LOCATIONS } from '../../../shared/constants/locations.constants';
import { BreakpointObserver } from '@angular/cdk/layout';
import { FilterSettings } from '../../../shared/models/filter-settings.model';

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
  @Output() filtersChange = new EventEmitter<FilterSettings>();

  @HostBinding('style.pointer-events')
  get pointerEvents() {
    return this.isOpen ? 'auto' : 'none';
  }
  age = 18;
  isMobile = false;
  openTransform = 'translateY(0%)';
  closedTransform = 'translateY(100%)';

  locations = LOCATIONS;
  location = '';

  preference: 'women' | 'men' | 'both' = 'both';
  preferenceSelected = false;
  matchHobbies: boolean = false;
  matchHobbiesSelected = false;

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

  applyFilters() {
    const filters: FilterSettings = {
      preference: this.preference,
      matchHobbies: this.matchHobbies,
      location: this.location,
    };
    this.filtersChange.emit(filters);
  }

  setPreference(pref: 'women' | 'men' | 'both'): void {
    this.preference = pref;
    this.preferenceSelected = true;
  }

  setMatchHobbies(value: boolean): void {
    this.matchHobbies = value;
    this.matchHobbiesSelected = true;
  }

  clearFilters() {
    this.preference = 'both';
    this.preferenceSelected = false;
    this.location = '';
    this.matchHobbies = false;
    this.matchHobbiesSelected = false;
    const filters: FilterSettings = {
      preference: this.preference,
      matchHobbies: this.matchHobbies,
      location: this.location,
    };
    this.filtersChange.emit(filters);
  }
}
