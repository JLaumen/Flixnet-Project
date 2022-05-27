import {Box, Typography} from "@mui/material";
import React from "react";
import {Link} from "react-router-dom";

export function MovieItem(props) {
    const item = props.item;
    const category = props.category

    return (
            <Box component={Link} to={item? `/${category}/${item.id}` : "/film/8765678"}
             sx={(theme) => ({
                 transition: theme.transitions.create(["color"]),
                 textDecoration: 'none',
                 color: theme.palette.common.white,
                 ":hover": {
                     color: theme.palette.primary.main
                 },
             })} >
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
            <Typography sx={{fontSize: '1.1rem', fontWeight: 700, py: 1}}>{item? (item.original_title || item.original_name) : "Avengers: Endgame"}</Typography>
            </Box>
    );
}