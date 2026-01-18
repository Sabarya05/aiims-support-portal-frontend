import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SupportTicketService {
  private api = 'http://localhost:5000/api/support';

  constructor(private http: HttpClient) {}

  getAssignedTickets() {
    return this.http.get<any[]>(`${this.api}/tickets`);
  }

  getTicketById(id: string) {
    return this.http.get<any>(`${this.api}/tickets/${id}`);
  }

  updateTicket(id: string, data: any) {
    return this.http.put(`${this.api}/tickets/${id}`, data);
  }
}
