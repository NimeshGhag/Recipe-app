import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="flex items-center justify-center gap-12 text-xl p-4 ">
      <NavLink
        className={({ isActive }) => (isActive ? "text-orange-400" : "")}
        to="/"
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? "text-orange-400" : "")}
        to="/menu"
      >
        Menu
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? "text-orange-400" : "")}
        to="/about"
      >
        About
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? "text-orange-400" : "")}
        to="/create"
      >
        Create
      </NavLink>

      <NavLink
        className={({ isActive }) => (isActive ? "text-orange-400" : "")}
        to="/fav"
      >
        <i className="ri-heart-fill text-3xl text-orange-500"></i>
      </NavLink>
    </nav>
  );
};

export default Nav;
