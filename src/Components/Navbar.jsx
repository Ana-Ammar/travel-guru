import { NavLink } from "react-router";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <div className="navbar text-base-100 w-11/12 mx-auto flex justify-between items-center py-5">
      <div className="flex">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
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
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          ></ul>
        </div>

        <img src={logo} className="h-14 w-28 invert contrast-200" />
      </div>

      <label className="input input-sm bg-white/20 border-base-100">
        <svg
          className="h-[1em] opacity-70"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
        <input type="search" required placeholder="Search your Destination" />
      </label>


      <div className="hidden lg:flex">
        <ul className=" menu menu-horizontal px-1">
            <li>
                <NavLink>News</NavLink>
            </li>
            <li>
                <NavLink>Destination</NavLink>
            </li>
            <li>
                <NavLink>Blog</NavLink>
            </li>
            <li>
                <NavLink>Contact</NavLink>
            </li>
        </ul>
      </div>
      <div className="">
        <a className="btn btn-primary text-black btn-sm shadow-none">Login</a>
      </div>
    </div>
  );
};

export default Navbar;
