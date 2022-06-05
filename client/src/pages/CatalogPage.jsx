import React, {useCallback, useEffect, useState} from "react";

import {Box, Button, Container, IconButton, TextField, Toolbar, Tabs, Tab} from "@mui/material";
import {MovieGrid} from "../components/movie-grid/MovieGrid";
import {Search} from "@mui/icons-material";
import {NavLink, useNavigate, useParams} from "react-router-dom";

function CatalogPage() {
  let { category, keyword, genre_id } = useParams();
  const [tabsValue, setTabsValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setTabsValue(newValue);
  };

  // Tabs are only used on the watchlist page, so only use the value on the watchlist page
  const watchlist = category === "watchlist";
  if (watchlist) {
    category = ["film", "series"][tabsValue];
  }

  const [genres, setGenres] = useState(null);
  const [items, setItems] = useState(null);

  useEffect(() => {
    fetch("/api/genre/"+category)
        .then(r => r.json())
        .then(r => setGenres(r))
        .catch(() => {});
  }, [category]);

  useEffect(() => {
    if (keyword) {
      fetch("/api/" + category + "/search/" + keyword)
          .then(response => response.json())
          .then(json => setItems(json))
          .catch(() => {
          });
    } else {
      fetch("/api/" + category + "/popular")
          .then(response => response.json())
          .then(json => setItems(json))
          .catch(() => {
          });
    }
  }, [category, keyword]);

  return <>
    <Toolbar/>
    <Container maxWidth="xl" sx={{mt: 10}}>
      {
        watchlist ? <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={tabsValue} onChange={handleChange} >
                <Tab label="Films" sx={{fontSize: '1.5rem', width: '20%'}} />
                <Tab label="Series" sx={{fontSize: '1.5rem', width: '20%'}} />
              </Tabs>
            </Box>
            : <MovieSearch category={category} />
      }
      <Box sx={{my: 4}}>
        {
          genres ? genres.genres.map((genre, i) => <Button key={i} variant="outlined" component={NavLink} to={"/"+category+"/genre/"+genre.id} sx={(theme) => (parseInt(genre_id)===genre.id? {backgroundColor: theme.palette.primary.main, borderColor: theme.palette.primary.main,mr: 1, mt: 1, py:0.4, px: 3} : {backgroundColor: theme.palette.common.black, mr: 1, mt: 1, py:0.4, px: 3})}>{genre.name}</Button>) : "wtf is going on"
        }
      </Box>
      <Box sx={{my: 4}}>
        <MovieGrid category={category} items={items}/>
      </Box>
      <Box sx={{display: 'flex', justifyContent: 'center', my: 4}}>
        <Button variant="outlined">Load more</Button>
      </Box>
    </Container>
  </>;
}

const MovieSearch = props => {

  const navigate = useNavigate();

  const [keyword, setKeyword] = useState(props.keyword ? props.keyword : '');

  const goToSearch = useCallback(
      () => {
        if (keyword.trim().length > 0) {
          navigate(`/${props.category}/search/${keyword}`);
        }
      },
      [keyword, props.category, history]
  );

  useEffect(() => {
    const enterEvent = (e) => {
      e.preventDefault();
      if (e.keyCode === 13) {
        goToSearch();
      }
    }
    document.addEventListener('keyup', enterEvent);
    return () => {
      document.removeEventListener('keyup', enterEvent);
    };
  }, [keyword, goToSearch]);

  return <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', width: '25%'}}>
    <TextField
        label="Enter keyword"
        id="outlined-size-small"
        size="small"
        sx={{width: '85%'}}
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
    />
    <IconButton sx={(theme) => ({color: theme.palette.common.white, backgroundColor: theme.palette.primary.main})} component="span" onClick={goToSearch}>
      <Search/>
    </IconButton>
  </Box>;
}

export default CatalogPage;
