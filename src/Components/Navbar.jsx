import { Link, NavLink } from "react-router";
import logo from "../assets/logo.png";
import { BiArrowFromBottom, BiArrowFromTop } from "react-icons/bi";
import { useContext } from "react";
import AuthContext from "../Provider/AuthContext";

const Navbar = ({ textWhite = true, searchVisible = true }) => {
  const { user, signOutUser, setUser } = useContext(AuthContext);

  const handleSignOutBtn = () => {
    signOutUser()
    .then(() => {
      alert('sign out succesfull')
      setUser(null)
    })
    .catch(err => {
      console.log(err)
    })
  }

  return (
    <nav
      className={`navbar ${
        textWhite ? "text-base-100" : "text-black"
      } w-11/12 mx-auto flex justify-between items-center`}
    >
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

        <img
          src={logo}
          className={`h-14 w-28 ${textWhite && "invert contrast-200"}`}
        />
      </div>

      {searchVisible && (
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
      )}

      <div className="hidden lg:flex">
        <ul className=" menu menu-horizontal px-1">
          <li>
            <NavLink to="/">News</NavLink>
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

        {user ? (
          <div className="dropdown dropdown-hover">
            <div
              tabIndex={0}
              role="button"
              className="text-[16px] font-bold m-1 flex items-center gap-2 cursor-pointer"
            >
              {user?.displayName || user?.email.slice(0,5)} <BiArrowFromTop />
            </div>
            <ul
              tabIndex="-1"
              className="dropdown-content menu bg-white/30 rounded-box z-1 w-30 p-2 shadow-sm"
            >
              <li>
                <button>Profile</button>
                <button onClick={handleSignOutBtn}>Sign Out</button>
              </li>
            </ul>
          </div>
        ) : (
          <Link
            to="/auth"
            className="btn btn-primary text-black btn-sm shadow-none"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
