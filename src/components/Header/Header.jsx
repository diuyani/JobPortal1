import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [active, setActive] = useState("Home");
  const activeclass = "text-heading underline underline-offset-4";
  const inactiveclass = "text-heading hover:underline";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "My Jobs", path: "/myjobs" },
    { name: "Post a Job", path: "/post-job" },
    { name: "Features", path: "/features" },
  ];

  return (
    <>
      <header className="sticky  w-full z-20 top-0 start-0">
        <nav className="bg-neutral-primary">
          <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
            <Link
              href="https://flowbite.com"
              className="flex items-center space-x-3 rtl:space-x-reverse"
            >
              <img
                src="https://flowbite.com/docs/images/logo.svg"
                className="h-7"
                alt="Flowbite Logo"
              />
              <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
                JobPortal
              </span>
            </Link>
            <div className="flex items-center space-x-6 rtl:space-x-reverse">
              <Link className="text-sm font-medium text-fg-brand hover:underline">
                Dark mode
              </Link>
              <Link
                to="/login"
                className="text-sm font-medium text-fg-brand hover:underline underline-offset-8"
              >
                Login
              </Link>
            </div>
          </div>
        </nav>
        <nav className="bg-neutral-secondary-soft border-y border-default border-default">
          <div className="max-w-screen-xl px-4 py-3 mx-auto">
            <div className="flex items-center">
              <ul className="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className={
                        active === link.name ? activeclass : inactiveclass
                      }
                      onClick={() => setActive(link.name)}
                      aria-current="page"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
