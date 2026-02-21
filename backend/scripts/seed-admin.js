/**
 * One-time seed: create an admin user. Run from backend folder: node scripts/seed-admin.js
 * Uses env ADMIN_EMAIL and ADMIN_PASSWORD (default: admin@studio.com / admin123).
 */
import 'dotenv/config';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import pool from '../src/config/db.js';

const email = process.env.ADMIN_EMAIL || 'admin@studio.com';
const password = process.env.ADMIN_PASSWORD || 'admin123';

const hash = await bcrypt.hash(password, 10);
await pool.execute(`INSERT IGNORE INTO users (id, email, password, role) VALUES (?, ?, ?, 'admin')`, [
  uuidv4(),
  email,
  hash,
]);
console.log(`Admin ready: ${email} / ${password}`);
await pool.end();
process.exit(0);
