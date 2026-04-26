-- =============================================
-- Fix: Disable Row Level Security on all tables
-- Run this in Supabase SQL Editor
-- =============================================
-- Supabase enables RLS by default, which blocks
-- all read/write access via the anon key.
-- For this academic project, we disable RLS.

ALTER TABLE station DISABLE ROW LEVEL SECURITY;
ALTER TABLE train DISABLE ROW LEVEL SECURITY;
ALTER TABLE passenger DISABLE ROW LEVEL SECURITY;
ALTER TABLE booking DISABLE ROW LEVEL SECURITY;
ALTER TABLE payment DISABLE ROW LEVEL SECURITY;
ALTER TABLE staff DISABLE ROW LEVEL SECURITY;
ALTER TABLE train_schedule DISABLE ROW LEVEL SECURITY;
