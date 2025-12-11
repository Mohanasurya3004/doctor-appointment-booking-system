-- Run this SQL to create the DB schema
CREATE TABLE IF NOT EXISTS doctors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  specialization TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS patients (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  phone TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS slots (
  id SERIAL PRIMARY KEY,
  doctor_id INT REFERENCES doctors(id) ON DELETE CASCADE,
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP NOT NULL,
  capacity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TYPE IF NOT EXISTS booking_status AS ENUM ('PENDING','CONFIRMED','FAILED','CANCELLED');

CREATE TABLE IF NOT EXISTS appointments (
  id SERIAL PRIMARY KEY,
  slot_id INT REFERENCES slots(id) ON DELETE CASCADE,
  patient_id INT REFERENCES patients(id) ON DELETE CASCADE,
  status booking_status DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT now(),
  expires_at TIMESTAMP
);

-- sample data
INSERT INTO doctors(name,specialization) VALUES
  ('Dr. Asha Menon','General Physician'),
  ('Dr. Rohit Kumar','Dermatologist')
ON CONFLICT DO NOTHING;

INSERT INTO slots(doctor_id, start_time, end_time, capacity) VALUES
  (1, now() + interval '1 hour', now() + interval '1 hour 15 minutes', 1),
  (1, now() + interval '2 hour', now() + interval '2 hour 15 minutes', 1),
  (2, now() + interval '1 hour', now() + interval '1 hour 30 minutes', 1)
;
