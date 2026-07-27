import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    Menu,
    X,
    Wallet,
    CircleUserRound,
} from "lucide-react";
import { useState } from "react";
import useAuth from "../hooks/useAuth";

function Navbar() {

    const navigate = useNavigate();

    const { logout } = useAuth();

    const [mobileOpen, setMobileOpen] = useState(false);

    const fullName =
        localStorage.getItem("fullName") ??
        "User";

    const handleLogout = () => {

        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        logout();

        navigate("/login", {
            replace: true,
        });

    };

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `transition-colors ${
            isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-700 hover:text-blue-600"
        }`;

    return (

        <nav className="bg-white shadow sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex items-center justify-between h-16">

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-2"
                    >

                        <Wallet
                            size={28}
                            className="text-blue-600"
                        />

                        <span className="text-2xl font-bold text-blue-600">
                            SpendWise
                        </span>

                    </Link>

                    <div className="hidden md:flex items-center gap-8">

                        <NavLink
                            to="/dashboard"
                            className={navLinkClass}
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/expenses"
                            className={navLinkClass}
                        >
                            Expenses
                        </NavLink>

                        <NavLink
                            to="/categories"
                            className={navLinkClass}
                        >
                            Categories
                        </NavLink>

                    </div>

                    <div className="hidden md:flex items-center gap-5">

                        <div className="flex items-center gap-2">

                            <CircleUserRound
                                size={20}
                                className="text-gray-600"
                            />

                            <span className="text-sm font-medium text-gray-700">

                                {fullName}

                            </span>

                        </div>

                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                        >
                            Logout
                        </button>

                    </div>

                    <button
                        className="md:hidden"
                        onClick={() =>
                            setMobileOpen(!mobileOpen)
                        }
                    >

                        {mobileOpen
                            ? <X size={28} />
                            : <Menu size={28} />}

                    </button>

                </div>

                {mobileOpen && (

                    <div className="md:hidden border-t py-4 flex flex-col gap-4">

                        <NavLink
                            to="/dashboard"
                            className={navLinkClass}
                            onClick={() =>
                                setMobileOpen(false)
                            }
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/expenses"
                            className={navLinkClass}
                            onClick={() =>
                                setMobileOpen(false)
                            }
                        >
                            Expenses
                        </NavLink>

                        <NavLink
                            to="/categories"
                            className={navLinkClass}
                            onClick={() =>
                                setMobileOpen(false)
                            }
                        >
                            Categories
                        </NavLink>

                        <div className="border-t pt-4">

                            <div className="flex items-center gap-2 mb-3">

                                <CircleUserRound
                                    size={20}
                                    className="text-gray-600"
                                />

                                <span className="text-sm font-medium text-gray-700">

                                    {fullName}

                                </span>

                            </div>

                            <button
                                onClick={handleLogout}
                                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
                            >
                                Logout
                            </button>

                        </div>

                    </div>

                )}

            </div>

        </nav>

    );

}

export default Navbar;