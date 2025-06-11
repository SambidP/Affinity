import { Component } from '@angular/core';
import { User } from '../../../shared/models/user.model';
import { UserService } from '../../../shared/services/user/user.service';
import { AuthService } from '../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-manage',
  templateUrl: './manage.component.html',
  styleUrls: ['./manage.component.scss'],
})
export class ManageComponent {
  user: User | null = null;

  constructor(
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
