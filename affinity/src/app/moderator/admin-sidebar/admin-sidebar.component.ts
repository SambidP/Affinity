import { Component } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth/auth.service';

@Component({
  selector: 'app-admin-sidebar',
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['./admin-sidebar.component.scss'],
})
export class AdminSidebarComponent {
  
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
    this.router.navigate(['/admin/login']);
  }
}
