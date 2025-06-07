import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { SuggestionsComponent } from './pages/suggestions/suggestions.component';
import { MatchesComponent } from './pages/matches/matches.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ChatComponent } from './pages/chat/chat.component';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    SuggestionsComponent,
    MatchesComponent,
    SettingsComponent,
    ChatComponent,
  ],
  imports: [MatIconModule, CommonModule, DashboardRoutingModule, FormsModule],
  exports: [
    ChatComponent
  ]
})
export class DashboardModule {}
