import { query } from "../config/db.js";

export const findUserByEmail = async (email) => {
  const result = await query(
    "select id, name, email, password_hash, role, created_at from users where email = $1",
    [email]
  );
  return result.rows[0];
};

export const createUser = async ({ name, email, passwordHash }) => {
  const result = await query(
    `insert into users (name, email, password_hash)
     values ($1, $2, $3)
     returning id, name, email, role, created_at`,
    [name, email, passwordHash]
  );
  return result.rows[0];
};
