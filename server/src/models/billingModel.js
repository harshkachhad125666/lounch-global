import { query, pool } from "../config/db.js";

export const getBills = async () => {
  const result = await query(
    `select
      b.*,
      coalesce(
        json_agg(
          json_build_object(
            'id', bi.id,
            'productId', bi.product_id,
            'productName', bi.product_name,
            'quantity', bi.quantity,
            'price', bi.price,
            'lineTotal', bi.line_total
          )
        ) filter (where bi.id is not null),
        '[]'
      ) as items
    from bills b
    left join bill_items bi on bi.bill_id = b.id
    group by b.id
    order by b.created_at desc
    limit 50`
  );

  return result.rows;
};

export const createBillWithItems = async ({ customerName, gstRate, items, userId }) => {
  const client = await pool.connect();

  try {
    await client.query("begin");

    const productIds = items.map((item) => item.productId);
    const productsResult = await client.query(
      "select id, name, price, quantity from products where id = any($1::uuid[])",
      [productIds]
    );

    const productsMap = new Map(productsResult.rows.map((row) => [row.id, row]));
    let subtotal = 0;
    const computedItems = [];

    for (const item of items) {
      const product = productsMap.get(item.productId);

      if (!product) {
        throw new Error("One or more selected products do not exist");
      }

      if (product.quantity < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      const lineTotal = Number(product.price) * Number(item.quantity);
      subtotal += lineTotal;

      computedItems.push({
        productId: product.id,
        productName: product.name,
        quantity: Number(item.quantity),
        price: Number(product.price),
        lineTotal
      });
    }

    const gst = (subtotal * Number(gstRate || 0)) / 100;
    const grandTotal = subtotal + gst;
    const billNumber = `INV-${Date.now()}`;

    const billResult = await client.query(
      `insert into bills (bill_number, customer_name, subtotal, gst, grand_total, item_count, created_by)
       values ($1, $2, $3, $4, $5, $6, $7)
       returning *`,
      [billNumber, customerName, subtotal, gst, grandTotal, computedItems.length, userId]
    );

    const bill = billResult.rows[0];

    for (const item of computedItems) {
      await client.query(
        `insert into bill_items (bill_id, product_id, product_name, quantity, price, line_total)
         values ($1, $2, $3, $4, $5, $6)`,
        [bill.id, item.productId, item.productName, item.quantity, item.price, item.lineTotal]
      );

      await client.query(
        "update products set quantity = quantity - $1 where id = $2",
        [item.quantity, item.productId]
      );
    }

    await client.query("commit");

    return {
      ...bill,
      items: computedItems
    };
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
};
