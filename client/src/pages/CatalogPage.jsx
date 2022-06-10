/*
Catalog page. Displays lots of films or series at once, depending on the category property.
If a keyword or genre_id was specified in a React router parameter, films or series are
filtered by genre or a search is performed.
 */

import React from "react";
import {Box, Button, Container, IconButton, TextField, Toolbar, CircularProgress} from "@mui/material";
import {MediaGrid} from "../components/MediaGrid.jsx";
import {Search} from "@mui/icons-material";
import {NavLink, useNavigate, useParams} from "react-router-dom";

export default (props) => {
  let {category} = props;
  const {keyword, genre_id} = useParams();

  const [genres, setGenres] = React.useState(null);
  const [items, setItems] = React.useState(null);

  const [page, setPage] = React.useState(1);

  React.useEffect(() => window.scrollTo(0, 0), [category, keyword, genres, page]);

  React.useEffect(() => {
    fetch("/api/genre/"+category)
        .then(r => r.json())
        .then(r => setGenres(r))
        .catch(() => {});
  }, [category]);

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
          .catch(() => {});
    }
  }

  React.useEffect(() => {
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
      <Box sx={{display: 'flex', justifyContent: 'space-between', my: 4}}>
        <Button variant="contained" sx={theme => (page>1? {transition: theme.transitions.create(["opacity"]), opacity: 1} : {transition: theme.transitions.create(["opacity"]), opacity: 0})} onClick={previousPage}>Previous Page</Button>
        <Button variant="contained" onClick={nextPage}>Next Page</Button>
      </Box>
      <Box sx={{my: 4}}>
        <MediaGrid category={category} items={items}/>
      </Box>
      <Box sx={{display: 'flex', justifyContent: 'space-between', my: 4}}>
        <Button variant="contained" sx={page>1? {opacity: 1} : {opacity: 0}} onClick={previousPage}>Previous Page</Button>
        <Button variant="contained" onClick={nextPage}>Next Page</Button>
      </Box>
    </Container>
  </>;
}

const MovieSearch = props => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = React.useState(props.keyword ? props.keyword : '');

  const goToSearch = React.useCallback(
      () => {
        if (keyword.trim().length > 0) {
          navigate(`/${props.category}/search/${keyword}`);
          props.onSearch();
        }
      },
      [keyword, props.category]
  );

  React.useEffect(() => {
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
