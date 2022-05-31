import React from "react";
import AuthContext from "../AuthContext.js";
import {Box, CircularProgress, Grid, IconButton, Tab, Tabs, Typography} from "@mui/material";
import {PlaylistRemove} from "@mui/icons-material";
import {Link} from "react-router-dom";

export function WatchPartyItem(props) {

  return <Box p={2} position={"relative"} minHeight="7rem" sx={{mt: "1rem"}}>
    <Box
        position={"absolute"} top={0} left={0}
        height={"100%"} width={"100%"}
        borderRadius={1}
        sx={{maskImage: "linear-gradient(to right, rgba(0, 0, 0, 0.1) 0%, #000)",
          background: `url(https://image.tmdb.org/t/p/original/${props.backdrop}) no-repeat center 25%`,
          backgroundSize: "100% auto"}}
    />
    <Link to={props.to} style={{textDecoration: "none"}}><Typography position={"relative"} zIndex={1} fontWeight={700} fontSize="1.1rem" sx={theme => ({
      transition: theme.transitions.create(["color"]),
      color: theme.palette.common.white,
      ":hover": {
        color: theme.palette.primary.main
      }})}>
      {props.title}
    </Typography>
      <Typography position={"relative"} zIndex={1} fontWeight={700} fontSize="1.1rem" sx={theme => ({
        transition: theme.transitions.create(["color"]),
        color: theme.palette.common.white,
        })}>Score: {props.score}</Typography></Link>

  </Box>;
}
