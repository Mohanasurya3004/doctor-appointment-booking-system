Backend (Node.js + Express + PostgreSQL)
---------------------------------------
Requirements:
- Node.js (>=16)
- PostgreSQL (local or remote)

Setup:
1. cd backend
2. cp .env.example .env and update DATABASE_URL
3. npm install
4. Run DB migrations: psql <migrations/init.sql> -d your_database (or use any SQL client)
5. npm start

API:
- POST /api/doctors  { name, specialization }
- GET  /api/doctors
- POST /api/slots    { doctor_id, start_time (ISO), end_time (ISO), capacity }
- GET  /api/slots/doctor/:id
- POST /api/appointments { slot_id, patient: { name, email, phone } }
- GET  /api/appointments

Notes:
Booking endpoint uses a DB transaction and SELECT ... FOR UPDATE to prevent overbooking.
