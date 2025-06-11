import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { SuggestionsComponent } from './pages/suggestions/suggestions.component';
import { MatchesComponent } from './pages/matches/matches.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ChatComponent } from './pages/chat/chat.component';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { ChatDialogComponent } from './pages/chat/dialog/chatdialog/chatdialog.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ManageComponent } from './pages/manage/manage.component';

@NgModule({
  declarations: [
    SuggestionsComponent,
    MatchesComponent,
    SettingsComponent,
    ChatComponent,
    ChatDialogComponent,
    UserProfileComponent,
    ManageComponent,
  ],
  imports: [
    MatIconModule,
    CommonModule,
    DashboardRoutingModule,
    FormsModule,
    MatDialogModule,
    MatSidenavModule,
    MatIconModule,
  ],
  exports: [ChatComponent, UserProfileComponent, SettingsComponent],
})
export class DashboardModule {}
