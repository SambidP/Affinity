import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SidebarComponent } from './core/layout/sidebar/sidebar.component';
import { HomeComponent } from './core/home/home.component';
import { NavbarComponent } from './core/layout/navbar/navbar.component';

const routes: Routes = [
  // {
  //   path: '',
  //   component: NavbarComponent,
  //   children: [
  //     {
  //       path: '',
  //       component: HomeComponent,
  //     },
  {
    path: '',
    component: NavbarComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      },
    ],
  },
  // ],
  // },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'user',
    component: SidebarComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
