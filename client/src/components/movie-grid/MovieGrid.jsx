import {CircularProgress, Grid} from "@mui/material";
import React, {useEffect, useState} from "react";
import {MovieItem} from "../movie-item/MovieItem";
import {useParams} from "react-router-dom";

export function MovieGrid(props) {
  const items = props.items;
  const category = props.category;
  const {genre_id} = useParams();

  const checkGenre = item => {
    if(genre_id === undefined) {
      return true;
    }
    for (const genreId of item.genre_ids) {
      if (genreId === parseInt(genre_id)) {
        return true;
      }
    }
    return false;
  }

  return <Grid container spacing={{ xs: 1}} columns={{ xs: 2, sm: 8, md: 12 }}>
    {
      items ? items.results.map((item, i) => checkGenre(item) && item.poster_path && <React.Fragment key={i}><Grid item xs={2} sm={2} md={2}>
        <MovieItem item={item} category={category}/>
      </Grid></React.Fragment>) : <><CircularProgress /></>
    }
  </Grid>;
}
