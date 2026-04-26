# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision
A full-stack Railway Reservation System web application built for a DBMS academic project. It uses a MySQL relational database with proper normalization (3NF), foreign keys, and dynamic seat management. The frontend provides clean forms and tables to manage passengers, trains, bookings, payments, schedules, and staff. Priority is database correctness and query functionality over UI polish.

## Goals
1. Design a normalized relational database (`railway_db`) with 7 core tables: Station, Train, Passenger, Booking, Payment, Staff, Train_Schedule
2. Build a Node.js/Express backend with RESTful APIs performing CRUD operations via parameterized SQL queries
3. Build a clean frontend with pages for Home, Search Trains, Passenger Management, Booking, View Bookings, and Admin Dashboard
4. Implement a booking system with automatic seat assignment and dynamic availability
5. Include simulated payment module (no real gateway)
6. Display train schedules and staff information (read-only views)

## Non-Goals (Out of Scope)
- Real payment gateway integration
- Real railway API integration
- User authentication / login system
- Deployed/cloud database — local MySQL only
- Elaborate UI animations or design — this is a DBMS-focused project

## Users
- **Students / Passengers**: Search trains, register as passenger, book tickets, view bookings, cancel bookings
- **Admin**: Add/update trains, manage passengers, view staff, access dashboard

## Constraints
- MySQL database running locally
- Node.js + Express backend
- Academic project — must demonstrate relational DB concepts (normalization, foreign keys, joins, CRUD)
- Query response time < 2 seconds
- Parameterized queries (SQL injection prevention)
- Referential integrity enforced at DB level

## Success Criteria
- [ ] All 7 tables created with proper foreign key relationships and 3NF normalization
- [ ] CRUD operations for Passenger and Train working end-to-end
- [ ] Train search by source/destination returns correct results
- [ ] Booking creates record with auto-assigned seat and "Confirmed" status
- [ ] Cancel booking updates status to "Cancelled"
- [ ] Payment record created on booking with simulated data
- [ ] Train schedule and staff views display data correctly
- [ ] All data visible and editable through the UI
- [ ] No SQL injection vulnerabilities (parameterized queries)
- [ ] Proper error handling with user-facing messages
