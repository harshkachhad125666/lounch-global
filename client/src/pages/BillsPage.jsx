import { Download, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/common/Loader";
import { formatCurrency } from "../utils/currency";
import { downloadInvoicePdf, printInvoice } from "../utils/invoice";

const BillsPage = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const { data } = await api.get("/billing/bills");
        setBills(data);
      } catch (error) {
        toast.error("Failed to load bills");
      } finally {
        setLoading(false);
      }
    };

    fetchBills();
  }, []);

  if (loading) return <Loader text="Loading bills..." />;

  return (
    <div className="card p-5">
      <h2 className="font-display text-2xl font-bold">Recent Bills</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Download or print generated invoices.</p>

      <div className="mt-6 space-y-4">
        {bills.map((bill) => (
          <div key={bill.id} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="font-semibold">{bill.bill_number}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {bill.customer_name} • {new Date(bill.created_at).toLocaleString()}
                </p>
                <p className="mt-2 text-sm font-medium">{formatCurrency(bill.grand_total)}</p>
              </div>

              <div className="flex gap-2">
                <button type="button" className="btn-secondary flex items-center gap-2" onClick={() => downloadInvoicePdf(bill)}>
                  <Download size={16} />
                  PDF
                </button>
                <button type="button" className="btn-secondary flex items-center gap-2" onClick={() => printInvoice(bill)}>
                  <Printer size={16} />
                  Print
                </button>
              </div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {bill.items.map((item) => (
                <div key={item.id} className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">
                  <p className="font-semibold">{item.productName}</p>
                  <p>
                    Qty {item.quantity} • {formatCurrency(item.lineTotal)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BillsPage;
