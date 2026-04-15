Book My Ticket (Backend)

This project is based on the starter code provided in the Chai Aur SQL hackathon.
The goal was not to build everything from scratch, but to understand the existing system and extend it by adding authentication and securing the booking flow.

What I Implemented
Added user registration and login functionality
Implemented JWT-based authentication
Protected the booking endpoint using middleware
Ensured only logged-in users can book seats
Prevented duplicate seat bookings using database transactions
Linked each booking with the logged-in user
Tech Stack
Node.js
Express
PostgreSQL
JWT (Authentication)
Bcrypt (Password hashing)
How to Run the Project
Clone the repository
git clone https://github.com/your-username/book-my-ticket.git
cd book-my-ticket
Install dependencies
npm install
Make sure PostgreSQL is running and create the database:
sql_class_2_db
Create required tables:
Users Table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  password TEXT
);
Update Seats Table
ALTER TABLE seats ADD COLUMN user_id INT;
Start the server
npm start
API Endpoints
Auth Routes
Register User
POST /api/auth/register
Login User
POST /api/auth/login
Booking Route (Protected)
Book Seat
PUT /:id/:name

This route requires a valid token in headers:

Authorization: Bearer <token>
How Booking Works
User must be logged in to book a seat
Token is verified using middleware
Seat availability is checked using a database transaction
If the seat is already booked, the request is rejected
If available, the seat is booked and linked to the user