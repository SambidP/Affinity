import { animate, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
animations: [
  trigger('fadeIn0', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('500ms 400ms ease-out', style({ opacity: 1 }))
    ])
  ]),
  trigger('fadeIn1', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('500ms 800ms ease-out', style({ opacity: 1 }))
    ])
  ]),
  trigger('fadeIn2', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('500ms 1200ms ease-out', style({ opacity: 1 })) 
    ])
  ]),
    trigger('fadeIn3', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('500ms 1600ms ease-out', style({ opacity: 1 })) 
    ])
  ])
]
})
export class HomeComponent {

}
