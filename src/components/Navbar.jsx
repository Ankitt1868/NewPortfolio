import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "contact",
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // ScrollSpy (only on home page)
    useEffect(() => {
        if (location.pathname !== "/") return;

        const handleScroll = () => {
            const scrollPos = window.scrollY + 150;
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

    const linkClass = (id) =>
        `relative text-sm font-medium px-4 py-1 transition ${active === id
            ? "text-red-700"
            : "text-gray-700 hover:text-red-600"
        }`;

    return (
        <nav
            className={`fixed top-0 left-0 w-full bg-red-50 border-b z-50 transition-shadow ${scrolled ? "shadow-sm" : ""
                }`}
        >
            <div className="w-full  px-4 sm:px-6 md:px-8 h-16 flex items-center justify-between">

                {/* LOGO */}
                <HashLink
                    smooth
                    to="/#home"
                    className="flex items-center gap-3"
                >
                    {/* Logo */}
                    <div className="w-11 ml-4 h-11 rounded-lg bg-pink-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
                        AT
                    </div>

                    {/* Text */}
                    <div className="flex flex-col leading-tight text-left">
                        <span className="text-lg font-bold text-gray-900">
                            Ankit Tiwari
                        </span>
                        <span className="text-sm text-gray-600">
                            AI Portfolio
                        </span>
                    </div>
                </HashLink>



                {/* MOBILE BUTTON */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
                >
                    <svg
                        className="w-5 h-5 text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>

                {/* MENU */}
                <div className={`w-full md:w-auto ${open ? "block" : "hidden"} md:block`}>
                    <ul className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 mt-4 md:mt-0 bg-red-50 md:bg-transparent p-3 md:p-0 rounded-lg md:rounded-none border md:border-0">

                        {sections.slice(0, -1).map((id) => (
                            <li key={id}>
                                <HashLink
                                    smooth
                                    to={`/#${id}`}
                                    onClick={() => {
                                        setActive(id);
                                        setOpen(false);
                                    }}
                                    className={linkClass(id)}
                                >
                                    {id.charAt(0).toUpperCase() + id.slice(1)}
                                    {active === id && (
                                        <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-pink-600 rounded" />
                                    )}
                                </HashLink>
                            </li>
                        ))}

                        {/* ANALYTICS PAGE */}
                        <li>
                            <Link
                                to="/analytics"
                                onClick={() => {
                                    setActive("");
                                    setOpen(false);
                                }}
                                className={`relative text-sm font-medium px-4 py-1 transition ${location.pathname === "/analytics"
                                    ? "text-pink-600"
                                    : "text-gray-700 hover:text-pink-600"
                                    }`}
                            >
                                Analytics
                                {location.pathname === "/analytics" && (
                                    <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-pink-600 rounded" />
                                )}
                            </Link>
                        </li>

                        {/* CTA */}
                        <li>
                            <HashLink
                                smooth
                                to="/#contact"
                                onClick={() => {
                                    setActive("contact");
                                    setOpen(false);
                                }}
                                className={`block text-center text-sm font-medium py-2 px-4 rounded-md transition ${active === "contact"
                                    ? "bg-pink-700 text-white"
                                    : "bg-pink-600 text-white hover:bg-pink-700"
                                    }`}
                            >
                                Contact
                            </HashLink>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
