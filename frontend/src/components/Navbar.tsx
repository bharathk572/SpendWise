import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    Menu,
    X,
    Wallet,
    CircleUserRound,
    LogOut,
} from "lucide-react";
import { useState } from "react";
import useAuth from "../hooks/useAuth";

function Navbar() {

    const navigate = useNavigate();
    const { logout } = useAuth();

    const [mobileOpen, setMobileOpen] = useState(false);

    const fullName =
        localStorage.getItem("fullName") ?? "User";

    const handleLogout = () => {

        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        logout();

        navigate("/login", {
            replace: true,
        });

    };

    const navClass = ({ isActive }: { isActive: boolean }) =>
        `px-4 py-2 rounded-xl transition-all duration-300 font-medium ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`;

    return (

        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/85 border-b border-slate-800">

            <div className="max-w-[1685px] mx-auto px-6">

                <div className="flex h-16 items-center justify-between">

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-3"
                    >

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600">

                            <Wallet className="text-white" size={22} />

                        </div>

                        <div>

                            <h1 className="text-xl font-bold text-white">

                                SpendWise

                            </h1>

                            <p className="text-xs text-slate-400">

                                Expense Manager

                            </p>

                        </div>

                    </Link>

                    <div className="hidden md:flex items-center gap-3">

                        <NavLink
                            to="/dashboard"
                            className={navClass}
                        >
                            Overview
                        </NavLink>

                        <NavLink
                            to="/expenses"
                            className={navClass}
                        >
                            Expenses
                        </NavLink>

                        <NavLink
                            to="/categories"
                            className={navClass}
                        >
                            Categories
                        </NavLink>

                    </div>

                    <div className="hidden md:flex items-center gap-4">

                        <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-2">

                            <CircleUserRound
                                size={22}
                                className="text-blue-400"
                            />

                            <div>

                                <p className="text-sm font-semibold text-white">

                                    {fullName}

                                </p>

                                <p className="text-xs text-slate-400">

                                    Welcome Back

                                </p>

                            </div>

                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 font-medium text-white transition hover:bg-red-600"
                        >

                            <LogOut size={18} />

                            Logout

                        </button>

                    </div>

                    <button
                        className="text-white md:hidden"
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

                    <div className="md:hidden space-y-3 border-t border-slate-800 py-4">

                        <NavLink
                            to="/dashboard"
                            className={navClass}
                            onClick={() =>
                                setMobileOpen(false)
                            }
                        >
                            Overview
                        </NavLink>

                        <NavLink
                            to="/expenses"
                            className={navClass}
                            onClick={() =>
                                setMobileOpen(false)
                            }
                        >
                            Expenses
                        </NavLink>

                        <NavLink
                            to="/categories"
                            className={navClass}
                            onClick={() =>
                                setMobileOpen(false)
                            }
                        >
                            Categories
                        </NavLink>

                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 py-3 font-medium text-white"
                        >

                            <LogOut size={18} />

                            Logout

                        </button>

                    </div>

                )}

            </div>

        </nav>

    );

}

export default Navbar;