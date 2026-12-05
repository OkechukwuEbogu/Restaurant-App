// createAdmin.js - Creates the restaurant administrator account.

import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "./config/db.js";

async function createAdmin() {
  try {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("Admin email or password is missing from .env");
    }

    if (password.length < 8) {
      throw new Error("Admin password must be at least 8 characters.");
    }

    // Check whether this email already exists.
    const [existingUsers] = await pool.execute(
      "SELECT user_id FROM users WHERE email = ?",
      [email],
    );

    if (existingUsers.length > 0) {
      console.log("An account with this email already exists.");
      return;
    }

    // Hash the admin password.
    const passwordHash = await bcrypt.hash(password, 10);

    // Create the administrator account.
    await pool.execute(
      `INSERT INTO users (email, password_hash, role)
       VALUES (?, ?, ?)`,
      [email, passwordHash, "admin"],
    );

    console.log("Administrator account created successfully.");
  } catch (error) {
    console.error("Admin creation error:", error);
  } finally {
    await pool.end();
  }
}

createAdmin();
