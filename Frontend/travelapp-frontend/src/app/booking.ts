import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingsService {

  private baseUrl = 'http://localhost:8080/api/bookings';

  constructor(private http: HttpClient) {}

  getUserBookings(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);
  }

  addBooking(flightId: number): Observable<any> {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const payload = {
      userId: user.id,
      passengerName: user.name,
      flightId: flightId
    };

    return this.http.post(this.baseUrl, payload);
  }
}
