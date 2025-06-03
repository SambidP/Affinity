import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { SuggestionsComponent } from './pages/suggestions/suggestions.component';
import { MatchesComponent } from './pages/matches/matches.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ChatComponent } from './pages/chat/chat.component';


@NgModule({
  declarations: [
    SuggestionsComponent,
    MatchesComponent,
    SettingsComponent,
    ChatComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
