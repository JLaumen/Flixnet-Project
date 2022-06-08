import React from "react";
import {Outlet, NavLink, Link} from "react-router-dom";
import {
  AppBar,
  Avatar,
  Box,
  ButtonBase,
  Container,
  Grid,
  Icon, IconButton, Menu, MenuItem,
  styled,
  Toolbar,
  Typography,
  useScrollTrigger
} from "@mui/material";
import AuthContext from "../AuthContext.js";
import AuthDialog from "./AuthDialog.jsx";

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

export default function Header() {
  const auth = React.useContext(AuthContext);

  const scrollTrigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100
  });

  const BlueSpan = styled("span")(({theme}) => ({color: theme.palette.primary.main}));

  const [authModalOpen, setAuthModalOpen] = React.useState(false);
  const [login, setLogin] = React.useState(false);
  const handleLoginOpen = () => {
    setAuthModalOpen(true);
    setLogin(true);
  }
  const handleSignUpOpen = () => {
    setAuthModalOpen(true);
    setLogin(false);
  }
  const handleClose = () => setAuthModalOpen(false);

  const [profileMenuAnchor, setProfileMenuAnchor] = React.useState(null);
  const profileMenuOpen = Boolean(profileMenuAnchor);

  // Close auth dialog as soon as we get one
  if (auth.accessToken && authModalOpen) setAuthModalOpen(false);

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
                <IconButton sx={{ml: 6}} onClick={event => setProfileMenuAnchor(event.currentTarget)}>
                  <Avatar />
                </IconButton>
                <Menu
                    anchorEl={profileMenuAnchor}
                    open={profileMenuOpen}
                    onClose={() => setProfileMenuAnchor(null)}
                    onClick={() => setProfileMenuAnchor(null)}
                >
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
        open={authModalOpen}
        onClose={handleClose}
        {...{login, setLogin}}
    />

    <Outlet />

    <Container maxWidth="xl" sx={{py: 15}}>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <ButtonBase component={NavLink} to="/" sx={{my: 1}}>
            <Typography variant="body1" fontSize="2.8rem" fontWeight={500}>Fl<BlueSpan>i</BlueSpan>xnet</Typography>
          </ButtonBase>
          <Typography>This product uses the TMDB API but is not endorsed or certified by TMDB.</Typography>
        </Grid>
        <Grid item xs={6} sx={{display: 'flex', justifyContent: 'right'}}>
          <img width="100px"src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg"/>
        </Grid>
      </Grid>
    </Container>
  </>
}
