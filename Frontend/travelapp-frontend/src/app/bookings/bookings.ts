import { Component, OnInit } from '@angular/core';
import { BookingsService } from '../booking';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-bookings',
  standalone: false,
  templateUrl: './bookings.html'
})
export class Bookings implements OnInit {

  bookings: any[] = [];

  bookingData = {
    flightId: '',
    userId: 0
  };

  constructor(
    private bookingService: BookingsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get logged-in user
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!user.id) {
      // Redirect to login if not logged in
      this.router.navigate(['/login']);
      return;
    }

    this.bookingData.userId = user.id;

    // Get flightId from query params if coming from flights page
    this.route.queryParams.subscribe(params => {
      const flightId = params['flightId'];
      if (flightId) {
        this.bookingData.flightId = flightId;
        this.addBooking(); // Auto-book the flight
      }
    });

    // Load user's existing bookings
    this.loadUserBookings(user.id);
  }

  loadUserBookings(userId: number) {
    this.bookingService.getUserBookings(userId).subscribe({
      next: (data: any) => {
        this.bookings = data;
      },
      error: () => {
        alert('Failed to load bookings');
      }
    });
  }

  addBooking() {
    if (!this.bookingData.flightId) {
      alert('No flight selected to book!');
      return;
    }

    this.bookingService.addBooking(this.bookingData).subscribe({
      next: () => {
        alert('Booking Successful!');
        this.loadUserBookings(this.bookingData.userId); // refresh table
        this.bookingData.flightId = ''; // reset after booking
      },
      error: () => {
        alert('Booking Failed');
      }
    });
  }
}
