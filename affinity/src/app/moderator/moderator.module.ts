import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ModeratorRoutingModule } from './moderator-routing.module';
import { AdminComponent } from './pages/admin/admin.component';
import { AdminLoginComponent } from './pages/login/login.component';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { UserInfoDialogComponent } from './pages/admin/user-info-dialog/user-info-dialog/user-info-dialog.component';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';

@NgModule({
  declarations: [
    AdminComponent,
    AdminLoginComponent,
    UserInfoDialogComponent,
    AdminSidebarComponent,
  ],
  imports: [
    CommonModule,
    ModeratorRoutingModule,
    MatIconModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
  ],
  exports: [AdminComponent, AdminLoginComponent, AdminSidebarComponent],
})
export class ModeratorModule {}
