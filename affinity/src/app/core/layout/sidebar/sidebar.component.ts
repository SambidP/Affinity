import { Component } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  isMobile = false;

  constructor(
    private breakpointObserver: BreakpointObserver,
    private auth: AuthService,
    private router: Router
  ) {
    this.breakpointObserver
      .observe(['(max-width: 1024px)'])
      .subscribe((result: any) => {
        this.isMobile = result.matches;
      });
  }

  public logout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
