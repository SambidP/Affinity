// src/app/suggestions/keyframes.ts
import { style } from '@angular/animations';

export const slideOutLeft = [
  style({ transform: 'translateX(0)', opacity: 1, offset: 0 }),
  style({
    transform: 'translateX(-100px) rotate(-5deg)',
    opacity: 0.8,
    offset: 0.5,
  }),
  style({
    transform: 'translateX(-100%) rotate(-15deg)',
    opacity: 0,
    offset: 1,
  }),
];
