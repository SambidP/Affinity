import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ModeratorRoutingModule } from './moderator-routing.module';
import { AdminComponent } from './pages/admin/admin.component';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  declarations: [
    AdminComponent
  ],
  imports: [
    CommonModule,
    ModeratorRoutingModule,
    MatIconModule
  ],
  exports :[
    AdminComponent
  ]
})
export class ModeratorModule { }
