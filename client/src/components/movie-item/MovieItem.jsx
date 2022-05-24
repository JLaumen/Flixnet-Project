import {Box, Typography} from "@mui/material";
import React from "react";
import {Link} from "react-router-dom";

export function MovieItem(props) {
    return (
            <Box component={Link} to="/film/8175893"
             sx={(theme) => ({
                 transition: theme.transitions.create(["color"]),
                 textDecoration: 'none',
                 color: theme.palette.common.white,
                 ":hover": {
                     color: theme.palette.primary.main
                 },
             })} >
            <Box sx={(theme) => ({
                height: '40vh',
                borderRadius: '15px',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transition: theme.transitions.create(["opacity"]),
                backgroundImage: 'url(\'https://image.tmdb.org/t/p/original//or06FN3Dka5tukK1e9sl16pB3iy.jpg\')',
                ":hover": {
                    opacity: 0.6
                },
            })} >
            </Box>
            <Typography sx={{fontSize: '1.1rem', fontWeight: 700, py: 1}}>Avengers: Endgame</Typography>
            </Box>
    );
}