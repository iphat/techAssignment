import { useState } from "react";
import { Link, NavLink } from "react-router";
import Logout from "../features/auth/pages/Logout";

const NAV_LINKS = [
    { label: "All Leads", to: "/api/lead/allLeads" },
    { label: "Create Lead", to: "/api/lead/newLead" },
    { label: "Login / Register", to: "/" },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const linkStyle = ({ isActive }) =>
        `block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
            ? "bg-blue-600 text-white shadow-md shadow-blue-200"
            : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
        }`;

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <nav className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">

                <Link
                    to="/dashboard"
                    className="flex items-center gap-2 text-xl font-bold text-blue-700"
                >
                    <span className="bg-blue-600 text-white w-9 h-9 rounded-lg flex items-center justify-center">
                        L
                    </span>
                    LeadManager
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-2">
                    {NAV_LINKS.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={linkStyle}
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <div className="px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition">
                        <Logout />
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? (
                        <span className="text-2xl">✕</span>
                    ) : (
                        <span className="text-2xl">☰</span>
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-5 py-4 space-y-2 shadow-lg">
                    {NAV_LINKS.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setMenuOpen(false)}
                            className={linkStyle}
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <div
                        onClick={() => setMenuOpen(false)}
                        className="px-4 py-2 rounded-lg bg-red-50 text-red-600"
                    >
                        <Logout />
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
