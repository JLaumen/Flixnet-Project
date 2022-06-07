import React from "react";
import {Container, Grid, Paper, Toolbar, Typography} from "@mui/material";
import AuthContext from "../AuthContext.js";
import {Navigate} from "react-router-dom";

export default () => {
  const auth = React.useContext(AuthContext);

  if (!auth.accessToken) return <Navigate to={"/"}/>;

  return <>
    <Toolbar />
    <Container>
      <Grid container mt={10} spacing={2}>
        <Grid item xs={12}>
          <Paper sx={{pt: 3}}>
            <Typography ml={3} mb={2} variant={"h4"}>Account Settings</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  </>;
};
