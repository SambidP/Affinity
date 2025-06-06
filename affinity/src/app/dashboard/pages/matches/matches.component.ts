import { Component } from '@angular/core';

@Component({
  selector: 'app-matches',
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.scss',
})
export class MatchesComponent {
  todayMatches = [
    {
      name: 'Leilani',
      age: 19,
      image: 'assets/images/leilani.png',
    },
    {
      name: 'Annabelle',
      age: 20,
      image: 'assets/images/annabelle.png',
    },
    {
      name: 'Roselyn',
      age: 18,
      image: 'assets/images/hadley.png',
    },
    {
      name: 'Giselle',
      age: 21,
      image: 'assets/images/giselle.png',
    },
    {
      name: 'Leilani',
      age: 19,
      image: 'assets/images/leilani.png',
    },
    {
      name: 'Annabelle',
      age: 20,
      image: 'assets/images/annabelle.png',
    },
    {
      name: 'Roselyn',
      age: 18,
      image: 'assets/images/hadley.png',
    },
    {
      name: 'Giselle',
      age: 21,
      image: 'assets/images/giselle.png',
    },
    {
      name: 'Kiara',
      age: 22,
      image: 'assets/images/annabelle.png',
    },
    {
      name: 'Melody',
      age: 20,
      image: 'assets/images/leilani.png',
    },
    {
      name: 'Aria',
      age: 19,
      image: 'assets/images/giselle.png',
    },
    {
      name: 'Vivian',
      age: 23,
      image: 'assets/images/annabelle.png',
    },
  ];

  yesterdayMatches = [
    {
      name: 'Kiara',
      age: 22,
      image: 'assets/images/annabelle.png',
    },
    {
      name: 'Melody',
      age: 20,
      image: 'assets/images/leilani.png',
    },
    {
      name: 'Aria',
      age: 19,
      image: 'assets/images/giselle.png',
    },
    {
      name: 'Vivian',
      age: 23,
      image: 'assets/images/annabelle.png',
    },
    {
      name: 'Leilani',
      age: 19,
      image: 'assets/images/leilani.png',
    },
    {
      name: 'Annabelle',
      age: 20,
      image: 'assets/images/annabelle.png',
    },
    {
      name: 'Roselyn',
      age: 18,
      image: 'assets/images/hadley.png',
    },
    {
      name: 'Giselle',
      age: 21,
      image: 'assets/images/giselle.png',
    },
  ];

  groupedMatches = [
    {
      date: 'Today',
      matches: this.todayMatches,
    },
    {
      date: 'Yesterday',
      matches: this.yesterdayMatches,
    },
  ];
}
