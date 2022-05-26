import React from "react";
import {Alert, AlertTitle, Backdrop, Button, CircularProgress, Container, Grid, Link, TextField, Typography} from "@mui/material";
import {Link as RouterLink, Navigate} from "react-router-dom";
import AuthContext from "../AuthContext";

export default function LoginPage(props) {
  const auth = React.useContext(AuthContext);

  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [alert, setAlert] = React.useState(null);

  let location = props.location;
  if (!location) location = "/";

  if (auth.accessToken) return <Navigate to={location} />

  const handleSubmit = async () => {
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
  
  return <Container maxWidth="sm" fixed>
    <Grid component="form" noValidate autoComplete="off" container spacing={2} py={2}>
      <Grid item xs={12}>
        <Typography variant="h4">Log In</Typography>
      </Grid>
      {alert && <Grid item xs={12}>
        <Alert severity="error" onClose={() => {setAlert(null)}}>
          <AlertTitle>{alert.title}</AlertTitle>
          {alert.text}
        </Alert>
      </Grid>}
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
      <Grid item xs={12}>
        <Typography variant="body2">Don't have an account yet?  <Link component={RouterLink} to="/signup">Sign up</Link></Typography>
      </Grid>
    </Grid>

    <Backdrop open={loading}>
      <CircularProgress />
    </Backdrop>
  </Container>;
}
