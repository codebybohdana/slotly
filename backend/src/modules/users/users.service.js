import bcrypt from "bcrypt";

import { findUserByEmail, createUser } from "./users.repository.js";

const SALT_ROUNDS = 10;

const registerUser = async (email, password) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    const error = new Error("Email already in use");
    error.status = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  return createUser(email, passwordHash);
};

export { registerUser };
