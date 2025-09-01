import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="flex justify-center gap-12 text-xl p-4 ">
      <NavLink className={({ isActive }) => (isActive ? "text-orange-400" : "")} to="/">Home</NavLink>
      <NavLink className={({ isActive }) => (isActive ? "text-orange-400" : "")} to="/menu">Menu</NavLink>
      <NavLink className={({ isActive }) => (isActive ? "text-orange-400" : "")} to="/about">About</NavLink>
      <NavLink className={({ isActive }) => (isActive ? "text-orange-400" : "")} to="/create">Create</NavLink>
    </nav>
  );
};

export default Nav;
