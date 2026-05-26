import { query } from "../config/db.js";

export const getSummaryAnalytics = async () => {
  const [productCount, revenue, salesCount, lowStock, recentBills] = await Promise.all([
    query("select count(*)::int as total from products"),
    query("select coalesce(sum(grand_total), 0)::numeric(12,2) as total from bills"),
    query("select count(*)::int as total from bills"),
    query("select * from low_stock_products limit 10"),
    query("select id, bill_number, customer_name, grand_total, created_at from bills order by created_at desc limit 5")
  ]);

  return {
    totalProducts: productCount.rows[0].total,
    totalRevenue: Number(revenue.rows[0].total),
    totalSales: salesCount.rows[0].total,
    lowStock: lowStock.rows,
    recentBills: recentBills.rows
  };
};

export const getSalesAnalytics = async () => {
  const [monthly, daily] = await Promise.all([
    query(
      `select
        to_char(date_trunc('month', created_at), 'Mon YYYY') as label,
        count(*)::int as sales
       from bills
       group by 1
       order by min(date_trunc('month', created_at))`
    ),
    query(
      `select
        to_char(date_trunc('day', created_at), 'DD Mon') as label,
        count(*)::int as sales
       from bills
       where created_at >= now() - interval '7 days'
       group by 1
       order by min(date_trunc('day', created_at))`
    )
  ]);

  return {
    monthly: monthly.rows,
    daily: daily.rows
  };
};

export const getRevenueAnalytics = async () => {
  const [monthlyRevenue, bestSelling, categories] = await Promise.all([
    query(
      `select
        to_char(date_trunc('month', created_at), 'Mon YYYY') as label,
        coalesce(sum(grand_total), 0)::numeric(12,2) as revenue
       from bills
       group by 1
       order by min(date_trunc('month', created_at))`
    ),
    query(
      `select
        product_name as label,
        sum(quantity)::int as quantity
       from bill_items
       group by product_name
       order by quantity desc
       limit 5`
    ),
    query(
      `select
        coalesce(c.name, 'Uncategorized') as label,
        count(p.id)::int as products
       from products p
       left join categories c on c.id = p.category_id
       group by coalesce(c.name, 'Uncategorized')
       order by products desc`
    )
  ]);

  return {
    monthlyRevenue: monthlyRevenue.rows.map((row) => ({ ...row, revenue: Number(row.revenue) })),
    bestSelling: bestSelling.rows,
    categories: categories.rows
  };
};
