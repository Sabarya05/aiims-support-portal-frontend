import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ticket-list.component.html'
})
export class TicketListComponent {
  tickets = [
    { id: 1, summary: 'Water leakage', severity: 'High', status: 'Open' },
    { id: 2, summary: 'Power outage', severity: 'Medium', status: 'Open' }
  ];
}
