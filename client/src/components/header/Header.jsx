import React from "react";
import {Outlet, NavLink} from "react-router-dom";
import {
  AppBar, Avatar, Backdrop,
  Box, Button,
  ButtonBase, Container, Fade, Modal,
  styled, TextField,
  Toolbar,
  Typography,
  useScrollTrigger
} from "@mui/material";
import AuthContext from "../../AuthContext";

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

  const [openLogin, setLoginOpen] = React.useState(false);
  const handleLoginOpen = () => {setLoginOpen(true); setTimeout(() => {  setSignupOpen(false); }, 150)}
  const handleLoginClose = () => {setLoginOpen(false); setSignupOpen(false)}

  const [openSignup, setSignupOpen] = React.useState(false);
  const handleSignupOpen = () => {setSignupOpen(true); setTimeout(() => { setLoginOpen(false); }, 150)}
  const handleSignupClose = () => {setSignupOpen(false); setLoginOpen(false)}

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
                <MenuButton to="/signup">Watchlist</MenuButton>
                <Avatar />
              </>
              : <>
                <MenuButton onClick={handleSignupOpen}>Sign Up</MenuButton>
                <MenuButton onClick={handleLoginOpen}>Log In</MenuButton>
              </>
          }
        </Box>
      </Toolbar>
    </AppBar>
    {/*SignUp Modal*/}
    <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openSignup}
        onClose={handleSignupClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
    >
      <Fade in={openSignup}>
        <Box sx={(theme) => ({backgroundColor: theme.palette.background.paper, position: 'absolute', width: '30%',  top: '50%',
          left: '50%', transform: 'translate(-50%, -50%)', p:5, borderRadius: '15px'})}>
          <Typography variant="h4" component="h2">
            Sign Up
          </Typography>
          <TextField
              label="Displayname"
              id="outlined-size-small"
              size="small"
              sx={{width: '100%', mt: 2}}
          />
          <TextField
              label="Username"
              id="outlined-size-small"
              size="small"
              sx={{width: '100%', mt: 2}}
          />
          <TextField
              label="Password"
              id="outlined-size-small"
              size="small"
              sx={{width: '100%', mt: 2}}
              type="password"
          />
          <Typography sx={{ mt: 1 }} onClick={handleLoginOpen}>
            Already have an account? <BlueSpan>Log In.</BlueSpan>
          </Typography>
          <Button sx={{mt: 4}} variant="contained">Sign Up</Button>
        </Box>
      </Fade>
    </Modal>
    {/*Login modal*/}
    <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openLogin}
        onClose={handleLoginClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
    >
      <Fade in={openLogin}>
        <Box sx={(theme) => ({backgroundColor: theme.palette.background.paper, position: 'absolute', width: '30%',  top: '50%',
          left: '50%', transform: 'translate(-50%, -50%)', p:5, borderRadius: '15px'})}>
          <Typography variant="h4" component="h2">
            Log In
          </Typography>
          <TextField
              label="Username"
              id="outlined-size-small"
              size="small"
              sx={{width: '100%', mt: 2}}
          />
          <TextField
              label="Password"
              id="outlined-size-small"
              size="small"
              sx={{width: '100%', mt: 2}}
              type="password"
          />
          <Typography sx={{ mt: 1 }} onClick={handleSignupOpen}>
            Haven't registered yet? <BlueSpan>Sign Up.</BlueSpan>
          </Typography>
          <Button sx={{mt: 4}} variant="contained">Log In</Button>
        </Box>
      </Fade>
    </Modal>
    {/*<Toolbar />*/}

    <Outlet />
  </>
}
