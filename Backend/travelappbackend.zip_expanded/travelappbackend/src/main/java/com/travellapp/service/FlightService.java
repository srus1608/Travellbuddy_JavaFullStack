package com.travellapp.service;

import com.travellapp.model.Flight;
import com.travellapp.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FlightService {

    @Autowired
    private FlightRepository flightRepository;

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Flight addFlight(Flight flight) {
        return flightRepository.save(flight);
    }

    public List<Flight> searchFlights(String source, String destination) {
        return flightRepository.findBySourceCityAndDestinationCity(source, destination);
    }
}
