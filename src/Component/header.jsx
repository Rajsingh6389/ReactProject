import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import LogoutBtn from "./logOutbtn";

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Home", slug: "/" },
    { name: "Login", slug: "/login", showIfLoggedOut: true },
    { name: "Signup", slug: "/SignUp", showIfLoggedOut: true },
    { name: "CreatePost", slug: "/CreatePost", showIfLoggedOut: false }
  ];

  const visibleNavItems = navItems.filter(
    (item) => (authStatus ? !item.showIfLoggedOut : item.showIfLoggedOut !== false)
  );

  return (
    <header className="bg-blue-800 shadow">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center px-4 h-16">
        <Link to="/" className="font-bold text-white hover:text-green-400 text-xl">
          MiniSocialMedia
        </Link>

        <nav className="hidden md:flex gap-4 items-center">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.slug}
              className={({ isActive }) =>
                `px-4 py-2 rounded-md transition ${
                  isActive
                    ? "bg-teal-600 text-white"
                    : "text-white hover:text-blue-400"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {authStatus && <LogoutBtn />}
        </nav>

        <div className="md:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden flex flex-col gap-2 mt-2 px-4 pb-4 bg-white shadow">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.slug}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-4 py-2 rounded-md transition ${
                  isActive
                    ? "bg-teal-600 text-white"
                    : "text-gray-500 hover:text-gray-700"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          {authStatus && <LogoutBtn />}
        </div>
      )}
    </header>
  );
}

export default Header;
