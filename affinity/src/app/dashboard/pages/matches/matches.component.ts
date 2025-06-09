import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { LikedService } from '../../../shared/services/user/liked.service';
import { UserService } from '../../../shared/services/user/user.service';
import { AuthService } from '../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-matches',
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.scss',
})
export class MatchesComponent implements OnInit {
  groupedMatches: { date: string; matches: any[] }[] = [];

  constructor(
    private likedService: LikedService,
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const userId = this.authService.getUserId();
    if (!userId) return;

    this.likedService.getLikedUsers(userId).subscribe((likedUserIds) => {
      if (!likedUserIds.length) {
        this.groupedMatches = [];
        return;
      }

      const userRequests = likedUserIds.map((id) =>
        this.userService.getUserById(id)
      );

      forkJoin(userRequests).subscribe((users) => {
        const matches = users.map((user) => ({
          ...user,
          image: user.photos?.[0] || 'assets/images/default.png',
        }));

        this.groupedMatches = [
          {
            date: 'Matches',
            matches,
          },
        ];
      });
    });
  }

  removeLikeFromMatches(userId: number) {
    this.likedService.removeLike(userId).subscribe(() => {
      this.groupedMatches = this.groupedMatches.map((group) => ({
        ...group,
        matches: group.matches.filter((m) => m.id !== userId),
      }));
    });
  }
}
