/*
Single film or series for use in MediaGrid
 */

import {Box, Typography} from "@mui/material";
import React from "react";
import {Link} from "react-router-dom";

export function MediaItem(props) {
  const item = props.item;
  const category = props.category

  return <Link style={{textDecoration: "none"}} to={item? `/${category}/${item.id}` : "/film/8765678"}><Box sx={(theme) => ({
    transition: theme.transitions.create(["color"]),
    color: theme.palette.common.white,
    ":hover": {
      color: theme.palette.primary.main
    },
  })}>
    <Box sx={(theme) => ({
      height: '387.2px',
      borderRadius: '15px',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      transition: theme.transitions.create(["opacity"]),
      backgroundImage: `url(https://image.tmdb.org/t/p/${item? "w500/"+item.poster_path : "original//or06FN3Dka5tukK1e9sl16pB3iy.jpg"})`,
      ":hover": {
        opacity: 0.6
      },
    })} >
    </Box>
    <Typography sx={{fontSize: '1.1rem', fontWeight: 700, py: 1}}>{item? (item.title || item.name) : "Avengers: Endgame"}</Typography>
  </Box></Link>;
}
