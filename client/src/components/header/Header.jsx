import React from "react";
import {Outlet, NavLink} from "react-router-dom";
import {
  AppBar, Avatar,
  Box,
  ButtonBase, Container,
  styled,
  Toolbar,
  Typography,
  useScrollTrigger
} from "@mui/material";
import AuthContext from "../../AuthContext";

function MenuButton(props) {
  const Line = styled("span")(({theme}) => ({
    position: "absolute",
    top: "2rem",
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

  return <ButtonBase onClick={props.onClick} component={props.to ? NavLink : undefined} to={props.to} sx={{ml: 6, my: 1}}>
    <Typography variant="body1" fontSize="1.3rem" fontWeight={700}>{props.children}</Typography>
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
          <Typography variant="body1" fontSize="2.5rem" fontWeight={500}>Fl<BlueSpan>i</BlueSpan>xnet</Typography>
        </ButtonBase>
        <Box sx={{flexGrow: 1, display: "flex", justifyContent: "flex-end"}}>
          <MenuButton to="/films">Films</MenuButton>
          <MenuButton to="/series">Series</MenuButton>
          {auth.accessToken
              ? <>
                <MenuButton to="/signup">Watchlist</MenuButton>
                <Avatar />
              </>
              : <>
                <MenuButton to="/signup">Sign Up</MenuButton>
                <MenuButton onClick={() => alert("Job has a pet zebra")}>Log In</MenuButton>
              </>
          }
        </Box>
      </Toolbar>
    </AppBar>
    {/*<Toolbar />*/}

    <Outlet />
  </>
}
