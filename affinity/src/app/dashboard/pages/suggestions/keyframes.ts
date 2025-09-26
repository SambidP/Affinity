import { style } from '@angular/animations';

export const slideOutLeft = [
  style({ transform: 'translateX(0)', opacity: 1, offset: 0 }),
  style({
    transform: 'translateX(-100px) rotate(-10deg)',
    opacity: 0.8,
    offset: 0.5,
  }),
  style({
    transform: 'translateX(-100%) rotate(-20deg)',
    opacity: 0,
    offset: 1,
  }),
];

export const slideOutRight = [
  style({ transform: 'translateX(0)', opacity: 1, offset: 0 }),
  style({
    transform: 'translateX(100px) rotate(10deg)',
    opacity: 0.8,
    offset: 0.5,
  }),
  style({
    transform: 'translateX(100%) rotate(20deg)',
    opacity: 0,
    offset: 1,
  }),
];

export const slideOutUp = [
  style({ transform: 'translateY(0)', opacity: 1, offset: 0 }),
  style({
    transform: 'translateY(-100px)',
    opacity: 0.8,
    offset: 0.5,
  }),
  style({
    transform: 'translateY(-100%)',
    opacity: 0.2,
    offset: 1,
  }),
];

export const slideInDown = [
  style({ transform: 'translateY(-100%)', opacity: 0, offset: 0 }),
  style({
    transform: 'translateY(20px)',
    opacity: 0.5,
    offset: 0.7,
  }),
  style({
    transform: 'translateY(0)',
    opacity: 1,
    offset: 1,
  }),
];


