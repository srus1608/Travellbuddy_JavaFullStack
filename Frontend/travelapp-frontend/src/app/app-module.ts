import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Bookings } from './bookings/bookings';
import { Flights } from './flights/flights';
import { Home } from './home/home';
import { Register } from './register/register';
import { Login } from './login/login';
import { Navbar } from './navbar/navbar';
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';

@NgModule({
  declarations: [
    App,
    Navbar,
    Login,
    Register,
    Home,
    Flights,
    Bookings
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }
