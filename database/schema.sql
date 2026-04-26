-- =============================================
-- Railway Reservation System — PostgreSQL Schema
-- Run this in Supabase SQL Editor
-- =============================================

-- 1. Station table
CREATE TABLE station (
    station_id SERIAL PRIMARY KEY,
    station_name VARCHAR(100) NOT NULL,
    location VARCHAR(100),
    platform_count INT
);

-- 2. Train table
CREATE TABLE train (
    train_id SERIAL PRIMARY KEY,
    train_name VARCHAR(100) NOT NULL,
    total_seats INT NOT NULL,
    source_station INT REFERENCES station(station_id),
    destination_station INT REFERENCES station(station_id)
);

-- 3. Passenger table
CREATE TABLE passenger (
    passenger_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT,
    gender VARCHAR(10)
);

-- 4. Booking table
CREATE TABLE booking (
    booking_id SERIAL PRIMARY KEY,
    passenger_id INT REFERENCES passenger(passenger_id),
    train_id INT REFERENCES train(train_id),
    source_station INT REFERENCES station(station_id),
    destination_station INT REFERENCES station(station_id),
    journey_date DATE,
    coach_type VARCHAR(20),
    seat_number INT,
    ticket_status VARCHAR(20) DEFAULT 'Confirmed'
);

-- 5. Payment table
CREATE TABLE payment (
    payment_id SERIAL PRIMARY KEY,
    booking_id INT REFERENCES booking(booking_id),
    payment_date DATE DEFAULT CURRENT_DATE,
    amount DECIMAL(10,2),
    payment_mode VARCHAR(20),
    booking_status VARCHAR(20) DEFAULT 'Success'
);

-- 6. Staff table
CREATE TABLE staff (
    staff_id SERIAL PRIMARY KEY,
    staff_name VARCHAR(100),
    role VARCHAR(50),
    station_id INT REFERENCES station(station_id),
    salary DECIMAL(10,2)
);

-- 7. Train Schedule table (composite primary key)
CREATE TABLE train_schedule (
    train_id INT REFERENCES train(train_id),
    station_id INT REFERENCES station(station_id),
    arrival_time TIME,
    departure_time TIME,
    day_of_run VARCHAR(20),
    PRIMARY KEY (train_id, station_id)
);
