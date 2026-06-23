import React from "react";
import { Link, NavLink } from "react-router-dom";
export default function Header() {
  return (
    <header className="shadow sticky z-50 top-0">
      <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
          <Link to="/" className="flex items-center">
            <img
              src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
              className="mr-3 h-12"
              alt="Logo"
            />
          </Link>

          <div className="flex items-center lg:order-2">
            <Link
              to="#"
              className="text-gray-800 hover:bg-gray-50 focus:ring-4  focus-ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
            >
              Log in
            </Link>

            <Link
              to="#"
              className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
            >
              Get started
            </Link>
          </div>

          <div
            className="hidden justify-between items-center w-full lg:flex lg:w-auto
           lg:order-1 "
            id="mobile-menu-2"
          >
            <ul className="flex flex-col lg:flex-row flex-col mt-4 font-medium  lg:space-x-8 lg:mt-0">
              <li>
                <NavLink
                  to="/home"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 hover:bg-gray-50 
                  lg:border-0 hover:text-orange-700 lg:p-0 ${isActive ? "text-orange-300" : "text-gray-700"}`
                  } // we have wriiten this in brackets and curlly braces because we can inject a variable
                  // like isActive it tell that user is active in this page and changes the color of text of home when its active to that page
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 hover:bg-gray-50 
                  lg:border-0 hover:text-orange-700 lg:p-0 ${isActive ? "text-orange-300" : "text-gray-700"}`
                  }
                >
                  About
                </NavLink>
              </li>

              <li>
                <NavLink
                to="/contact"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 hover:bg-gray-50 
                  lg:border-0 hover:text-orange-700 lg:p-0 ${isActive ? "text-orange-300" : "text-gray-700"}`
                  }
                >
                  Contact Us
                </NavLink>
              </li>

              <li>
                <NavLink
                to="/github"
                  className={({ isActive }) =>
                    `block py-2 pr-4 pl-3 duration-200 border-b border-gray-100 hover:bg-gray-50 
                  lg:border-0 hover:text-orange-700 lg:p-0 ${isActive ? "text-orange-300" : "text-gray-700"}`
                  }
                >
                  Github
                </NavLink>
              </li>

            </ul>
          </div>
        </div>


      </nav>
    </header>
  );
}
