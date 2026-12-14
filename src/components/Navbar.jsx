import { Link, useNavigate } from "react-router-dom";
import { LogOut, User, Brain } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/dashboard" className="navbar-logo">
          <Brain size={30} />
          <span>QuizMaster</span>
        </Link>
      </div>

      <div className="navbar-right">
        {user && (
          <>
            <Link to="/profile" className="navbar-profile">
              <div className="user-avatar">
                <User size={20} />
              </div>

              <span>{user.name}</span>
            </Link>

            <button
              onClick={handleLogout}
              className="logout-button"
            >
              <LogOut size={19} />
              <span>Logout</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;