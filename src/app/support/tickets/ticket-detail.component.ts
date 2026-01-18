import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-detail.component.html'
})
export class TicketDetailComponent {
  showEmail = false;

  replyText = '';

  ticket = {
    aiSummary: {
      category: 'Billing Issue',
      severity: 'High',
      confidence: 0.92,
      description:
        'Customer reports incorrect billing amount for last month’s invoice.'
    },
    aiInsights: {
      sentiment: 'Negative',
      entities: {
        'Invoice ID': 'INV-45678',
        'Billing Period': 'December 2025',
        'Amount Mentioned': '₹8,500'
      },
      classificationReason:
        'Repeated references to invoice amount and billing discrepancies detected.',
      similarTicketsCount: 3
    },
    originalEmail:
      'Dear team, I have been charged incorrectly for my recent visit. Please look into this issue.'
  };

  sendReply() {
    console.log('Reply sent:', this.replyText);
  }

  updateStatus(status: string) {
    console.log('Status updated to:', status);
  }
}
