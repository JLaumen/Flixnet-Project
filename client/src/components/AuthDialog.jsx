/*
Dialog containing both the signup and login forms.
Also sets the access token on successful authentication.
 */

import React from "react";
import {Alert, AlertTitle, Backdrop, Button, CircularProgress, Dialog, DialogTitle, Grid, IconButton, Link, TextField, Typography} from "@mui/material";
import {Close} from "@mui/icons-material";
import AuthContext from "../AuthContext.js";

function LoginForm(props) {
  const auth = React.useContext(AuthContext);

  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const {setAlert, setLoading} = props;

  React.useEffect(() => setAlert(null), [setAlert]);

  const handleSubmit = async () => {
    if (username === "" || password === "") {
      setAlert({title: "Invalid credentials", text: "Please enter a username and password."});
      return;
    }

    setLoading(true);

    try {
      const r = await fetch("/api/auth/login", {
        method: "POST",
        body: new URLSearchParams({username, password})
      });

      switch (r.status) {
        case 200:
          const body = await r.json();
          auth.setAccessToken(body.accessToken);
          break;
        case 204:
          setAlert({title: "Incorrect username or password", text: "Did you spell everything correctly?"});
          break;
        case 500:
          setAlert({title: "Internal Server Error", text: "Something went wrong. Please try again later."});
          break;
        default:
          setAlert({title: "Error", text: "Something went wrong. Please try again later."});
      }
    } catch {
      setAlert({title: "Connection Error", text: "Are you connected to the internet?"})
    }

    setLoading(false);
  }

  return <>
    <Grid item xs={12}>
      <TextField
          fullWidth
          id="username"
          label="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
      />
    </Grid>
    <Grid item xs={12}>
      <TextField
          fullWidth
          id="password"
          type="password"
          label="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
      />
    </Grid>
    <Grid item xs={12}>
      <Button fullWidth variant="contained" onClick={handleSubmit}>Log In</Button>
    </Grid>
  </>;
}

function SignupForm(props) {
  const auth = React.useContext(AuthContext);

  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const {setAlert, setLoading} = props;

  React.useEffect(() => setAlert(null), [setAlert]);

  const handleSubmit = async () => {
    if (username === "" || password === "") {
      setAlert({title: "Invalid credentials", text: "Please enter a username and password."});
      return;
    }

    setLoading(true);

    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        body: new URLSearchParams({username, password})
      });

      switch (r.status) {
        case 201:
          const body = await r.json();
          auth.setAccessToken(body.accessToken);
          break;
        case 403:
          setAlert({title: "Couldn't create account", text: "Try using a different username."});
          break;
        case 500:
          setAlert({title: "Internal Server Error", text: "Something went wrong. Please try again later."});
          break;
        default:
          setAlert({title: "Error", text: "Something went wrong. Please try again later."});
      }
    } catch {
      setAlert({title: "Connection Error", text: "Are you connected to the internet?"})
    }

    setLoading(false);
  }

  return <>
    <Grid item xs={12}>
      <TextField
          fullWidth
          id="username"
          label="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
      />
    </Grid>
    <Grid item xs={12}>
      <TextField
          fullWidth
          id="password"
          type="password"
          label="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
      />
    </Grid>
    <Grid item xs={12}>
      <Button fullWidth variant="contained" onClick={handleSubmit}>Sign Up</Button>
    </Grid>
  </>;
}

export default function AuthDialog(props) {
  const [alert, setAlert] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const {open, login, setLogin, onClose} = props;

  return <Dialog open={open} onClose={onClose}>
    <IconButton sx={{position: 'absolute', top: theme => theme.spacing(3), right: theme => theme.spacing(3)}} onClick={onClose}>
      <Close/>
    </IconButton>
    <Grid component="form" noValidate autoComplete="off" container spacing={2}>
      <Grid item xs={12}>
        <DialogTitle>{login ? "Log In" : "Sign Up"}</DialogTitle>
      </Grid>
      {alert && <Grid item xs={12}>
        <Alert severity="error" onClose={() => {setAlert(null)}}>
          <AlertTitle>{alert.title}</AlertTitle>
          {alert.text}
        </Alert>
      </Grid>}

      {login
          ? <LoginForm setAlert={setAlert} setLoading={setLoading}/>
          : <SignupForm setAlert={setAlert} setLoading={setLoading}/>
      }

      <Grid item xs={12}>
        <Typography variant="body2">{login
            ? <>Don't have an account yet? <Link onClick={() => {setLogin(false)}}>Sign up</Link></>
            : <>Or <Link onClick={() => {setLogin(true)}}>log in</Link> instead</>
        }</Typography>
      </Grid>
    </Grid>
    <Backdrop open={loading}>
      <CircularProgress />
    </Backdrop>
  </Dialog>
}
