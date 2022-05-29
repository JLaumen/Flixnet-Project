import React from "react";
import {Outlet, NavLink} from "react-router-dom";
import {
  AppBar, Avatar, Backdrop,
  Box, Button,
  ButtonBase, Container, Fade, Grid, IconButton, Modal,
  styled, TextField,
  Toolbar,
  Typography,
  useScrollTrigger
} from "@mui/material";
import AuthContext from "../../AuthContext";
import LoginPage from "../../pages/LoginPage";
import SignupPage from "../../pages/SignupPage"
import {Close} from "@mui/icons-material";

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

  const [open, setOpen] = React.useState(false);
  const [login, setLogin] = React.useState(false);
  const handleLoginOpen = () => {
    setOpen(true);
    setLogin(true);
  }
  const handleSingupOpen = () => {
    setOpen(true);
    setLogin(false);
  }
  const handleClose = () => {setOpen(false);}

  const switchModal = () => {setLogin(!login)};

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
                <Avatar />
              </>
              : <>
                <MenuButton onClick={handleSingupOpen}>Sign Up</MenuButton>
                <MenuButton onClick={handleLoginOpen}>Log In</MenuButton>
              </>
          }
        </Box>
      </Toolbar>
    </AppBar>
    <Modal
        open={open}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
    >
      <Fade in={open}>
        <Box id="modal" sx={(theme) => ({backgroundColor: theme.palette.background.paper, position: 'absolute', width: '30%',  top: '50%',
          left: '50%', transform: 'translate(-50%, -50%)', p:5, borderRadius: '15px'})}>
          <IconButton sx={{position: 'absolute', top: 35, right: 35}} onClick={handleClose}>
            <Close/>
          </IconButton>
          {login
              ? <>
               <LoginPage switchModal={switchModal}/>
              </>
              : <>
                <SignupPage switchModal={switchModal}/>
              </>
          }
        </Box>
      </Fade>
    </Modal>
    {/*<Toolbar />*/}

    <Outlet />

    <Container maxWidth="xl" sx={{py: 15}}>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <ButtonBase component={NavLink} to="/" sx={{my: 1}}>
            <Typography variant="body1" fontSize="2.8rem" fontWeight={500}>Fl<BlueSpan>i</BlueSpan>xnet</Typography>
          </ButtonBase>
          <Typography>This website makes use of the <NavLink to="https://www.themoviedb.org/">TMDb</NavLink> API. All images and information about the films and series are therefore sourced by TMDb. This website is completely independent of TMDb and was not commissioned by TMDb.</Typography>
        </Grid>
        <Grid item xs={6} sx={{display: 'flex', justifyContent: 'right'}}>
          <img width="150px"src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg"/>
        </Grid>
      </Grid>
    </Container>
  </>
}
