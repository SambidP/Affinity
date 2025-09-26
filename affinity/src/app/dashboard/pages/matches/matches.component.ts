import { Component, OnInit } from '@angular/core';
import { forkJoin, of } from 'rxjs';
import { LikedService } from '../../../shared/services/user/liked.service';
import { UserService } from '../../../shared/services/user/user.service';
import { AuthService } from '../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-matches',
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.scss',
})
export class MatchesComponent implements OnInit {
  groupedMatches: { type: string; matches: any[] }[] = [];

  constructor(
    private likedService: LikedService,
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const userId = this.authService.getUserId();
    if (!userId) return;

    forkJoin({
      liked: this.likedService.getLikedUsers(userId),
      likedYou: this.likedService.getLikedYou(userId),
      matches: this.likedService.getMatches(userId),
    }).subscribe(({ liked, likedYou, matches }) => {
      const likedOnly = liked.filter((id) => !matches.includes(id));
      const likedYouOnly = likedYou.filter((id) => !matches.includes(id));

      const likedReq = likedOnly.length
        ? forkJoin(likedOnly.map((id) => this.userService.getUserById(id)))
        : of([]);
      const likedYouReq = likedYouOnly.length
        ? forkJoin(likedYouOnly.map((id) => this.userService.getUserById(id)))
        : of([]);
      const matchReq = matches.length
        ? forkJoin(matches.map((id) => this.userService.getUserById(id)))
        : of([]);

      forkJoin([likedReq, likedYouReq, matchReq]).subscribe(
        ([likedUsers, likedYouUsers, matchedUsers]) => {
          const groups: { type: string; matches: any[] }[] = [];

          if (matchedUsers.length) {
            const formatted = matchedUsers.map((u: any) => ({
              ...u,
              image: u.photos?.[0] || 'assets/images/default.png',
            }));
            groups.push({ type: 'Matches', matches: formatted });
          }

          if (likedYouUsers.length) {
            const formatted = likedYouUsers.map((u: any) => ({
              ...u,
              image: u.photos?.[0] || 'assets/images/default.png',
            }));
            groups.push({ type: 'Liked You', matches: formatted });
          }

          if (likedUsers.length) {
            const formatted = likedUsers.map((u: any) => ({
              ...u,
              image: u.photos?.[0] || 'assets/images/default.png',
            }));
            groups.push({ type: 'Liked', matches: formatted });
          }

          this.groupedMatches = groups;
        }
      );
    });
  }

  public removeLikeFromMatches(userId: number) {
    this.likedService.removeLike(userId).subscribe(() => {
      this.groupedMatches = this.groupedMatches.map((group) => ({
        ...group,
        matches: group.matches.filter((m) => m.id !== userId),
      }));
    });
  }
  
}
