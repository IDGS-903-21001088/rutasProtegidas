import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { UserContext } from "../context/UserProvider";

const Navbar = () => {
  const { user, logout } = useContext(UserContext);

  return (
    <nav className="navbar navbar-dark bg-dark p-3">
      <div className="container-fluid">
        <div>
          <NavLink to="/" className="btn btn-outline-primary me-2">
            Home
          </NavLink>
          <NavLink to="/about" className="btn btn-outline-primary me-2">
            About
          </NavLink>
          <NavLink to="/blog" className="btn btn-outline-primary me-2">
            Blog
          </NavLink>
        </div>
        <div>
          {user ? (
            <>
              <span className="text-white me-3">
                Bienvenido: {user.username}
              </span>
              <button onClick={logout} className="btn btn-outline-danger">
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-outline-success">
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;