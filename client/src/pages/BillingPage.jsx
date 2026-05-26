import { Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/common/Loader";
import { formatCurrency } from "../utils/currency";
import { downloadInvoicePdf } from "../utils/invoice";

const BillingPage = () => {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [gstRate, setGstRate] = useState(18);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products", { params: { page: 1, limit: 100 } });
        setProducts(data.items);
      } catch (error) {
        toast.error("Failed to load products for billing");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0),
    [cart]
  );
  const gstAmount = (subtotal * Number(gstRate || 0)) / 100;
  const grandTotal = subtotal + gstAmount;

  const addToCart = () => {
    const product = products.find((item) => item.id === selectedProductId);
    if (!product) return;

    const exists = cart.find((item) => item.productId === product.id);
    if (exists) {
      setCart((current) =>
        current.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart((current) => [
        ...current,
        {
          productId: product.id,
          productName: product.name,
          quantity: 1,
          price: Number(product.price),
          available: product.quantity
        }
      ]);
    }
  };

  const updateQuantity = (productId, nextQuantity) => {
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId
            ? {
                ...item,
                quantity: Math.max(1, Math.min(item.available, Number(nextQuantity)))
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
  };

  const handleCheckout = async () => {
    if (!customerName || cart.length === 0) {
      toast.error("Customer name and bill items are required");
      return;
    }

    try {
      const payload = {
        customerName,
        gstRate,
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity
        }))
      };

      const { data } = await api.post("/billing/bill", payload);
      toast.success("Invoice generated successfully");
      downloadInvoicePdf(data);
      setCart([]);
      setCustomerName("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Billing failed");
    }
  };

  if (loading) return <Loader text="Loading billing page..." />;

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="card p-5">
        <h2 className="font-display text-2xl font-bold">Billing & Invoice</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add products to cart and generate GST invoices.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto]">
          <select className="input" value={selectedProductId} onChange={(event) => setSelectedProductId(event.target.value)}>
            <option value="">Select product</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} - Qty {product.quantity}
              </option>
            ))}
          </select>
          <button type="button" className="btn-primary flex items-center justify-center gap-2" onClick={addToCart}>
            <Plus size={16} />
            Add
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {cart.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-300">
              Your cart is empty. Start by adding a product.
            </p>
          ) : (
            cart.map((item) => (
              <div key={item.productId} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold">{item.productName}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{formatCurrency(item.price)} each</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      className="input w-24"
                      type="number"
                      min="1"
                      max={item.available}
                      value={item.quantity}
                      onChange={(event) => updateQuantity(item.productId, event.target.value)}
                    />
                    <button type="button" className="btn-secondary" onClick={() => removeItem(item.productId)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-display text-xl font-bold">Invoice Summary</h3>
        <div className="mt-5 space-y-4">
          <input className="input" placeholder="Customer name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} />
          <input className="input" type="number" min="0" placeholder="GST %" value={gstRate} onChange={(event) => setGstRate(event.target.value)} />

          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <div className="flex justify-between py-2 text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between py-2 text-sm">
              <span>GST</span>
              <span>{formatCurrency(gstAmount)}</span>
            </div>
            <div className="flex justify-between py-2 text-lg font-bold">
              <span>Grand Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>

          <button type="button" className="btn-primary w-full" onClick={handleCheckout}>
            Generate Invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;
