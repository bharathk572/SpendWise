import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Receipt, Tags, LogOut } from "lucide-react";
import useAuth from "../hooks/useAuth";
import Brand from "./Brand";
export default function Navbar() {
  const { logout } = useAuth(),
    navigate = useNavigate(),
    name = localStorage.getItem("fullName") || "User";
  return (
    <header>
      <div className="bar">
        <Brand />
        <nav>
          <NavLink to="/dashboard">
            <LayoutDashboard />
            Overview
          </NavLink>
          <NavLink to="/expenses">
            <Receipt />
            Expenses
          </NavLink>
          <NavLink to="/categories">
            <Tags />
            Categories
          </NavLink>
        </nav>
        <div className="profile">
          <b>{name[0].toUpperCase()}</b>
          <span>{name}</span>
          <button
            title="Sign out"
            aria-label="Sign out"
            onClick={() => {
              localStorage.removeItem("fullName");
              localStorage.removeItem("email");
              logout();
              navigate("/login", { replace: true });
            }}
          >
            <LogOut size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}
