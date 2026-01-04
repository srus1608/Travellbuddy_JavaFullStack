import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title: string = "Welcome to Travel Booking App";
  subtitle: string = "Book flights, manage bookings and explore destinations!";

}
