/*
Main layout that is shared by all pages. Contains the menu bar, AuthDialog and TMDB logo.
The latter is required by TMDB.
 */

import React from "react";
import {Outlet, NavLink, Link} from "react-router-dom";
import {AppBar, Avatar, Box, ButtonBase, Container, IconButton, Menu, MenuItem, styled, Toolbar, Typography, useScrollTrigger} from "@mui/material";
import AuthContext from "./AuthContext.js";
import AuthDialog from "./components/AuthDialog.jsx";

// A single menu item.
function MenuButton(props) {
  const Line = styled("span")(({theme}) => ({
    position: "absolute",
    top: "2.3rem",
    left: 0,
    height: 2,
    transition: theme.transitions.create(["width", "background-color"]),
    width: 0,
    backgroundColor: theme.palette.common.white,
    "*:hover > &": {
      width: "100%"
    },
    ".active > &": {
      backgroundColor: theme.palette.primary.main,
      width: "100%"
    }
  }));

  return <ButtonBase onClick={props.onClick} component={props.to ? NavLink : undefined} to={props.to} sx={{ml: 6, my: 1, fontSize: "1.5rem", fontWeight: 700}}>
    {props.children}
    <Line />
  </ButtonBase>;
}

export default () => {
  const auth = React.useContext(AuthContext);

  const scrollTrigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100
  });

  // span for the i in Flixnet
  const BlueSpan = styled("span")(({theme}) => ({color: theme.palette.primary.main}));

  const [authDialogOpen, setAuthDialogOpen] = React.useState(false);
  const [login, setLogin] = React.useState(false);
  const handleLoginOpen = () => {
    setAuthDialogOpen(true);
    setLogin(true);
  }
  const handleSignUpOpen = () => {
    setAuthDialogOpen(true);
    setLogin(false);
  }
  const handleAuthClose = () => setAuthDialogOpen(false);

  const [profileMenuAnchor, setProfileMenuAnchor] = React.useState(null);
  const profileMenuOpen = Boolean(profileMenuAnchor);

  // Close auth dialog as soon as we get one
  if (auth.accessToken && authDialogOpen) setAuthDialogOpen(false);

  return <>
    <AppBar
        elevation={0}
        position="fixed"
        sx={theme => ({
          backgroundColor: scrollTrigger ? theme.palette.background.paper : "transparent",
          transition: theme.transitions.create("background-color")
        })}
    >
      <Toolbar component={Container} maxWidth="xl" sx={theme => ({
        pt: scrollTrigger ? 0 : 4, transition: theme.transitions.create(["padding-top"])
      })}>
        <ButtonBase component={NavLink} to="/" sx={{my: 1}}>
          <Typography variant="body1" fontSize="2.8rem" fontWeight={500}>Fl<BlueSpan>i</BlueSpan>xnet</Typography>
        </ButtonBase>
        <Box sx={{flexGrow: 1, display: "flex", justifyContent: "flex-end"}}>
          <MenuButton to="/film">Films</MenuButton>
          <MenuButton to="/series">Series</MenuButton>
          {auth.accessToken
              ? <>
                <MenuButton to="/watchlist">Watchlist</MenuButton>
                <MenuButton to="/watchparty">Watch Party</MenuButton>
                <IconButton sx={{ml: 6}} onClick={event => setProfileMenuAnchor(event.currentTarget)}>
                  <Avatar />
                </IconButton>
                <Menu
                    anchorEl={profileMenuAnchor}
                    open={profileMenuOpen}
                    onClose={() => setProfileMenuAnchor(null)}
                    onClick={() => setProfileMenuAnchor(null)}
                >
                  {auth.user && <MenuItem component={Link} to={"/user/" + auth.user.username}>Public Profile</MenuItem>}
                  <MenuItem component={Link} to="/settings">Account Settings</MenuItem>
                  <MenuItem onClick={() => auth.setAccessToken(null)}>Log Out</MenuItem>
                </Menu>
              </>
              : <>
                <MenuButton onClick={handleSignUpOpen}>Sign Up</MenuButton>
                <MenuButton onClick={handleLoginOpen}>Log In</MenuButton>
              </>
          }
        </Box>
      </Toolbar>
    </AppBar>

    <AuthDialog
        open={authDialogOpen}
        onClose={handleAuthClose}
        {...{login, setLogin}}
    />

    {/* React router puts content here */}
    <Outlet />

    {/* Included as per the TMDB Terms and Conditions*/}
    <Container maxWidth="xl" sx={{py: 15, textAlign: 'center'}}>
      <img width="413px" alt="TMDB Logo" src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_long_2-9665a76b1ae401a510ec1e0ca40ddcb3b0cfe45f1d51b77a308fea0845885648.svg"/>
      <Typography sx={{fontSize: '0.7rem'}}>This product uses the TMDB API but is not endorsed or certified by TMDB.</Typography>
    </Container>
  </>
}
