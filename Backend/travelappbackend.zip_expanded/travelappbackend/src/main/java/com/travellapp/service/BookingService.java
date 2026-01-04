package com.travellapp.service;

import com.travellapp.model.Booking;
import com.travellapp.repository.BookingRepository;
import com.travellapp.repository.FlightRepository;
import com.travellapp.model.Flight;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    public Booking addBooking(Booking booking) {

        // Fetch flight details
        Flight flight = flightRepository.findById(booking.getFlightId())
                .orElseThrow(() -> new RuntimeException("Flight not found"));

        // Populate booking details from flight
        booking.setFlightNumber(flight.getFlightNumber());
        booking.setSourceCity(flight.getSourceCity());
        booking.setDestinationCity(flight.getDestinationCity());
        booking.setFare(flight.getFare());

        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUserId(Long userId) {
        return bookingRepository.findByUserId(userId)
                .stream()
                .filter(b -> b.getFlightNumber() != null) // remove bad rows
                .toList();
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
}
