import { query } from "../config/db.js";

export const getCategories = async () => {
  const result = await query("select * from categories order by name asc");
  return result.rows;
};

export const createCategory = async ({ name, description }) => {
  const result = await query(
    `insert into categories (name, description)
     values ($1, $2)
     on conflict (name) do update set description = excluded.description
     returning *`,
    [name, description]
  );
  return result.rows[0];
};
