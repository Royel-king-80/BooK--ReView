import { NavLink } from "react-router-dom";

const NavBar = () => {
  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "border border-green-500 text-green-500 rounded-lg px-5 py-2"
              : "px-5 py-2"
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/listed-books"
          className={({ isActive }) =>
            isActive
              ? "border border-green-500 text-green-500 rounded-lg px-5 py-2"
              : "px-5 py-2"
          }
        >
          Listed Books
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/pages-to-read"
          className={({ isActive }) =>
            isActive
              ? "border border-green-500 text-green-500 rounded-lg px-5 py-2"
              : "px-5 py-2"
          }
        >
          Pages to Read
        </NavLink>
      </li>
      <li>
    <NavLink to="/about">About</NavLink>
  </li>

  <li>
    <NavLink to="/contact">Contact</NavLink>
  </li>
    </>
  );

  return (
    <div className="w-[1171px] h-[57px] mx-auto mt-6">
      <div className="navbar bg-white">

        {/* Left */}
        <div className="navbar-start">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              ☰
            </label>

            <ul className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-white rounded-box w-52">
              {navLinks}
            </ul>
          </div>

          <a className="text-3xl font-bold text-black">
            Book Vibe
          </a>
        </div>

        {/* Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-6 text-[18px] font-medium text-gray-600">
            {navLinks}
          </ul>
        </div>

        {/* Right */}
        <div className="navbar-end gap-4">
          <button className="btn bg-green-500 text-white px-7 rounded-lg">
            Sign In
          </button>

          <button className="btn bg-cyan-400 text-white px-7 rounded-lg">
            Sign Up
          </button>
        </div>

      </div>
    </div>
  );
};

export default NavBar;
