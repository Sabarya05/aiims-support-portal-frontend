import { Routes } from '@angular/router';
import { SupportLayoutComponent } from './layout/support-layout.component';
import { SupportDashboardComponent } from './dashboard/support-dashboard.component';
import { TicketListComponent } from './tickets/ticket-list.component';
import { TicketDetailComponent } from './tickets/ticket-detail.component';
import { SupportLoginComponent } from './login/support-login.component';

export const SUPPORT_ROUTES: Routes = [
  { path: 'login', component: SupportLoginComponent },
  {
    path: '',
    component: SupportLayoutComponent,
    children: [
      { path: 'dashboard', component: SupportDashboardComponent },
      { path: 'tickets', component: TicketListComponent },
      { path: 'tickets/:id', component: TicketDetailComponent }
    ]
  }
];


