import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Sun, Moon } from "lucide-react";
import useTheme from "../hooks/useTheme";

const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "certifications",
    "contact",
];

function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { theme, setTheme } = useTheme();

    /* ================= Scroll Spy (Home only) ================= */
    useEffect(() => {
        if (location.pathname !== "/") return;

        const handleScroll = () => {
            const scrollPos = window.scrollY + 120;
            setScrolled(window.scrollY > 10);

            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && scrollPos >= el.offsetTop) {
                    setActive(sections[i]);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location.pathname]);

    /* ================= Route based active ================= */
    useEffect(() => {
        if (location.pathname === "/analytics") {
            setActive("analytics");
        }
    }, [location.pathname]);

    const linkClass = (id) =>
        `relative text-sm font-medium px-4 py-1 transition
    ${active === id
            ? "text-pink-600"
            : "text-gray-700 dark:text-gray-300 hover:text-pink-600"
        }`;

    return (
        <>
            {/* ================= NAVBAR ================= */}
            <nav
                className={`fixed top-0 left-0 w-full h-16
        bg-red-50 dark:bg-gray-900
        border-b border-red-100 dark:border-gray-800
        z-50 transition-shadow ${scrolled ? "shadow-sm" : ""}`}
            >
                <div className="w-full px-4 sm:px-6 md:px-8 h-full flex items-center justify-between">

                    {/* LOGO */}
                    <HashLink
                        smooth
                        to="/#home"
                        onClick={() => setActive("home")}
                        className="flex items-center gap-3"
                    >
                        <div className="w-11 h-11 rounded-lg bg-pink-600 text-white flex items-center justify-center font-bold text-lg">
                            AT
                        </div>
                        <div className="flex flex-col leading-tight">
                            <span className="text-lg font-bold text-gray-900 dark:text-white">
                                Ankit Tiwari
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                                AI Portfolio
                            </span>
                        </div>
                    </HashLink>

                    {/* MOBILE TOGGLE */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg
            hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        <svg
                            className="w-6 h-6 text-gray-700 dark:text-gray-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={
                                    open
                                        ? "M6 18L18 6M6 6l12 12"
                                        : "M4 6h16M4 12h16M4 18h16"
                                }
                            />
                        </svg>
                    </button>

                    {/* DESKTOP MENU */}
                    <ul className="hidden md:flex items-center gap-8">
                        {sections.slice(0, -1).map((id) => (
                            <li key={id}>
                                <HashLink
                                    smooth
                                    to={`/#${id}`}
                                    onClick={() => setActive(id)}
                                    className={linkClass(id)}
                                >
                                    {id.charAt(0).toUpperCase() + id.slice(1)}
                                    {active === id && (
                                        <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-pink-600 rounded" />
                                    )}
                                </HashLink>
                            </li>
                        ))}

                        {/* ANALYTICS */}
                        <li>
                            <Link
                                to="/analytics"
                                onClick={() => setActive("analytics")}
                                className={`relative text-sm font-medium px-4 py-1 transition
                ${active === "analytics"
                                        ? "text-pink-600"
                                        : "text-gray-700 dark:text-gray-300 hover:text-pink-600"
                                    }`}
                            >
                                Analytics
                                {active === "analytics" && (
                                    <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-pink-600 rounded" />
                                )}
                            </Link>
                        </li>

                        {/* THEME TOGGLE */}
                        <li>
                            <button
                                onClick={() =>
                                    setTheme(theme === "dark" ? "light" : "dark")
                                }
                                className="w-10 h-10 flex items-center justify-center rounded-lg
                bg-gray-100 hover:bg-gray-200
                dark:bg-gray-800 dark:hover:bg-gray-700 transition"
                            >
                                {theme === "dark" ? (
                                    <Sun className="w-5 h-5 text-yellow-400" />
                                ) : (
                                    <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                                )}
                            </button>
                        </li>

                        {/* CTA */}
                        <li>
                            <HashLink
                                smooth
                                to="/#contact"
                                onClick={() => setActive("contact")}
                                className="bg-pink-600 text-white px-4 py-2 rounded-md text-sm hover:bg-pink-700 transition"
                            >
                                Contact
                            </HashLink>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* MOBILE OVERLAY */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* MOBILE MENU */}
            <div
                className={`fixed top-16 left-0 w-full
        bg-red-50 dark:bg-gray-900
        z-50 md:hidden transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}`}
            >
                <ul className="flex flex-col gap-4 p-6 border-t border-gray-200 dark:border-gray-800">
                    {sections.slice(0, -1).map((id) => (
                        <li key={id}>
                            <HashLink
                                smooth
                                to={`/#${id}`}
                                onClick={() => {
                                    setActive(id);
                                    setOpen(false);
                                }}
                                className="block text-gray-700 dark:text-gray-300 font-medium"
                            >
                                {id.charAt(0).toUpperCase() + id.slice(1)}
                            </HashLink>
                        </li>
                    ))}

                    <li>
                        <Link
                            to="/analytics"
                            onClick={() => {
                                setActive("analytics");
                                setOpen(false);
                            }}
                            className="block text-gray-700 dark:text-gray-300 font-medium"
                        >
                            Analytics
                        </Link>
                    </li>

                    <li>
                        <HashLink
                            smooth
                            to="/#contact"
                            onClick={() => setOpen(false)}
                            className="block text-center bg-pink-600 text-white py-2 rounded-md font-medium"
                        >
                            Contact
                        </HashLink>
                    </li>

                    {/* MOBILE THEME TOGGLE */}
                    <button
                        onClick={() =>
                            setTheme(theme === "dark" ? "light" : "dark")
                        }
                        className="w-10 h-10 flex items-center justify-center rounded-lg
            bg-gray-100 hover:bg-gray-200
            dark:bg-gray-800 dark:hover:bg-gray-700 transition"
                    >
                        {theme === "dark" ? (
                            <Sun className="w-5 h-5 text-yellow-400" />
                        ) : (
                            <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        )}
                    </button>
                </ul>
            </div>
        </>
    );
}

export default Navbar;
