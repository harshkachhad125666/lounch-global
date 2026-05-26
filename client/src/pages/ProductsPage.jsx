import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/common/Loader";
import Modal from "../components/common/Modal";
import Pagination from "../components/common/Pagination";
import { exportProductsToExcel } from "../utils/exportProducts";
import { formatCurrency } from "../utils/currency";

const emptyForm = {
  name: "",
  categoryId: "",
  price: "",
  quantity: "",
  supplier: "",
  barcode: ""
};

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ search: "", category: "", lowStock: false });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [categoryForm, setCategoryForm] = useState({ name: "", description: "" });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        api.get("/products", {
          params: {
            page,
            limit: 8,
            search: filters.search,
            category: filters.category,
            lowStock: filters.lowStock
          }
        }),
        api.get("/categories")
      ]);

      setProducts(productsRes.data.items);
      setTotalPages(productsRes.data.totalPages || 1);
      setCategories(categoriesRes.data);
    } catch (error) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, filters.search, filters.category, filters.lowStock]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      categoryId: product.categoryId || "",
      price: product.price,
      quantity: product.quantity,
      supplier: product.supplier,
      barcode: product.barcode || ""
    });
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, form);
        toast.success("Product updated");
      } else {
        await api.post("/products", form);
        toast.success("Product created");
      }

      setModalOpen(false);
      setForm(emptyForm);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save product");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      toast.success("Product deleted");
      fetchData();
    } catch (error) {
      toast.error("Could not delete product");
    }
  };

  const handleCategorySubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post("/categories", categoryForm);
      toast.success("Category saved");
      setCategoryModalOpen(false);
      setCategoryForm({ name: "", description: "" });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save category");
    }
  };

  if (loading) return <Loader text="Loading products..." />;

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Inventory Management</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Add, edit, filter, and export product stock.</p>
          </div>

          <div className="flex flex-col gap-3 md:flex-row">
            <input
              className="input"
              placeholder="Search products"
              value={filters.search}
              onChange={(event) => {
                setPage(1);
                setFilters({ ...filters, search: event.target.value });
              }}
            />
            <select
              className="input"
              value={filters.category}
              onChange={(event) => {
                setPage(1);
                setFilters({ ...filters, category: event.target.value });
              }}
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            <button type="button" className="btn-secondary" onClick={() => setFilters({ ...filters, lowStock: !filters.lowStock })}>
              {filters.lowStock ? "Show All" : "Low Stock"}
            </button>
            <button type="button" className="btn-secondary" onClick={() => exportProductsToExcel(products)}>
              Export Excel
            </button>
            <button type="button" className="btn-secondary" onClick={() => setCategoryModalOpen(true)}>
              Add Category
            </button>
            <button type="button" className="btn-primary flex items-center gap-2" onClick={openCreateModal}>
              <Plus size={16} />
              Add Product
            </button>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Quantity</th>
                <th className="px-5 py-4">Supplier</th>
                <th className="px-5 py-4">Barcode</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="px-5 py-4 font-semibold">{product.name}</td>
                  <td className="px-5 py-4">{product.category || "Uncategorized"}</td>
                  <td className="px-5 py-4">{formatCurrency(product.price)}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.quantity < 5
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                      }`}
                    >
                      {product.quantity}
                    </span>
                  </td>
                  <td className="px-5 py-4">{product.supplier}</td>
                  <td className="px-5 py-4">{product.barcode || "-"}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button type="button" className="btn-secondary" onClick={() => openEditModal(product)}>
                        <Pencil size={16} />
                      </button>
                      <button type="button" className="btn-secondary" onClick={() => handleDelete(product.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 pb-5">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>

      <Modal open={modalOpen} title={editingId ? "Edit Product" : "Add Product"} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Product name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <select className="input" value={form.categoryId} onChange={(event) => setForm({ ...form, categoryId: event.target.value })}>
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <input className="input" type="number" min="0" step="0.01" placeholder="Price" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required />
          <input className="input" type="number" min="0" placeholder="Quantity" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} required />
          <input className="input" placeholder="Supplier" value={form.supplier} onChange={(event) => setForm({ ...form, supplier: event.target.value })} required />
          <input className="input" placeholder="Barcode (optional)" value={form.barcode} onChange={(event) => setForm({ ...form, barcode: event.target.value })} />
          <div className="md:col-span-2 flex justify-end">
            <button className="btn-primary" type="submit">
              {editingId ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={categoryModalOpen} title="Add Category" onClose={() => setCategoryModalOpen(false)}>
        <form onSubmit={handleCategorySubmit} className="space-y-4">
          <input
            className="input"
            placeholder="Category name"
            value={categoryForm.name}
            onChange={(event) => setCategoryForm({ ...categoryForm, name: event.target.value })}
            required
          />
          <textarea
            className="input min-h-28"
            placeholder="Description"
            value={categoryForm.description}
            onChange={(event) => setCategoryForm({ ...categoryForm, description: event.target.value })}
          />
          <div className="flex justify-end">
            <button className="btn-primary" type="submit">
              Save Category
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductsPage;
