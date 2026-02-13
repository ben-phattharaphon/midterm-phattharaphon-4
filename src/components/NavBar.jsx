import React from "react";
import { NavLink } from "react-router";

function NavBar() {
  return (
    <div className="flex justify-center gap-10 p-5 ">
      <NavLink to="/" className="font-bold">
        Home
      </NavLink>
      <NavLink to="LoginPage" className="font-bold">
        Login Page
      </NavLink>
      <NavLink to="Register" className="font-bold">
        Register{" "}
      </NavLink>
    </div>
  );
}

export default NavBar;
