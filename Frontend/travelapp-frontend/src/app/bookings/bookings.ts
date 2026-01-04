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

  userId!: number;

  constructor(
    private bookingService: BookingsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!user.id) {
      this.router.navigate(['/login']);
      return;
    }

    this.userId = user.id;

    // Load existing bookings
    this.loadUserBookings();

    // Auto-book when redirected from flights page
    this.route.queryParams.subscribe(params => {
      const flightId = Number(params['flightId']);
      if (flightId) {
        this.bookFlight(flightId);
      }
    });
  }

  loadUserBookings() {
    this.bookingService.getUserBookings(this.userId).subscribe({
      next: data => {
        this.bookings = data;
      },
      error: () => {
        alert('Failed to load bookings');
      }
    });
  }

  bookFlight(flightId: number) {
    this.bookingService.addBooking(flightId).subscribe({
      next: () => {
        alert('Booking Successful!');
        this.loadUserBookings();
        this.router.navigate(['/bookings']); // remove query param
      },
      error: () => {
        alert('Booking Failed');
      }
    });
  }
}
