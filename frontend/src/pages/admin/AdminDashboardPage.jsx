import { Link } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";

const AdminDashboardPage = () => {
  return (
    <AdminLayout
      title="Admin Dashboard"
      subtitle="Manage products, orders, and users."
      stats={[
        { label: "Products", value: "Manage" },
        { label: "Orders", value: "Track" },
        { label: "Users", value: "Control Roles" },
        { label: "Payments", value: "Stripe Status" }
      ]}
    >
      <div>
        <div className="card">
          <h2 className="text-2xl font-bold">Operations</h2>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Access operational panels below.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/admin/products">
            <button className="btn-primary">Manage Products</button>
          </Link>
          <Link to="/admin/orders">
            <button className="btn-primary">Manage Orders</button>
          </Link>
          <Link to="/admin/users">
            <button className="btn-primary">Manage Users</button>
          </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;
