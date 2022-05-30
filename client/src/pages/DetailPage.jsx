import React, {useEffect, useState} from "react";

import {Avatar, Box, Button, Container, IconButton, TextField, Toolbar, Typography} from "@mui/material";
import {AccessTime, CalendarToday, PlayArrow, PlaylistAdd, PlaylistRemove, Star, StarBorder} from "@mui/icons-material";
import Carousel from "../components/carousel/Carousel";
import {NavLink, useParams} from "react-router-dom";
import AuthContext from "../AuthContext";

export default function DetailPage() {
  const auth = React.useContext(AuthContext);

  const { category, id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    let headers = {};
    if (auth.accessToken) headers["Authorization"] = "Bearer " + auth.accessToken;
    fetch("/api/"+category+"/"+id, {headers})
        .then(response => response.json())
        .then(json => setItem(json))
        .catch(err => {
          /* handle hier trouwens even je errors, als iemand plotseling offline is wil je niet dat dingen ontploffen */
        });
  }, [category, id]);

  const onWatchlist = () => {
    fetch("/api/me/watchlist", {
      body: new URLSearchParams({type: category, id, watchlist: !item.watchlist}),
      method: "POST", headers: {"Authorization": "Bearer " + auth.accessToken}})
        .then(r => r.json())
        .then(r => setItem(item => ({...item, watchlist: r.watchlist})));
  }

  window.scrollTo(0,0);
  return item && (
      <>
        <Toolbar/>
        <Box sx={{ position: "absolute",
          left: 0,
          top: 0,
          zIndex: -1,
          width: "100vw",
          height: "50vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage: `linear-gradient(to top, #121212, rgba(0, 0, 0, 0.5)), url(https://image.tmdb.org/t/p/original/${item.backdrop_path})`
        }}>
        </Box>
        <Container maxWidth="lg" sx={{display: 'flex', justifyContent: 'space-between', pt: 25}}>
          <Box sx={{
            width: "31%",
            height: "580.8px",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundImage: `url(https://image.tmdb.org/t/p/w500/${(item.poster_path)})`,
            borderRadius: '15px'
          }}></Box>
          <Box sx={{width: '66%'}}>
            <Typography variant={"h2"} sx={{fontSize: '4rem', fontWeight: 700, lineHeight: 1}}>{item.original_title || item.original_name}</Typography>
            <Box sx={{display: 'flex', justifyContent: 'space-between',mt: 3}}>
              <Box sx={{width: '80%'}}>
                {
                    item.genres && item.genres.slice(0, 5).map((genre, i) => (
                        <Button key={i} variant="outlined" component={NavLink} to={"/"+category+"/genre/"+genre.id} sx={(theme) => ({backgroundColor: theme.palette.common.black,mr: 1, py:0.4, px: 3})}>{genre.name}</Button>
                    ))
                }
              </Box>
              <Box>
                <IconButton sx={(theme) => ({border: 2, borderColor: theme.palette.common.white})} component="span">
                  <PlayArrow/>
                </IconButton>
                {auth.accessToken
                    ? <>
                      <IconButton sx={(theme) => ({border: 2, ml: 1, borderColor: theme.palette.common.white})} component="span" onClick={onWatchlist}>
                        {item.watchlist ? <PlaylistRemove /> : <PlaylistAdd/>}
                      </IconButton>
                    </>
                    : ""
                }
              </Box>
            </Box>
            <Box sx={{display: 'flex', alignItems: 'center', mt: 3}}>
              <StarBorder sx={{fontSize: '1.2rem', mr: 0.4}}/>{item.vote_average}<AccessTime sx={{fontSize: '1rem', mx: 0.4}}/>{item.runtime || item.episode_run_time} min<CalendarToday sx={{fontSize: '1rem', mx: 0.4}}/>{category==="film"? item.release_date.substr(0,4) : item.first_air_date.substr(0,4)}
            </Box>
            <Typography sx={{mt: 3, lineHeight: 1.3}}>{item.overview}</Typography>
            <Typography sx={{fontSize: '2rem', mt: 3, fontWeight: 500}}>Cast</Typography>
            <Box sx={{display: 'flex'}}>
              {Array.from(Array(5)).map((_, i) => (
                  <Box sx={{
                    width: "15%",
                    height: "174.24px",
                    mr: 1,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundImage: 'url(\'https://cdn.britannica.com/28/215028-050-94E9EA1E/American-actor-Chris-Evans-2019.jpg\')',
                    borderRadius: '5px'
                  }}><Typography sx={{fontSize: '0.8rem', lineHeight: 1.2,mt: '174.24px', fontWeight: 500}}>Chris Evans</Typography></Box>
              ))}
            </Box>
          </Box>
        </Container>
        <Container maxWidth="xl" sx={{mt:7}}>
          <Carousel title="Similar films" category={category}/>
        </Container>
      </>
  );
}
