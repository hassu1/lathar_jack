export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-4">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

        <nav className="flex flex-col space-y-3">
          <a href="/admin" className="hover:text-gray-300">Dashboard</a>
          <a href="/admin/products" className="hover:text-gray-300">Products</a>
          <a href="/admin/orders" className="hover:text-gray-300">Orders</a>
          <a href="/admin/users" className="hover:text-gray-300">Users</a>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-gray-100 p-8">
        {children}
      </main>
    </div>
  );
}
