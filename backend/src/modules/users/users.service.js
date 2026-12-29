import bcrypt from "bcrypt";

import { findUserByEmail, createUser } from "./users.repository.js";

const SALT_ROUNDS = 10;
const UNIQUE_VIOLATION = "23505";

const createEmailInUseError = () => {
  const error = new Error("Email already in use");
  error.status = 409;
  return error;
};

const registerUser = async (email, password) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw createEmailInUseError();
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    return await createUser(email, passwordHash);
  } catch (error) {
    if (error.code === UNIQUE_VIOLATION && error.constraint === "users_email_key") {
      throw createEmailInUseError();
    }

    throw error;
  }
};

export { registerUser };
