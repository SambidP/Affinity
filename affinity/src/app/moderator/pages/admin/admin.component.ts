import { Component } from '@angular/core';
import { User } from '../../../shared/models/user.model';
import { AdminService } from '../../../shared/services/admin/admin.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {
  constructor(private admin: AdminService) {}

  users: User[] = [];

  ngOnInit(): void {
    this.admin.getFlaggedUsers().subscribe((res) => {
      this.users = res;
    });
  }

  removeUser(id: number) {
    this.admin.deleteUser(id).subscribe(() => {
      this.users = this.users.filter((u) => u.id !== id);
    });
  }

  viewUser() {
    console.log('Viewing');
  }
}
