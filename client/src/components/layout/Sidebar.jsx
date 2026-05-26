import { BarChart3, FileText, LayoutDashboard, Package, ReceiptIndianRupee } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/products", label: "Products", icon: Package },
  { to: "/billing", label: "Billing", icon: ReceiptIndianRupee },
  { to: "/bills", label: "Bills", icon: FileText },
  { to: "/analytics", label: "Analytics", icon: BarChart3 }
];

const Sidebar = () => {
  return (
    <aside className="card sticky top-0 hidden h-screen rounded-none border-r lg:block">
      <div className="flex h-full flex-col px-6 py-8">
        <div>
          <p className="font-display text-2xl font-bold text-brand-600">RetailFlow</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Inventory & billing for small retailers</p>
        </div>

        <nav className="mt-10 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-brand-600 text-white"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  }`
                }
              >
                <Icon size={18} />
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl bg-slate-900 px-5 py-5 text-white">
          <p className="font-semibold">Low stock alerts</p>
          <p className="mt-2 text-sm text-slate-300">Track fast-moving products and create invoices in one place.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
