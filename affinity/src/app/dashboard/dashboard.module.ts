import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { SuggestionsComponent } from './pages/suggestions/suggestions.component';
import { MatchesComponent } from './pages/matches/matches.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ChatComponent } from './pages/chat/chat.component';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ChatDialogComponent } from './pages/chat/dialog/chatdialog/chatdialog.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ManageComponent } from './pages/manage/manage.component';
import { EditDialogComponent } from './pages/manage/edit-dialog/edit-dialog/edit-dialog.component';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';

@NgModule({
  declarations: [
    SuggestionsComponent,
    MatchesComponent,
    SettingsComponent,
    ChatComponent,
    ChatDialogComponent,
    UserProfileComponent,
    ManageComponent,
    EditDialogComponent,
  ],
  imports: [
    MatIconModule,
    CommonModule,
    DashboardRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatSidenavModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
  ],
  exports: [ChatComponent, UserProfileComponent, SettingsComponent],
})
export class DashboardModule {}
