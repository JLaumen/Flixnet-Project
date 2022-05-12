import React from "react";
import {Outlet, NavLink, Link} from "react-router-dom";

import {AppBar, Box, Button, Toolbar, Typography} from "@mui/material";

export default function Layout() {
  return <>
    <AppBar position="sticky">
      <Toolbar>
        <Typography component={Link} to="/" variant="h6" noWrap>cool project</Typography>
        <div>{[{to: "/signup", text: "Sign Up"}, {to: "/login", text: "Log In"}].map(val => {
            return <Button key={val.text} component={Link} to={val.to} sx={{color: "white"}}>{val.text}</Button>;
        })}
        </div>
      </Toolbar>
    </AppBar>

    <Outlet />
  </>
}
