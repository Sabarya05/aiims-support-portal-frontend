import { Component } from '@angular/core';

@Component({
  selector: 'app-support-dashboard',
  templateUrl: './support-dashboard.component.html'
})
export class SupportDashboardComponent {
  activeTab: 'tickets' | 'resolved' = 'tickets';

  setTab(tab: 'tickets' | 'resolved') {
    this.activeTab = tab;
  }
}
