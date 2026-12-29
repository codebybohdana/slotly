import pool from "../../db/index.js";

const findAllUsers = async () => {
  const result = await pool.query("SELECT id, email, created_at FROM users");

  return result.rows;
};

const findUserByEmail = async (email) => {
  const result = await pool.query("SELECT id FROM users WHERE email = $1", [
    email,
  ]);

  return result.rows[0];
};

const createUser = async (email, passwordHash) => {
  const result = await pool.query(
    "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at",
    [email, passwordHash]
  );

  return result.rows[0];
};

export { findAllUsers, findUserByEmail, createUser };
