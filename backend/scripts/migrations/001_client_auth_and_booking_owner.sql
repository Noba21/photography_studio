-- Migration: add client role + link bookings to users (MySQL)
-- Apply this ONLY if you already have an existing database created from an older schema.
--
-- IMPORTANT:
-- 1) Create/ensure at least one admin exists before enforcing NOT NULL user_id on bookings.
-- 2) Existing bookings (if any) will need to be assigned to a user, or deleted, before step 2.

-- 1) Update users.role to ENUM and default to 'client'
ALTER TABLE users
  MODIFY role ENUM('admin','client') NOT NULL DEFAULT 'client';

-- 2) Add user_id to bookings (temporarily nullable for migration safety)
ALTER TABLE bookings
  ADD COLUMN user_id CHAR(36) NULL AFTER id;

-- If you already have bookings, assign them to a user_id here, e.g.:
-- UPDATE bookings SET user_id = '<some-user-uuid>' WHERE user_id IS NULL;

-- 3) Enforce NOT NULL + add index + FK
ALTER TABLE bookings
  MODIFY user_id CHAR(36) NOT NULL;

CREATE INDEX idx_bookings_user_id ON bookings(user_id);

ALTER TABLE bookings
  ADD CONSTRAINT fk_bookings_user
  FOREIGN KEY (user_id) REFERENCES users(id)
  ON DELETE CASCADE;

