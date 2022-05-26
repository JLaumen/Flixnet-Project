import {Box, Container, Grid, Typography} from "@mui/material";
import React, {useEffect, useState} from "react";
import {MovieItem} from "../movie-item/MovieItem";
import {useParams} from "react-router-dom";

export function MovieGrid(props) {
    const { category } = props.category;
    const [item, setItem] = useState(null);

    useEffect(() => {
        fetch("/api/film/87727")
            .then(response => response.json())
            .then(json => setItem(json))
            .catch(err => {
                /* handle hier trouwens even je errors, als iemand plotseling offline is wil je niet dat dingen ontploffen */
            });
    }, [category]);

    return ( <>
                <Grid container spacing={{ xs: 1}} columns={{ xs: 2, sm: 8, md: 12 }}>
                    {Array.from(Array(40)).map((_, i) => (
                        <Grid item xs={2} sm={2} md={2} key={i}>
                            <MovieItem item={item}/>
                        </Grid>
                    ))}
                </Grid>
        </>
    );
}