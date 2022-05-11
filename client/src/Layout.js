import React from "react";
import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  return <>
    <div>
      <NavLink to="/">home page</NavLink>
      <NavLink to="/signup">sign up</NavLink>
      <NavLink to="/login">log in</NavLink>
    </div>

    <Outlet />

    <div>
      <p>hello this is my footer</p>
    </div>
  </>
}
