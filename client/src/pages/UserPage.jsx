import React from "react";
import {Avatar, Box, Container, Grid, Paper, Toolbar, Typography} from "@mui/material";
import AuthContext from "../AuthContext.js";
import {useParams} from "react-router-dom";

export default (props) => {
  const auth = React.useContext(AuthContext);
  const [user, setUser] = React.useState(null);
  const {username} = useParams();

  React.useEffect(() => {
    let headers = {};
    if (auth.accessToken) headers["Authorization"] = "Bearer " + auth.accessToken;
    fetch("/api/user/"+username, {headers})
        .then(response => response.json())
        .then(user => setUser(user))
        .catch(() => {});
  }, [auth, username]);

  return <>
    <Toolbar />
    {user && <Container fixed={true}>
      <Grid container mt={10} spacing={2}>
        <Grid item xs={12}>
          <Container maxWidth={"sm"}>
            <Box display="flex" flexWrap="wrap" justifyContent="center">
              <Avatar sx={{width: 128, height: 128}}/>
              <Box ml={2} flexGrow={1}>
                <Typography variant="h2">{user.displayName}</Typography>
                <Typography>{user.username}</Typography>
              </Box>
            </Box>

          </Container>
        </Grid> {/* TODO: Make it look good */}
        <Grid item xs={12}>
          <Paper>
            <Typography variant={"h4"}>Films Watchlist</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper>
            <Typography variant={"h4"}>Series Watchlist</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>}
  </>;
};
