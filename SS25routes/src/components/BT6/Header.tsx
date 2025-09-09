import React from "react";
import { NavLink } from "react-router-dom";

const Header: React.FC = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 mx-2 rounded ${
      isActive ? "bg-red-500 text-white" : "text-black"
    }`;

  return (
    <nav className="flex space-x-2 p-4 border-b">
      <NavLink to="/" end className={linkClass}>
        Home
      </NavLink>
      <NavLink to="/product" className={linkClass}>
        Product
      </NavLink>
      <NavLink to="/detail" className={linkClass}>
        Detail
      </NavLink>
    </nav>
  );
};

export default Header;
