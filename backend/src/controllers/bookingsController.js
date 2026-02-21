/**
 * Bookings controller: create (public), list/get/update status (admin).
 */
import { v4 as uuidv4 } from 'uuid';
import pool from '../config/db.js';

export const create = async (req, res) => {
  const { name, phone, package_id, event_date } = req.body || {};
  if (!name || !name.trim()) {
    const err = new Error('Name is required.');
    err.statusCode = 400;
    throw err;
  }
  if (!package_id) {
    const err = new Error('Package is required.');
    err.statusCode = 400;
    throw err;
  }
  if (!event_date) {
    const err = new Error('Event date is required.');
    err.statusCode = 400;
    throw err;
  }
  const date = new Date(event_date);
  if (Number.isNaN(date.getTime())) {
    const err = new Error('Invalid event date.');
    err.statusCode = 400;
    throw err;
  }

  const id = uuidv4();
  const eventDate = date.toISOString().slice(0, 10);
  await pool.execute(
    `INSERT INTO bookings (id, user_id, name, email, phone, package_id, event_date, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
    [
      id,
      req.user.id,
      name.trim(),
      req.user.email,
      phone ? phone.trim() : null,
      package_id,
      eventDate,
    ]
  );
  const [rows] = await pool.execute(
    'SELECT id, user_id, name, email, phone, package_id, event_date, status, created_at FROM bookings WHERE id = ?',
    [id]
  );
  res.status(201).json({ success: true, data: rows[0] });
};

export const myBookings = async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT b.id, b.user_id, b.name, b.email, b.phone, b.package_id, b.event_date, b.status, b.created_at,
            p.name AS package_name, p.price AS package_price
     FROM bookings b
     LEFT JOIN packages p ON p.id = b.package_id
     WHERE b.user_id = ?
     ORDER BY b.created_at DESC`,
    [req.user.id]
  );
  res.status(200).json({ success: true, data: rows });
};

export const list = async (req, res) => {
  const { status } = req.query;
  let query = `
    SELECT b.id, b.user_id, b.name, b.email, b.phone, b.package_id, b.event_date, b.status, b.created_at,
           p.name AS package_name
    FROM bookings b
    LEFT JOIN packages p ON p.id = b.package_id
    ORDER BY b.created_at DESC
  `;
  const params = [];
  if (status && ['pending', 'approved', 'rejected'].includes(status)) {
    query = `
      SELECT b.id, b.user_id, b.name, b.email, b.phone, b.package_id, b.event_date, b.status, b.created_at,
             p.name AS package_name
      FROM bookings b
      LEFT JOIN packages p ON p.id = b.package_id
      WHERE b.status = ?
      ORDER BY b.created_at DESC
    `;
    params.push(status);
  }
  const [rows] = await pool.execute(query, params);
  res.status(200).json({ success: true, data: rows });
};

export const getOne = async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.execute(
    `SELECT b.id, b.user_id, b.name, b.email, b.phone, b.package_id, b.event_date, b.status, b.created_at,
            p.name AS package_name, p.price AS package_price
     FROM bookings b
     LEFT JOIN packages p ON p.id = b.package_id
     WHERE b.id = ?`,
    [id]
  );
  const row = rows[0];
  if (!row) {
    const err = new Error('Booking not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, data: row });
};

export const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  if (!['pending', 'approved', 'rejected'].includes(status)) {
    const err = new Error('status must be pending, approved, or rejected.');
    err.statusCode = 400;
    throw err;
  }
  await pool.execute('UPDATE bookings SET status = ? WHERE id = ?', [status, id]);
  const [rows] = await pool.execute(
    'SELECT id, user_id, name, email, phone, package_id, event_date, status, created_at FROM bookings WHERE id = ?',
    [id]
  );
  const row = rows[0];
  if (!row) {
    const err = new Error('Booking not found.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, data: row });
};

export const cancelOwn = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  const [result] = await pool.execute(
    "DELETE FROM bookings WHERE id = ? AND user_id = ? AND status = 'pending'",
    [id, userId]
  );
  if (result.affectedRows === 0) {
    const err = new Error('Booking not found or cannot be cancelled.');
    err.statusCode = 404;
    throw err;
  }
  res.status(200).json({ success: true, message: 'Booking cancelled.' });
};
