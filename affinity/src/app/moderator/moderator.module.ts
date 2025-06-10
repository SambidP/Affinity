import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ModeratorRoutingModule } from './moderator-routing.module';
import { AdminComponent } from './pages/admin/admin.component';
import { AdminLoginComponent } from './pages/login/login.component';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [AdminComponent, AdminLoginComponent],
  imports: [
    CommonModule,
    ModeratorRoutingModule,
    MatIconModule,
    ReactiveFormsModule,
    MatDialogModule,
  ],
  exports: [AdminComponent, AdminLoginComponent],
})
export class ModeratorModule {}
