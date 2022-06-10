/*
Page containing user profile information
 */

import React, {useState} from "react";
import {Avatar, Box, Button, Container, Grid, Paper, Toolbar, Typography} from "@mui/material";
import AuthContext from "../AuthContext.js";
import {useParams} from "react-router-dom";
import Watchlist from "../components/Watchlist";
import FollowerDialog from "../components/FollowerDialog";
import FollowButton from "../components/FollowButton.jsx";

export default () => {
  const auth = React.useContext(AuthContext);
  const [user, setUser] = React.useState(null);
  const [watchlistType, setWatchlistType] = useState("film");
  const [followerDialogOpen, setFollowerDialogOpen] = React.useState(false);
  const {username} = useParams();

  const fetchUser = () => {
    let headers = {};
    if (auth.accessToken) headers["Authorization"] = "Bearer " + auth.accessToken;
    fetch("/api/user/" + username, {headers})
        .then(response => response.json())
        .then(user => setUser(user))
        .catch(() => {});
  };

  React.useEffect(fetchUser, [auth, username]);

  let anyName;
  if (user) anyName = user.display_name || user.username;

  return <>
    <Toolbar />
    {user && <>
      <Container>
        <Grid container mt={10} spacing={4}>
          <Grid item xs={12}>
            <Container maxWidth="sm">
              <Box display="flex" flexWrap="wrap" justifyContent="center">
                <Avatar sx={{width: 128, height: 128}}/>
                <Box ml={2} flexGrow={1}>
                  <Typography variant="h2">{anyName}</Typography>
                  {user.display_name && <Typography>{user.username}</Typography>}
                </Box>
              </Box>
            </Container>
          </Grid>
          {auth.accessToken && <Grid item xs={12}>
            <Box display="flex" gap={1} justifyContent="center">
              <FollowButton user={user} onFinish={fetchUser}/>
              <Button onClick={() => setFollowerDialogOpen(true)} variant="text">View followers</Button>
            </Box>
          </Grid>}
          <Grid item xs={12}>
            <Paper sx={{pt: 3}}>
              <Typography ml={3} mb={2} variant={"h4"}>{anyName}'s Watchlist</Typography>
              <Watchlist type={watchlistType} setType={setWatchlistType} user={user.username}/>
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <FollowerDialog open={followerDialogOpen} onClose={() => setFollowerDialogOpen(false)} username={username}/>
    </>}
  </>;
};
