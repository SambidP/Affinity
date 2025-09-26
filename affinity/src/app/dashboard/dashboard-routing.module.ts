import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuggestionsComponent } from './pages/suggestions/suggestions.component';
import { MatchesComponent } from './pages/matches/matches.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';
import { ChatComponent } from './pages/chat/chat.component';
import { ManageComponent } from './pages/manage/manage.component';

const routes: Routes = [
  { path: 'suggestions', component: SuggestionsComponent },
  { path: 'matches', component: MatchesComponent },
  { path: 'settings', component: SettingsComponent },
  { path: 'chat', component: ChatComponent },
  { path: 'manage', component: ManageComponent },
  { path: 'profile/:id', component: UserProfileComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
