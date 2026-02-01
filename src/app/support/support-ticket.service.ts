import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SupportTicketService {
  private baseUrl = 'http://localhost:4000/api';

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  getTickets() {
    return this.http.get(`${this.baseUrl}/tickets`, this.getAuthHeaders());
  }

  getTicketById(id: number) {
    return this.http.get(
      `${this.baseUrl}/tickets/${id}`,
      this.getAuthHeaders()
    );
  }

  updateStatus(id: number, status: string) {
    return this.http.patch(
      `${this.baseUrl}/tickets/${id}/status`,
      { status },
      this.getAuthHeaders()
    );
  }

  sendReply(id: number, replyText: string) {
    return this.http.post(
      `${this.baseUrl}/tickets/${id}/reply`,
      { replyText },
      this.getAuthHeaders()
    );
  }
}
