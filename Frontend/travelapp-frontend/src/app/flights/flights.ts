import { Component, OnInit } from '@angular/core';
import { FlightsService } from '../flight';
import { Router } from '@angular/router';

@Component({
  selector: 'app-flights',
  standalone: false,
  templateUrl: './flights.html'
})
export class Flights implements OnInit {

  flights: any[] = [];

  constructor(
    private flightService: FlightsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.flightService.getAllFlights().subscribe((data: any) => {
      this.flights = data;
    });
  }

  bookFlight(flightId: string) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!user.id) {
      this.router.navigate(['/login']);
      return;
    }

    // Pass flightId to bookings page
    this.router.navigate(['/bookings'], {
      queryParams: { flightId }
    });
  }
}
