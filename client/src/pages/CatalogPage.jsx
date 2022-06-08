import React, {useCallback, useEffect, useState} from "react";

import {Box, Button, Container, IconButton, TextField, Toolbar, Tabs, Tab, CircularProgress} from "@mui/material";
import {MovieGrid} from "../components/movie-grid/MovieGrid";
import {Search} from "@mui/icons-material";
import {NavLink, useNavigate, useParams} from "react-router-dom";

function CatalogPage() {
  window.scrollTo(0,0);
  let { category, keyword, genre_id } = useParams();
  const [tabsValue, setTabsValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setTabsValue(newValue);
  };

  const [genres, setGenres] = useState(null);
  const [items, setItems] = useState(null);

  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch("/api/genre/"+category)
        .then(r => r.json())
        .then(r => setGenres(r))
        .catch(() => {});
  }, [category]);

  useEffect(() => {
    fetchFilms();
  }, [category, keyword]);

  const fetchFilms = () => {
    if (keyword) {
      fetch("/api/" + category + "/search/" + keyword + "/"+page)
          .then(response => response.json())
          .then(json => setItems(json))
          .catch(() => {
          });
    } else {
      fetch("/api/" + category + "/popular/"+page)
          .then(response => response.json())
          .then(json => setItems(json))
          .catch(() => {
          });
    }
  }

  useEffect(() => {
    fetchFilms();
  }, [page, category, keyword]);

  function nextPage() {
    setPage(page+1);
  }

  function previousPage() {
    if (page>1) {
      setPage(page-1);
    }
  }

  const onSearch = () => {
    setPage(1);
  }

  return <>
    <Toolbar/>
    <Container maxWidth="xl" sx={{mt: 10}}>
      <MovieSearch category={category} onSearch={onSearch}/>
      <Box sx={{my: 4}}>
        { !keyword &&
            (genres? genres.genres.map((genre, i) => <Button key={i} variant="outlined" component={NavLink} to={"/"+category+"/genre/"+genre.id} sx={(theme) => (parseInt(genre_id)===genre.id? {backgroundColor: theme.palette.primary.main, borderColor: theme.palette.primary.main,mr: 1, mt: 1, py:0.4, px: 3} : {backgroundColor: theme.palette.common.black, mr: 1, mt: 1, py:0.4, px: 3})}>{genre.name}</Button>) : <><CircularProgress /></>)
        }
      </Box>
      <Box sx={(theme) =>({display: 'flex', justifyContent: 'space-between', my: 4})}>
        <Button variant="contained" sx={theme => (page>1? {transition: theme.transitions.create(["opacity"]), opacity: 1} : {transition: theme.transitions.create(["opacity"]), opacity: 0})} onClick={previousPage}>Previous Page</Button>
        <Button variant="contained" onClick={nextPage}>Next Page</Button>
      </Box>
      <Box sx={{my: 4}}>
        <MovieGrid category={category} items={items}/>
      </Box>
      <Box sx={(theme) =>({display: 'flex', justifyContent: 'space-between', my: 4})}>
        <Button variant="contained" sx={page>1? {opacity: 1} : {opacity: 0}} onClick={previousPage}>Previous Page</Button>
        <Button variant="contained" onClick={nextPage}>Next Page</Button>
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
          props.onSearch();
        }
      },
      [keyword, props.category]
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
