import { BarChart3, FileText, LayoutDashboard, Package, ReceiptIndianRupee } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/products", label: "Products", icon: Package },
  { to: "/billing", label: "Billing", icon: ReceiptIndianRupee },
  { to: "/bills", label: "Bills", icon: FileText },
  { to: "/analytics", label: "Analytics", icon: BarChart3 }
];

const MobileNav = () => {
  return (
    <div className="card mb-4 grid grid-cols-3 gap-2 p-3 lg:hidden">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center rounded-xl px-3 py-3 text-center text-xs font-semibold transition ${
                isActive
                  ? "bg-brand-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              }`
            }
          >
            <Icon size={16} />
            <span className="mt-1">{link.label}</span>
          </NavLink>
        );
      })}
    </div>
  );
};

export default MobileNav;
