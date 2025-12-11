Doctor Appointment Booking System (Minimal)
===========================================
This zip contains a minimal full-stack doctor appointment booking system.

Structure:
- backend/   -> Node.js + Express + PostgreSQL (booking transaction implemented)
- frontend/  -> Minimal JS frontend (Parcel) with pages to list doctors, view slots and book.

Quickstart (local):
1. Start Postgres (local). Create database doctor_booking and set connection string.
2. Backend:
   cd backend
   cp .env.example .env
   # update DATABASE_URL if needed
   npm install
   psql < migrations/init.sql -d doctor_booking
   npm start
3. Frontend:
   cd frontend
   npm install
   npm run start
   Open http://localhost:3000

The booking endpoint uses a database transaction with SELECT ... FOR UPDATE to avoid overbooking.
