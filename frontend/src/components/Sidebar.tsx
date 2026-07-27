import { LayoutDashboard, Receipt, Tags } from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar() {

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-blue-100"
        }`;

    return (
        <aside className="w-64 bg-white shadow h-full p-4">

            <nav className="space-y-2">

                <NavLink
                    to="/dashboard"
                    className={linkClass}
                >
                    <LayoutDashboard />
                    Dashboard
                </NavLink>

                <NavLink
                    to="/expenses"
                    className={linkClass}
                >
                    <Receipt />
                    Expenses
                </NavLink>

                <NavLink
                    to="/categories"
                    className={linkClass}
                >
                    <Tags />
                    Categories
                </NavLink>

            </nav>

        </aside>
    );
}

export default Sidebar;