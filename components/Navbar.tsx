import React from "react";
import { NAV_ITEMS } from "@/constants";

const Navbar = () => {
  return (
    <header>
      <nav className=" top-0 left-0 w-full h-16 bg-black z-50 flex items-center justify-between px-6 py-4">
        <img src="/logo.svg" alt="Apple logo" />

        <ul className="hidden md:flex gap-8">
          {NAV_ITEMS.map(({ label }) => (
            <li key={label}>
              <a href={`/${label.toLowerCase()}`}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="flex gap-4">
          <button>
            <img src="/search.svg" alt="Search" />
          </button>

          <button>
            <img src="/cart.svg" alt="Cart" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
