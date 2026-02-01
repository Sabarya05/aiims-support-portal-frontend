import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupportTicketService } from '../support-ticket.service';

@Component({
  selector: 'app-support-tickets',
  standalone: true,
  imports: [CommonModule],   // 👈 THIS FIXES *ngIf, *ngFor, ngClass
  templateUrl: './support-tickets.component.html',
  styleUrls: ['./support-tickets.component.css']
})
export class SupportTicketsComponent implements OnInit {

  tickets: any[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private ticketService: SupportTicketService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.ticketService.getTickets().subscribe({
      next: (data) => {
        this.tickets = Array.isArray(data) ? data : [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Ticket API error:', err);
        this.errorMessage = 'Failed to load tickets';
        this.isLoading = false;
      }
    });
  }

  trackByTicketId(index: number, ticket: any): number {
    return ticket.id;
  }
}
