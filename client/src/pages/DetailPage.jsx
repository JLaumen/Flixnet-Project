import React from "react";

import {Backdrop, Box, Button, Container, Fade, IconButton, Modal, Toolbar, Typography} from "@mui/material";
import {
  AccessTime,
  CalendarToday,
  Close, Movie,
  PlayArrow,
  PlaylistAdd,
  PlaylistRemove,
  StarBorder
} from "@mui/icons-material";
import {NavLink, useParams} from "react-router-dom";
import AuthContext from "../AuthContext";
import Similar from "../components/similar/Similar.jsx";

export default function DetailPage(props) {
  window.scrollTo(0,0);
  const auth = React.useContext(AuthContext);

  const category = props.category;
  const { id } = useParams();
  const [item, setItem] = React.useState(null);

  React.useEffect(() => {
    let headers = {};
    if (auth.accessToken) headers["Authorization"] = "Bearer " + auth.accessToken;
    fetch("/api/"+category+"/"+id+"/0", {headers})
        .then(response => response.json())
        .then(json => setItem(json))
        .catch(() => {});
  }, [category, id, auth]);

  console.log(item);

  const onWatchlist = () => {
    fetch("/api/me/watchlist", {
      body: new URLSearchParams({type: category, id, watchlist: !item.watchlist}),
      method: "POST", headers: {"Authorization": "Bearer " + auth.accessToken}})
        .then(r => r.json())
        .then(r => setItem(item => ({...item, watchlist: r.watchlist})))
        .then(() => console.log(item));
  }

  const cast = (item? item.credits.cast.slice(0, 5) : {});
  const similar = (item? item.similar : {});
  const video = (item? item.videos.results[0] : {});

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  }
  const handleClose = () => {
    setOpen(false);
  }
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
          backgroundPosition: "50% 20%",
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
            <Typography variant={"h2"} sx={{fontSize: '4rem', fontWeight: 700, lineHeight: 1}}>{item.title || item.name}</Typography>
            <Box sx={{display: 'flex', justifyContent: 'space-between',mt: 3}}>
              <Box sx={{width: '80%'}}>
                {
                    item.genres && item.genres.slice(0, 5).map((genre, i) => (
                        <Button key={i} variant="outlined" component={NavLink} to={"/"+category+"/genre/"+genre.id} sx={(theme) => ({backgroundColor: theme.palette.common.black,mr: 1, py:0.4, px: 3})}>{genre.name}</Button>
                    ))
                }
              </Box>
              <Box>
                {
                  video && <>
                        <IconButton onClick={handleOpen} sx={(theme) => ({border: 2, borderColor: theme.palette.common.white})} component="span">
                          <PlayArrow/>
                        </IconButton>
                  </>
                }

                {auth.accessToken ? <IconButton sx={(theme) => ({border: 2, ml: 1, borderColor: theme.palette.common.white})} component="span" onClick={onWatchlist}>
                        {item.watchlist ? <PlaylistRemove /> : <PlaylistAdd/>}
                      </IconButton> : ""
                }
              </Box>
            </Box>
            <Box sx={{display: 'flex', alignItems: 'center', mt: 3}}>
              <StarBorder sx={{fontSize: '1.2rem', mr: 0.4}}/>{item.vote_average}<AccessTime sx={{fontSize: '1rem', mx: 0.4}}/>{item.runtime || item.episode_run_time} min<CalendarToday sx={{fontSize: '1rem', mx: 0.4}}/>
              {category==="film"? item.release_date.substr(0,4) : (!item.last_air_date? item.first_air_date :
                  (item.first_air_date.substr(0,4)===item.last_air_date.substr(0,4)? item.first_air_date.substr(0,4) : item.first_air_date.substr(0,4)+"-"+item.last_air_date.substr(0,4)))
              }
              {category==="series" && item.number_of_seasons!==1 && <><Movie sx={{fontSize: '1.2rem', mx: 0.4}}/>{item.number_of_seasons+" seasons"}</>}
            </Box>
            <Typography sx={{mt: 3, lineHeight: 1.3}}>{item.overview}</Typography>
            <Typography sx={{fontSize: '2rem', mt: 3, fontWeight: 500}}>Cast</Typography>
            <Box sx={{display: 'flex'}}>
              {cast.map((person, i) => (
              <Box key={i} sx={{
                width: "15%",
                height: "174.24px",
                mr: 1,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundImage: `url(https://image.tmdb.org/t/p/w500/${(person.profile_path)})`,
                borderRadius: '5px'
              }}><Typography sx={{fontSize: '0.9rem', lineHeight: 1.2,mt: '180px', fontWeight: 500}}>{person.name}</Typography></Box>
              ))}
            </Box>
          </Box>
        </Container>
        <Container maxWidth="xl" sx={{mt:7}}>
          <Similar title="Similar films" category={category} type="similar" items={similar}/>
        </Container>
        <Modal
            open={open}
            onClose={handleClose}
            closeAfterTransition
            BackdropComponent={Backdrop}
            BackdropProps={{
              timeout: 500,
            }}
        >
          <Fade in={open}>
            <Box id="modal" sx={(theme) => ({ position: 'absolute', width: '70%',  height: '78vh', top: '50%',
              left: '50%', transform: 'translate(-50%, -50%)'})}>
              <IconButton sx={{position: 'absolute', top: 35, right: 35}} onClick={handleClose}>
                <Close/>
              </IconButton>
              {
                video && <>
                  <iframe frameBorder="0" src={'https://www.youtube.com/embed/' + video.key} width="100%" height="100%" allowFullScreen="true" allowscriptaccess="always"></iframe>
                </>
              }
            </Box>
          </Fade>
        </Modal>
      </>
  );
}
