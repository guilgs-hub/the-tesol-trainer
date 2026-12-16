-- The TESOL Trainer - a level for each lesson, and a second price line
-- Run this once in the Supabase SQL editor (Database > SQL editor > New query).
-- Safe to run again: everything is guarded.

-- the Admin area can now set a level on a lesson, the way it sets a label
alter table public.lesson_overrides add column if not exists level text;

-- a course can carry a price in instalments beside the price in full
alter table public.courses add column if not exists installments text;

-- nothing else changes: the policies and grants from the previous migration
-- already cover both tables.
