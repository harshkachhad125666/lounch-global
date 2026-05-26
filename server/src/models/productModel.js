import { query } from "../config/db.js";

export const getProducts = async ({ page, limit, search, category, lowStock }) => {
  const offset = (page - 1) * limit;
  const filters = [];
  const values = [];

  if (search) {
    values.push(`%${search}%`);
    filters.push(`(p.name ilike $${values.length} or p.supplier ilike $${values.length} or coalesce(p.barcode, '') ilike $${values.length})`);
  }

  if (category) {
    values.push(category);
    filters.push(`c.name = $${values.length}`);
  }

  if (lowStock === "true") {
    filters.push("p.quantity < 5");
  }

  const whereClause = filters.length ? `where ${filters.join(" and ")}` : "";

  const countResult = await query(
    `select count(*)::int as total
     from products p
     left join categories c on c.id = p.category_id
     ${whereClause}`,
    values
  );

  values.push(limit);
  values.push(offset);

  const dataResult = await query(
    `select
      p.id,
      p.name,
      p.price,
      p.quantity,
      p.supplier,
      p.barcode,
      p.created_at,
      p.category_id as "categoryId",
      c.name as category
    from products p
    left join categories c on c.id = p.category_id
    ${whereClause}
    order by p.created_at desc
    limit $${values.length - 1} offset $${values.length}`,
    values
  );

  return {
    total: countResult.rows[0].total,
    items: dataResult.rows
  };
};

export const getProductById = async (id) => {
  const result = await query("select * from products where id = $1", [id]);
  return result.rows[0];
};

export const createProduct = async ({ name, categoryId, price, quantity, supplier, barcode }) => {
  const result = await query(
    `insert into products (name, category_id, price, quantity, supplier, barcode)
     values ($1, $2, $3, $4, $5, $6)
     returning *`,
    [name, categoryId || null, price, quantity, supplier, barcode || null]
  );
  return result.rows[0];
};

export const updateProduct = async (id, { name, categoryId, price, quantity, supplier, barcode }) => {
  const result = await query(
    `update products
     set name = $1,
         category_id = $2,
         price = $3,
         quantity = $4,
         supplier = $5,
         barcode = $6
     where id = $7
     returning *`,
    [name, categoryId || null, price, quantity, supplier, barcode || null, id]
  );
  return result.rows[0];
};

export const deleteProduct = async (id) => {
  await query("delete from products where id = $1", [id]);
};
