/*
Account settings page
 */

import React from "react";
import {Alert, Backdrop, Button, CircularProgress, Container, Dialog, DialogTitle, Divider, Grid, Paper, Snackbar, TextField, Toolbar, Typography} from "@mui/material";
import AuthContext from "../AuthContext.js";
import {Link, Navigate} from "react-router-dom";

// Public profile section
function PublicProfile(props) {
  const auth = React.useContext(AuthContext);
  const [name, setName] = React.useState("");

  React.useEffect(() => setName(auth.user.display_name || ""), [auth.user]);

  const disabled = name === (auth.user.display_name || "");

  const onSubmit = () => {
    fetch("/api/me", {
      headers: {"Authorization": "Bearer " + auth.accessToken},
      method: "POST",
      body: new URLSearchParams({display_name: name})
    })
        .then(response => {
          if (response.status === 204) {
            auth.refreshProfile();
            props.openSnackbar("success", "Your public profile has been updated.")
          }
        }).catch(() => props.openSnackbar("error", "Your profile could not be updated."));
  }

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

    <Grid item xs={12}><Button variant="contained" disabled={disabled} onClick={onSubmit}>Update public profile</Button></Grid>
  </>;
}

// Change username section
function Username(props) {
  const auth = React.useContext(AuthContext);
  const [username, setUsername] = React.useState("");

  React.useEffect(() => setUsername(auth.user.username || ""), [auth.user]);

  const disabled = username === auth.user.username;

  const onSubmit = () => {
    fetch("/api/auth/username", {
      headers: {"Authorization": "Bearer " + auth.accessToken},
      method: "POST",
      body: new URLSearchParams({username: username})
    })
        .then(response => {
          if (response.status === 204) {
            auth.refreshProfile();
            props.openSnackbar("success", "Your username has been updated.");
          } else if (response.status === 403) {
            props.openSnackbar("error", "That username is already taken.");
          } else throw new Error(); // go to catch and display generic error
        }).catch(() => props.openSnackbar("error", "Your username could not be updated."));
  }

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
    <Grid item xs={12}><Button variant="contained" disabled={disabled} onClick={onSubmit}>Change username</Button></Grid>
  </>;
}

// Change password
function Password(props) {
  const auth = React.useContext(AuthContext);
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const disabled = (password === "") || (password !== confirmPassword);

  const onSubmit = () => {
    fetch("/api/auth/password", {
      headers: {"Authorization": "Bearer " + auth.accessToken},
      method: "POST",
      body: new URLSearchParams({password: currentPassword, new_password: password})
    })
        .then(response => {
          if (response.status === 204) {
            setCurrentPassword("");
            setPassword("");
            setConfirmPassword("");
            props.openSnackbar("success", "Your password has been updated.");
          } else if (response.status === 401) {
            props.openSnackbar("error", "Your current password is incorrect. Please try again.");
          } else throw new Error(); // go to catch and display generic error
        }).catch(() => props.openSnackbar("error", "Your password could not be updated."));
  }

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
    <Grid item xs={12}><TextField
        fullWidth
        type="password"
        label="Confirm new password"
        value={confirmPassword}
        onChange={e => setConfirmPassword(e.target.value)}
    /></Grid>
    <Grid item xs={12}><Button variant="contained" disabled={disabled} onClick={onSubmit}>Change password</Button></Grid>
  </>;
}

// Delete account section
function DeleteAccount() {
  const auth = React.useContext(AuthContext);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [state, setState] = React.useState("confirm");
  const [password, setPassword] = React.useState("");

  const handleConfirm = () => {
    setState("confirmed");
    fetch("/api/auth/delete", {
      headers: {"Authorization": "Bearer " + auth.accessToken},
      method: "DELETE",
      body: new URLSearchParams({password})
    })
        .then(response => {
          if (response.status !== 204) throw new Error(); // go to catch
          setState("done");
        })
        .catch(() => setState("error"));
  }

  // Rendered if dialog is in confirm state
  const confirm = <>
    <Grid item xs={12}>
      <DialogTitle>Are you sure?</DialogTitle>
      <Typography>You are about to delete your account permanently. This is the final step. Are you sure?</Typography>
    </Grid>
    <Grid item xs={12}><TextField
        fullWidth
        type="password"
        label="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
    /></Grid>
    <Grid item xs={12}>
      <Button
          fullWidth variant="contained" color="error"
          onClick={handleConfirm}
      >I understand, delete my account</Button>
    </Grid>
    <Grid item xs={12}>
      <Button fullWidth variant="outlined" onClick={() => setDialogOpen(false)}>Never mind, go back</Button>
    </Grid>
  </>;

  // Rendered if account was successfully deleted
  const done = <>
    <Grid item xs={12}>
      <DialogTitle>Bye!</DialogTitle>
      <Typography>Your account has been deleted.</Typography>
    </Grid>
    <Grid item xs={12}>
      <Button
          component={Link} to="/" fullWidth variant="contained"
          onClick={() => auth.setAccessToken(null)}
      >Back to home</Button>  {/* Clear access token here to prevent redirect immediately after deletion*/}
    </Grid>
  </>;

  // Rendered on error
  const notDeleted = <>
    <Grid item xs={12}>
      <DialogTitle>Couldn't delete account</DialogTitle>
      <Typography>Something went wrong while deleting your account. Please make sure that you entered your password correctly or try again later.</Typography>
    </Grid>
    <Grid item xs={12}>
      <Button fullWidth variant="contained" onClick={() => setDialogOpen(false)}>Close</Button>
    </Grid>
  </>;

  return <>
    <Grid item xs={12}>
      <Typography variant="h6" color="red">Delete Account</Typography>
      <Typography>You can delete your account permanently by pressing the button below. This action cannot be undone.</Typography>
    </Grid>
    <Grid item xs={12}>
      <Button
          variant="contained" color="error"
          onClick={() => {
            setState("confirm");
            setPassword("");
            setDialogOpen(true);
          }}
      >Permanently delete account</Button>
    </Grid>

    <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
      <Grid container spacing={2}>
        {(state === "confirm" || state === "confirmed") && confirm}
        {state === "done" && done}
        {state === "error" && notDeleted}
      </Grid>
      <Backdrop open={state === "confirmed"}>
        <CircularProgress />
      </Backdrop>
    </Dialog>
  </>;
}

export default () => {
  const auth = React.useContext(AuthContext);

  const [snackbarOpen, setSnackbarOpen] = React.useState(false);
  const [snackbarText, setSnackbarText] = React.useState("");
  const [snackbarSeverity, setSnackbarSeverity] = React.useState("success");

  const openSnackbar = (severity, text) => {
    setSnackbarText(text);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  }

  // Go to home page if not logged in
  if (!auth.accessToken) return <Navigate to="/"/>;

  return <>
    <Toolbar />
    <Container>
      <Paper sx={{mt: 14}}>
        <Grid container spacing={2} p={3} pt={1}>
          <Grid item xs={12}><Typography variant="h4">Account Settings</Typography></Grid>
          <Grid item xs={12}><Divider/></Grid>

          <PublicProfile openSnackbar={openSnackbar}/>
          <Grid item xs={12}><Divider/></Grid>

          <Username openSnackbar={openSnackbar}/>
          <Grid item xs={12}><Divider/></Grid>

          <Password openSnackbar={openSnackbar}/>
          <Grid item xs={12}><Divider/></Grid>

          <DeleteAccount openSnackbar={openSnackbar}/>
        </Grid>
      </Paper>
    </Container>

    <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={() => setSnackbarOpen(false)}>
      <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity} sx={{ width: '100%' }}>
        {snackbarText}
      </Alert>
    </Snackbar>
  </>;
};
