import { findAllUsers } from "./users.repository.js";
import { registerUser } from "./users.service.js";
import { validateRegistration } from "./users.validation.js";

const getUsers = async (req, res) => {
  const users = await findAllUsers();

  res.json(users);
};

const register = async (req, res) => {
  const { error: validationError, value } = validateRegistration(req.body);

  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  try {
    const user = await registerUser(value.email, value.password);

    res.status(201).json(user);
  } catch (error) {
    if (error.status === 409) {
      return res.status(409).json({ message: error.message });
    }

    throw error;
  }
};

export { getUsers, register };