-- Migration: add full_name and phone to users table (MySQL)
-- Apply this if you already have an existing database without these columns.

ALTER TABLE users
  ADD COLUMN full_name VARCHAR(255) NULL AFTER password,
  ADD COLUMN phone VARCHAR(50) NULL AFTER full_name;
