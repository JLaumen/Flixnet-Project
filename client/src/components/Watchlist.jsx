/*
Components for displaying watchlists. Authenticated users may delete items from the watchlist.
If no type is specified, tabs are displayed to switch between films and series.
 */

import React from "react";
import AuthContext from "../AuthContext.js";
import {Box, CircularProgress, Grid, IconButton, Tab, Tabs, Typography} from "@mui/material";
import {PlaylistRemove} from "@mui/icons-material";
import {Link} from "react-router-dom";

// A single film or series
const WatchlistItem = (props) => {
  return <Box p={2} position={"relative"} minHeight="9rem">
    <Link to={props.to} style={{textDecoration: "none"}}>
      <Box
          position={"absolute"} top={0} left={0}
          height={"100%"} width={"100%"}
          borderRadius={1}
          sx={{maskImage: "linear-gradient(to right, rgba(0, 0, 0, 0.1) 0%, #000)",
            background: `url(https://image.tmdb.org/t/p/original/${props.backdrop}) no-repeat center 25%`,
            backgroundSize: "100% auto"}}
      />
      <Typography position={"relative"} zIndex={1} fontWeight={700} fontSize="1.1rem" sx={theme => ({
        transition: theme.transitions.create(["color"]),
        color: theme.palette.common.white,
        ":hover": {
          color: theme.palette.primary.main
        }})}>
        {props.title}
      </Typography>
    </Link>
    {props.onDelete && <IconButton onClick={props.onDelete} sx={{position: "absolute", m: 1, right: 0, top: 0, zIndex: 1}}>
      <PlaylistRemove/>
    </IconButton>}
  </Box>;
}

export default (props) => {
  const auth = React.useContext(AuthContext);

  const [watchlist, setWatchlist] = React.useState(null);

  React.useEffect(() => {
    let url;
    if (props.user) url = `/api/user/${props.user}/watchlist/${props.type}`;
    else url = `/api/me/watchlist/${props.type}`;

    fetch(url, {
      headers: {"Authorization": auth ? "Bearer " + auth.accessToken : undefined}
    })
        .then(r => r.json())
        .then(r => {
          setWatchlist(r.watchlist);
        })
        .catch(() => {});
  }, [props.user, props.type, auth]);

  const onDelete = (item) => () => {
    fetch("/api/me/watchlist", {
      method: "POST",
      headers: {"Authorization": auth ? "Bearer " + auth.accessToken : undefined},
      body: new URLSearchParams({id: item.id, type: props.type, watchlist: false})
    }).then(() => {
      setWatchlist(watchlist.filter(x => x.id !== item.id));
    }).catch(() => {});
  }

  if (!auth) return;

  let items;
  if (watchlist === null) items = <Grid item xs={12}><CircularProgress /></Grid>;
  else if (watchlist.length === 0) items = <Grid item xs={12}><Typography>This watchlist is empty.</Typography></Grid>;
  else items = watchlist.map((item, i) => <Grid item key={i} xs={12} md={6}>
      <WatchlistItem
          title={props.type === "film" ? item.title : item.name}
          backdrop={item.backdrop_path}
          to={`/${props.type}/${item.id}`}
          {...(props.user ? {} : {onDelete: onDelete(item)})}
      />
    </Grid>);

  const TABS = ["film", "series"];
  return <Box>
    {props.setType && <Tabs
        value={TABS.indexOf(props.type)}
        onChange={(e, val) => props.setType(TABS[val])}
    >
      <Tab label="Films" sx={{fontSize: '1.5rem', width: '20%'}} />
      <Tab label="Series" sx={{fontSize: '1.5rem', width: '20%'}} />
    </Tabs>}

    <Grid container spacing={2} p={2}>
      {items}
    </Grid>
  </Box>;
}
