import {Box, Container, Grid, Typography} from "@mui/material";
import React from "react";
import {MovieItem} from "../movie-item/MovieItem";

export function MovieGrid(props) {
    return ( <>
                <Grid container spacing={{ xs: 1}} columns={{ xs: 2, sm: 8, md: 12 }}>
                    {Array.from(Array(40)).map((_, i) => (
                        <Grid item xs={2} sm={2} md={2} key={i}>
                            <MovieItem></MovieItem>
                        </Grid>
                    ))}
                </Grid>
        </>
    );
}