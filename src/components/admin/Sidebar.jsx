import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUsers,
  FaShoppingCart,
  FaCreditCard,
  FaCog
} from 'react-icons/fa';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <FaTachometerAlt />
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: <FaUsers />
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: <FaShoppingCart />
    },
    {
      name: "Payments",
      path: "/admin/payments",
      icon: <FaCreditCard />
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: <FaCog />
    }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          bg-slate-900 text-white z-50 transition-all duration-300

          fixed top-0 left-0 h-screen w-64
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}

          md:relative md:translate-x-0
          ${sidebarOpen ? 'md:w-64' : 'md:w-0 md:overflow-hidden'}
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold tracking-wide">
            Admin Panel
          </h1>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">

          {menus.map((menu, index) => (
            <Link
              key={index}
              to={menu.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-200

                ${
                  location.pathname === menu.path
                    ? 'bg-blue-600'
                    : 'hover:bg-slate-800'
                }
              `}
            >
              <span className="text-lg">{menu.icon}</span>
              <span>{menu.name}</span>
            </Link>
          ))}

        </nav>

      </aside>
    </>
  );
}