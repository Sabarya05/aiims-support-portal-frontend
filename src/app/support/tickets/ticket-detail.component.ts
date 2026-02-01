import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SupportTicketService } from '../support-ticket.service';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-detail.component.html'
})
export class TicketDetailComponent implements OnInit {

  ticket: any;
  showEmail = false;
  replyText = '';

  constructor(
    private route: ActivatedRoute,
    private ticketService: SupportTicketService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.ticketService.getTicketById(id).subscribe({
      next: data => {
        this.ticket = data;
        console.log('Ticket detail loaded:', data);
      },
      error: err => {
        console.error('Ticket detail error', err);
      }
    });
  }

  sendReply() {
    this.ticketService
      .sendReply(this.ticket.id, this.replyText)
      .subscribe(() => {
        alert('Reply sent successfully');
        this.replyText = '';
      });
  }

  updateStatus(status: string) {
    this.ticketService
      .updateStatus(this.ticket.id, status)
      .subscribe(() => {
        alert(`Status updated to ${status}`);
        this.ticket.status = status;
      });
  }
}
