# ROADMAP.md

> **Current Phase**: Not started
> **Milestone**: v1.0 — Railway Reservation System

## Must-Haves (from SPEC)
- [ ] 7 normalized tables with FK relationships
- [ ] CRUD APIs for Passenger, Train, Booking
- [ ] Train search by source/destination
- [ ] Booking with auto seat assignment
- [ ] Cancel booking
- [ ] Simulated payment records
- [ ] Schedule & staff read-only views
- [ ] Clean frontend with 6 pages

## Phases

### Phase 1: Database & Backend Foundation
**Status**: ⬜ Not Started
**Objective**: Create the MySQL schema (`railway_db`) with all 7 tables, set up the Node.js/Express project with MySQL connection, and seed sample data for Station and Staff.
**Requirements**: REQ-01, REQ-02

### Phase 2: Passenger & Train APIs + UI
**Status**: ⬜ Not Started
**Objective**: Build CRUD endpoints and frontend pages for Passenger management and Train management (add, update, list, delete). Implement train search by source/destination.
**Requirements**: REQ-03, REQ-04, REQ-05

### Phase 3: Booking, Payment & Schedule
**Status**: ⬜ Not Started
**Objective**: Implement booking system with auto seat assignment, cancel booking, simulated payment module, and train schedule + staff views.
**Requirements**: REQ-06, REQ-07, REQ-08, REQ-09, REQ-10, REQ-11, REQ-15

### Phase 4: Frontend Pages & Polish
**Status**: ⬜ Not Started
**Objective**: Build Home page and Admin Dashboard. Wire all pages together with navigation. Add success/error messages, error handling, and final validation.
**Requirements**: REQ-12, REQ-13, REQ-14
