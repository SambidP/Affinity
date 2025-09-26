import { NgModule } from '@angular/core';
import {
  BrowserModule,
  HammerModule,
  HAMMER_GESTURE_CONFIG,
} from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

import { AngularFireModule } from '@angular/fire/compat';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';

import { environment } from '../environments/environment';

import { AppComponent } from './app.component';
import { SidebarComponent } from './core/layout/sidebar/sidebar.component';
import { HomeComponent } from './core/home/home.component';
import { NavbarComponent } from './core/layout/navbar/navbar.component';
import { ErrorDialogComponent } from './shared/components/error-dialog/error-dialog.component';

import { MyHammerConfig } from './hammer-config';
import { TokenInterceptor } from './shared/interceptors/token.interceptor';

import { DashboardModule } from './dashboard/dashboard.module';
import { ModeratorModule } from './moderator/moderator.module';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    HomeComponent,
    NavbarComponent,
    ErrorDialogComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    RouterModule,

    // Material
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    MatDialogModule,
    HammerModule,

    // Firebase — NgModule style
    AngularFireModule.initializeApp(environment.firebase),
    AngularFirestoreModule,

    // Feature modules
    DashboardModule,
    ModeratorModule
  ],
  providers: [
    provideAnimationsAsync(),
    { provide: HAMMER_GESTURE_CONFIG, useClass: MyHammerConfig },
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
