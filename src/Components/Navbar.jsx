import React from "react";
import { FaGithub } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import logoImg from "../assets/images/logo.png";

const Navbar = () => {
  const links = (
    <>
      <li><NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent border-b-2 border-[#6644E0]"
            : ""
        }
      >
        Home
      </NavLink></li>
      <li><NavLink
        to="/apps"
        className={({ isActive }) =>
          isActive
            ? "bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent border-b-2 border-[#6644E0]"
            : ""
        }
      >
        Apps
      </NavLink></li>
      <li><NavLink
        to="/installation"
        className={({ isActive }) =>
          isActive
            ? "bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent border-b-2 border-[#6644E0]"
            : ""
        }
      >
        Installation
      </NavLink></li>
    </>
  );
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar w-11/12 mx-auto h-30 lg:h-0">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-3"
            >
              {links}
            </ul>
          </div>
          <div className="flex items-center justify-center gap-2">
            <img className="w-8" src={logoImg} alt="" />
            <Link to="/">
              <h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent">
                Hero IO
              </h1>
            </Link>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-5 text-base font-medium">
            {links}
          </ul>
        </div>
        <div className="navbar-end">
          <a href="https://github.com/mramitkb" target="_blank" className="btn rounded-lg py-2 px-2 text-white text-sm md:text-lg bg-gradient-to-r from-[#6644E0] to-[#9463EC]">
            <FaGithub className="text-sm md:text-xl" />
            Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
