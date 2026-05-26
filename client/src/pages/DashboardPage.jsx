import { useEffect, useState } from "react";
import api from "../api/axios";
import Loader from "../components/common/Loader";
import StatCard from "../components/common/StatCard";
import LineChartCard from "../components/charts/LineChartCard";
import { formatCurrency } from "../utils/currency";

const DashboardPage = () => {
  const [summary, setSummary] = useState(null);
  const [sales, setSales] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [summaryRes, salesRes] = await Promise.all([
          api.get("/analytics/summary"),
          api.get("/analytics/sales")
        ]);

        setSummary(summaryRes.data);
        setSales(salesRes.data);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <Loader text="Preparing dashboard..." />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Products" value={summary.totalProducts} helper="Products currently listed" accent="bg-blue-500" />
        <StatCard title="Total Revenue" value={formatCurrency(summary.totalRevenue)} helper="Gross revenue from all bills" accent="bg-emerald-500" />
        <StatCard title="Total Sales" value={summary.totalSales} helper="Number of invoices created" accent="bg-amber-500" />
        <StatCard title="Low Stock Alerts" value={summary.lowStock.length} helper="Products below 5 quantity" accent="bg-rose-500" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <LineChartCard title="Monthly Sales" dataSet={sales.monthly} label="Sales" />

        <div className="card p-5">
          <h3 className="font-display text-lg font-semibold">Low Stock Alerts</h3>
          <div className="mt-4 space-y-3">
            {summary.lowStock.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">No low stock items right now.</p>
            ) : (
              summary.lowStock.map((item) => (
                <div key={item.id} className="rounded-xl bg-rose-50 p-3 dark:bg-rose-950/40">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.category || "Uncategorized"} • Qty {item.quantity}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-display text-lg font-semibold">Recent Bills</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="pb-3">Invoice</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {summary.recentBills.map((bill) => (
                <tr key={bill.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3">{bill.bill_number}</td>
                  <td className="py-3">{bill.customer_name}</td>
                  <td className="py-3">{formatCurrency(bill.grand_total)}</td>
                  <td className="py-3">{new Date(bill.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
