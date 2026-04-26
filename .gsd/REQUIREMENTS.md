# REQUIREMENTS.md

## Format
| ID | Requirement | Source | Status |
|----|-------------|--------|--------|
| REQ-01 | Create 7 tables (Station, Train, Passenger, Booking, Payment, Staff, Train_Schedule) with FK relationships and 3NF normalization | SPEC Goal 1 | Pending |
| REQ-02 | Node.js/Express backend with MySQL connection via .env config | SPEC Goal 2 | Pending |
| REQ-03 | Passenger CRUD — register, view all, update, delete | SPEC Goal 2, Goal 3 | Pending |
| REQ-04 | Train CRUD — add, update, list all trains | SPEC Goal 2, Goal 3 | Pending |
| REQ-05 | Train search by source/destination station | SPEC Goal 3 | Pending |
| REQ-06 | Booking — select passenger/train/date/coach, auto-assign seat, status "Confirmed" | SPEC Goal 4 | Pending |
| REQ-07 | View bookings with passenger name, train name, date, seat, status | SPEC Goal 3 | Pending |
| REQ-08 | Cancel booking — update status to "Cancelled" | SPEC Goal 4 | Pending |
| REQ-09 | Simulated payment record on booking (amount, mode, status) | SPEC Goal 5 | Pending |
| REQ-10 | Train schedule view — stops, arrival/departure times, day of run | SPEC Goal 6 | Pending |
| REQ-11 | Staff view — read-only display of staff at stations | SPEC Goal 6 | Pending |
| REQ-12 | Frontend pages: Home, Search Trains, Passenger Mgmt, Booking, View Bookings, Admin Dashboard | SPEC Goal 3 | Pending |
| REQ-13 | Parameterized SQL queries (SQL injection prevention) | SPEC Constraints | Pending |
| REQ-14 | Proper error handling with user-facing success/error messages | SPEC Constraints | Pending |
| REQ-15 | Dynamic seat availability calculation (no storing available seats) | SPEC Goal 4 | Pending |
