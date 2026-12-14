import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Layers,
  Trophy,
  User,
  X,
} from "lucide-react";

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Categories",
      path: "/categories",
      icon: Layers,
    },
    {
      name: "My Results",
      path: "/result",
      icon: Trophy,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        ></div>
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <h2>QuizMaster</h2>

          <button
            className="sidebar-close"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`sidebar-link ${
                  isActive ? "active" : ""
                }`}
                onClick={onClose}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <p>QuizMaster</p>
          <span>Learn • Practice • Improve</span>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;