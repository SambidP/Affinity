import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { User } from '../../../shared/models/user.model';
import { AdminService } from '../../../shared/services/admin/admin.service';
import { UserInfoDialogComponent } from './user-info-dialog/user-info-dialog/user-info-dialog.component';
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {
  constructor(private admin: AdminService, private dialog: MatDialog) {}

  users: User[] = [];

  ngOnInit(): void {
    this.admin.getFlaggedUsers().subscribe((res) => {
      this.users = res;
    });
  }

  removeUser(id: number) {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }
    this.admin.deleteUser(id).subscribe(() => {
      this.users = this.users.filter((u) => u.id !== id);
    });
  }

  viewUser(user: User) {
    this.dialog.open(UserInfoDialogComponent, {
      data: { user },
    });
  }
}
