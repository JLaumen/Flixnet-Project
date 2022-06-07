import React from "react";
import {Button, Container, Divider, Grid, Paper, TextField, Toolbar, Typography} from "@mui/material";
import AuthContext from "../AuthContext.js";
import {Navigate} from "react-router-dom";

function PublicProfile() {
  return <>
    <Grid item xs={12}>
      <Typography variant="h6">Public Profile</Typography>
    </Grid>
    <Grid item xs={12}><TextField
        fullWidth
        label="Name"
        value={name}
        onChange={e => setName(e.target.value)}
    /></Grid>
    <Grid item xs={12}>
      <Typography variant="body2">You can also leave your name empty.</Typography>
    </Grid>

    <Grid item xs={12}><Button variant="contained">Update public profile</Button></Grid>
  </>;
}

function Username() {
  const [username, setUsername] = React.useState();
  return <>
    <Grid item xs={12}>
      <Typography variant="h6">Change Username</Typography>
      <Typography>Changing your username affects the URL to your profile and your login.</Typography>
    </Grid>
    <Grid item xs={12}><TextField
        fullWidth
        label="New username"
        value={username}
        onChange={e => setUsername(e.target.value)}
    /></Grid>
    <Grid item xs={12}><Button variant="contained">Change username</Button></Grid>
  </>;
}

function Password() {
  const [currentPassword, setCurrentPassword] = React.useState();
  const [password, setPassword] = React.useState();

  return <>
    <Grid item xs={12}>
      <Typography variant="h6">Change Password</Typography>
    </Grid>
    <Grid item xs={12}><TextField
        fullWidth
        type="password"
        label="Current password"
        value={currentPassword}
        onChange={e => setCurrentPassword(e.target.value)}
    /></Grid>
    <Grid item xs={12}><TextField
        fullWidth
        type="password"
        label="New password"
        value={password}
        onChange={e => setPassword(e.target.value)}
    /></Grid>
    <Grid item xs={12}><Button variant="contained">Change password</Button></Grid>
  </>;
}

function DeleteAccount() {
  return <>
    <Grid item xs={12}>
      <Typography variant="h6" color="red">Delete Account</Typography>
      <Typography>You can delete your account permanently by pressing the button below. This action cannot be undone.</Typography>
    </Grid>
    <Grid item xs={12}><Button variant="contained" color="error">Permanently delete account</Button></Grid>
  </>;
}

export default () => {
  const auth = React.useContext(AuthContext);

  if (!auth.accessToken) return <Navigate to="/"/>;

  return <>
    <Toolbar />
    <Container>
      <Paper sx={{mt: 14}}>
        <Grid container spacing={2} p={3} pt={1}>
          <Grid item xs={12}><Typography variant="h4">Account Settings</Typography></Grid>
          <Grid item xs={12}><Divider/></Grid>

          <PublicProfile/>
          <Grid item xs={12}><Divider/></Grid>

          <Username/>
          <Grid item xs={12}><Divider/></Grid>

          <Password/>
          <Grid item xs={12}><Divider/></Grid>

          <DeleteAccount/>
        </Grid>
      </Paper>
    </Container>
  </>;
};
