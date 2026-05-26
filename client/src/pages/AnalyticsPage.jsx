import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import BarChartCard from "../components/charts/BarChartCard";
import LineChartCard from "../components/charts/LineChartCard";
import Loader from "../components/common/Loader";

const AnalyticsPage = () => {
  const [sales, setSales] = useState(null);
  const [revenue, setRevenue] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [salesRes, revenueRes] = await Promise.all([
          api.get("/analytics/sales"),
          api.get("/analytics/revenue")
        ]);
        setSales(salesRes.data);
        setRevenue(revenueRes.data);
      } catch (error) {
        toast.error("Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <Loader text="Loading analytics..." />;

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <LineChartCard title="Monthly Revenue" dataSet={revenue.monthlyRevenue} label="Revenue" borderColor="#16a34a" backgroundColor="rgba(22, 163, 74, 0.15)" />
      <LineChartCard title="Daily Sales Report" dataSet={sales.daily} label="Daily Sales" borderColor="#f97316" backgroundColor="rgba(249, 115, 22, 0.15)" />
      <BarChartCard title="Best Selling Products" dataSet={revenue.bestSelling} label="Units Sold" valueKey="quantity" backgroundColor="#0ea5e9" />
      <BarChartCard title="Category Analytics" dataSet={revenue.categories} label="Products" valueKey="products" backgroundColor="#8b5cf6" />
    </div>
  );
};

export default AnalyticsPage;
