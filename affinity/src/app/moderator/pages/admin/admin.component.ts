import { Component } from '@angular/core';
import { UserService } from '../../../shared/services/user/user.service';
import { User } from '../../../shared/models/user.model';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {
  constructor(private user: UserService) {}

  users: User[] = [];

  ngOnInit(): void {
    this.user.getUsers().subscribe((res) => {
      this.users = res;
    });
  }

  removeUser() {
    console.log('Removing');
  }

  viewUser() {
    console.log('Viewing');
  }
}
