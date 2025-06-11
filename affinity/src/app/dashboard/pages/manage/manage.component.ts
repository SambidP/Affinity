import { Component } from '@angular/core';
import { User } from '../../../shared/models/user.model';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../../shared/services/user/user.service';
import { AuthService } from '../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-manage',
  templateUrl: '../user-profile/user-profile.component.html',
  styleUrls: ['../user-profile/user-profile.component.scss']
})
export class ManageComponent {

  user: User | null = null;

  constructor(
    private route:ActivatedRoute,
    private userService: UserService,
    private authService: AuthService
  ) {}

ngOnInit() {
  const id = this.authService.getUserId();
  if (id !== null) {
    this.userService.getUserById(id).subscribe((u) => (this.user = u));
  }
}
}
