# 🌍 TravelBuddy – Full Stack Java Application

TravelBuddy is a **Full Stack Java Web Application** designed to manage travel-related operations such as users, bookings, and flights. 
The project follows a **clean layered architecture** with a Spring Boot backend and an Angular frontend.

This repository focuses on **core full‑stack development** (Java + Angular) and can be run locally for development and demonstration purposes.


## 🧩 Tech Stack

### Backend

* **Java 21**
* **Spring Boot 4**
* **Spring Data JPA**
* **Spring Security** (basic authentication)
* **Hibernate ORM**
* **MySQL** (relational database)
* **Maven** (build tool)

### Frontend

* **Angular**
* **TypeScript**
* **HTML5 / CSS3**


## 📁 Project Structure

```
Travellbuddy_JavaFullStack/
│
├── Backend/
│   └── travelappbackend/
│       ├── src/
│       ├── pom.xml
│       └── mvnw
│
├── Frontend/
│   └── travelapp-frontend/
│       ├── src/
│       ├── angular.json
│       └── package.json
│
└── README.md

## ⚙️ Backend Setup (Spring Boot)

### Prerequisites

* Java 21 installed
* Maven installed
* MySQL running locally

### Database Configuration

Update the following properties in:

`src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/travelappdb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### Run Backend

```bash
cd Backend/travelappbackend
mvn clean package
java -jar target/travelappbackend-0.0.1-SNAPSHOT.jar
```

Backend will start at:

http://localhost:8080

## 🎨 Frontend Setup (Angular)

### Prerequisites

* Node.js (LTS)
* npm
* Angular CLI

### Install Dependencies

cd Frontend/travelapp-frontend
npm install


### Run Frontend


ng serve


Frontend will run at:

http://localhost:4200

## 🔗 Frontend–Backend Integration

The frontend communicates with the backend using REST APIs.

If API URLs are hardcoded in service files (e.g., `booking.ts`, `flight.ts`, `user.ts`), ensure they point to:

http://localhost:8080

## ✨ Features

* User Registration & Login
* Flight Listing
* Booking Management
* Secure REST APIs
* Clean MVC-based backend design
* Modular Angular frontend

## 🧪 Testing

* APIs tested using **Postman / Thunder Client**
* Manual UI testing through Angular frontend

## 🚀 Future Enhancements

* JWT-based authentication
* Role-based access control
* Pagination & filtering
* Cloud deployment (AWS)
* Docker support


## 👩‍💻 Author

**Srushti Talwekar**
Full Stack Java Developer

## 📌 Notes

* This project is intended for learning and demonstration.
* Cloud deployment and containerization can be added later without changing core logic.

---

⭐ If you like this project, feel free to star the repository!
