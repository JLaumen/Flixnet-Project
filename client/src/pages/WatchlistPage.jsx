/*
Page for personal watchlist
 */

import React from "react";
import {Container, Grid, Paper, Toolbar, Typography} from "@mui/material";
import Watchlist from "../components/Watchlist";
import AuthContext from "../AuthContext.js";
import {Navigate} from "react-router-dom";

export default () => {
  const [watchlistType, setWatchlistType] = React.useState("film");
  const auth = React.useContext(AuthContext);

  // Change pages if we're not logged in
  if (!auth.accessToken) return <Navigate to={"/"}/>;

  return <>
    <Toolbar />
    <Container>
      <Grid container mt={10} spacing={2}>
        <Grid item xs={12}>
          <Paper sx={{pt: 3}}>
            <Typography ml={3} mb={2} variant={"h4"}>Your Watchlist</Typography>
            <Watchlist type={watchlistType} setType={setWatchlistType}/>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  </>;
};
