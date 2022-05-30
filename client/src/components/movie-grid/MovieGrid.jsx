import {Grid} from "@mui/material";
import React, {useEffect, useState} from "react";
import {MovieItem} from "../movie-item/MovieItem";

export function MovieGrid(props) {
  const category = props.category;
  const [items, setItems] = useState(null);

  useEffect(() => {
    fetch("/api/"+category+"/popular")
        .then(response => response.json())
        .then(json => setItems(json))
        .catch(() => {});
  }, [category]);

  return <Grid container spacing={{ xs: 1}} columns={{ xs: 2, sm: 8, md: 12 }}>
    {
      items ? items.results.map((item, i) => <Grid item xs={2} sm={2} md={2} key={i}>
        <MovieItem item={item} category={category}/>
      </Grid>) : "wtf is going on"
    }
  </Grid>;
}
