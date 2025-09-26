import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { User } from '../../../shared/models/user.model';
import { UserService } from '../../../shared/services/user/user.service';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { EditDialogComponent } from './edit-dialog/edit-dialog/edit-dialog.component';

@Component({
  selector: 'app-manage',
  templateUrl: './manage.component.html',
  styleUrls: ['../user-profile/user-profile.component.scss'],
})
export class ManageComponent {
  user: User | null = null;

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    const id = this.authService.getUserId();
    if (id !== null) {
      this.userService.getUserById(id).subscribe((u) => (this.user = u));
    }
  }

  public openEdit(): void {
    if (!this.user) {
      return;
    }

    const dialogRef = this.dialog.open(EditDialogComponent, {
      data: this.user,
    });

    dialogRef.afterClosed().subscribe((result: Partial<User> | undefined) => {
      if (result) {
        this.userService.updateUser(result).subscribe((u) => {
          this.user = u;
        });
      }
    });
  }
}
