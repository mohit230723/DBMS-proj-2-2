-- =============================================
-- Railway Reservation System — Seed Data
-- Run this in Supabase SQL Editor AFTER schema.sql
-- =============================================

-- Stations
INSERT INTO station (station_id, station_name, location, platform_count) VALUES
(1, 'Hyderabad', 'Telangana', 10),
(2, 'Vijayawada', 'Andhra Pradesh', 8),
(3, 'Chennai', 'Tamil Nadu', 12);

-- Reset sequence to avoid conflicts
SELECT setval('station_station_id_seq', (SELECT MAX(station_id) FROM station));

-- Trains
INSERT INTO train (train_id, train_name, total_seats, source_station, destination_station) VALUES
(101, 'Charminar Express', 500, 1, 3),
(102, 'Krishna Express', 400, 2, 1);

SELECT setval('train_train_id_seq', (SELECT MAX(train_id) FROM train));

-- Passengers
INSERT INTO passenger (passenger_id, name, age, gender) VALUES
(1, 'Rahul', 22, 'Male'),
(2, 'Sneha', 21, 'Female');

SELECT setval('passenger_passenger_id_seq', (SELECT MAX(passenger_id) FROM passenger));

-- Bookings
INSERT INTO booking (booking_id, passenger_id, train_id, source_station, destination_station, journey_date, coach_type, seat_number, ticket_status) VALUES
(1001, 1, 101, 1, 3, '2026-05-01', 'Sleeper', 45, 'Confirmed'),
(1002, 2, 102, 2, 1, '2026-05-02', 'AC', 12, 'Confirmed');

SELECT setval('booking_booking_id_seq', (SELECT MAX(booking_id) FROM booking));

-- Payments
INSERT INTO payment (payment_id, booking_id, payment_date, amount, payment_mode, booking_status) VALUES
(5001, 1001, '2026-04-25', 750.00, 'UPI', 'Success'),
(5002, 1002, '2026-04-25', 1200.00, 'Card', 'Success');

SELECT setval('payment_payment_id_seq', (SELECT MAX(payment_id) FROM payment));

-- Staff
INSERT INTO staff (staff_id, staff_name, role, station_id, salary) VALUES
(201, 'Ramesh', 'Station Master', 1, 50000),
(202, 'Suresh', 'Clerk', 2, 30000);

SELECT setval('staff_staff_id_seq', (SELECT MAX(staff_id) FROM staff));

-- Train Schedule
INSERT INTO train_schedule (train_id, station_id, arrival_time, departure_time, day_of_run) VALUES
(101, 1, '08:00:00', '08:10:00', 'Monday'),
(101, 2, '12:00:00', '12:10:00', 'Monday'),
(101, 3, '18:00:00', '18:10:00', 'Monday');
