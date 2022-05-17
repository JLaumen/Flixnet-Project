import React from "react";
import {Outlet, NavLink, Link} from "react-router-dom";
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
    top: "1.7rem",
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
    <Typography variant="body1" fontSize="1.1rem" fontWeight={700}>{props.children}</Typography>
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

  const NoPaddingToolbar = styled(Toolbar)({paddingLeft: 0});

  return <>
    {/* AppBar elevation is animated, but opacity is not. Just disable elevation for now */}
    <AppBar
        color={scrollTrigger ? "primary" : "transparent"}
        elevation={0}
        position="fixed"
    >
        <Toolbar component={Container} maxWidth="lg">
          <ButtonBase component={NavLink} to="/" sx={{my: 1}}>
            <Typography variant="body1" fontSize="1.8rem" fontWeight={500}>Fl<BlueSpan>i</BlueSpan>xnet</Typography>
          </ButtonBase>
          <Box sx={{flexGrow: 1, display: "flex", justifyContent: "flex-end"}}>
            <MenuButton to="/films">Films</MenuButton>
            <MenuButton to="/series">Series</MenuButton>
            {auth.accessToken
                ? <>
                  <Avatar />
                </>
                : <>
                  <MenuButton to="/signup">Sign Up</MenuButton>
                  <MenuButton to="/login">Log In</MenuButton>
                  <MenuButton onClick={() => alert("Job has a pet zebra")}>Super secret button</MenuButton>
                </>
            }
          </Box>
        </Toolbar>
    </AppBar>
    {/*<Toolbar />*/}

    <Outlet />
  </>
}
