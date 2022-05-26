import {Box, Container, Grid, Typography} from "@mui/material";
import React, {useEffect, useState} from "react";
import {MovieItem} from "../movie-item/MovieItem";
import {useParams} from "react-router-dom";
import {SwiperSlide} from "swiper/react";

export function MovieGrid(props) {
    const category = props.category;
    const [items, setItems] = useState(null);

    useEffect(() => {
        fetch("/api/"+category+"/popular")
            .then(response => response.json())
            .then(json => setItems(json))
            .catch(err => {
                /* handle hier trouwens even je errors, als iemand plotseling offline is wil je niet dat dingen ontploffen */
            });
    }, [category]);

    return ( <>
                <Grid container spacing={{ xs: 1}} columns={{ xs: 2, sm: 8, md: 12 }}>
                    {
                        items? items.results.map((item, i) => <Grid item xs={2} sm={2} md={2} key={i}>
                            <MovieItem item={item} category={category}/>
                        </Grid>) : "wtf is going on"
                    }
                </Grid>
        </>
    );
}