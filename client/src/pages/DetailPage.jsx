import React from "react";

import {Box, Button, Container, IconButton, TextField, Toolbar, Typography} from "@mui/material";
import {AccessTime, CalendarToday, PlayArrow, PlaylistAdd, Star, StarBorder} from "@mui/icons-material";
import Carousel from "../components/carousel/Carousel";

export default function DetailPage() {
    window.scrollTo(0,0);
    return <>
        <Toolbar/>
        <Box sx={{ position: "absolute",
            left: 0,
            top: 0,
            zIndex: -1,
            width: "100vw",
            height: "50vh",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundImage: "linear-gradient(to top, #121212, rgba(0, 0, 0, 0.5)), url(\"https://static.filmvandaag.nl/news/9300/avengers-endgame-tv.jpg?ts=1648800844\")"
        }}>
        </Box>
        <Container maxWidth="lg" sx={{display: 'flex', justifyContent: 'space-between', pt: 25}}>
            <Box sx={{
                width: "31%",
                height: "60vh",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundImage: 'url(\'https://image.tmdb.org/t/p/original//or06FN3Dka5tukK1e9sl16pB3iy.jpg\')',
                borderRadius: '15px'
            }}></Box>
            <Box sx={{width: '66%'}}>
                <Typography variant={"h2"} sx={{fontSize: '4rem', fontWeight: 700, lineHeight: 1}}>Avengers: Endgame</Typography>
                <Box sx={{display: 'flex', justifyContent: 'space-between',mt: 3}}>
                    <Box sx={{width: '80%'}}>
                        {Array.from(Array(4)).map((_, i) => (
                            <Button variant="outlined" sx={(theme) => ({backgroundColor: theme.palette.common.black,mr: 1, py:0.4, px: 3})}>Action</Button>
                        ))}
                    </Box>
                    <Box>
                        <IconButton sx={(theme) => ({border: 2, borderColor: theme.palette.common.white})} component="span">
                            <PlayArrow/>
                        </IconButton>
                        <IconButton sx={(theme) => ({border: 2, ml: 1, borderColor: theme.palette.common.white})} component="span">
                            <PlaylistAdd/>
                        </IconButton>
                    </Box>
                </Box>
                <Box sx={{display: 'flex', alignItems: 'center', mt: 3}}>
                    <StarBorder sx={{fontSize: '1.2rem', mr: 0.4}}/>8.3<AccessTime sx={{fontSize: '1rem', mx: 0.4}}/>181 min<CalendarToday sx={{fontSize: '1rem', mx: 0.4}}/>2019
                </Box>
                <Typography sx={{mt: 3, lineHeight: 1.3}}>After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos. With the help of remaining allies, the Avengers must assemble once more in order to undo Thanos' actions and restore order to the universe once and for all, no matter what consequences may be in store.</Typography>
                <Typography sx={{fontSize: '2rem', mt: 3, fontWeight: 500}}>Cast</Typography>
                <Box sx={{display: 'flex'}}>
                    {Array.from(Array(5)).map((_, i) => (
                        <Box sx={{
                            width: "15%",
                            height: "18vh",
                            mr: 1,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundImage: 'url(\'https://cdn.britannica.com/28/215028-050-94E9EA1E/American-actor-Chris-Evans-2019.jpg\')',
                            borderRadius: '5px'
                        }}><Typography sx={{fontSize: '0.8rem', lineHeight: 1.2,mt: '18vh', fontWeight: 500}}>Chris Evans</Typography></Box>
                    ))}
                </Box>
            </Box>
        </Container>
        <Container maxWidth="xl" sx={{mt:7}}>
            <Carousel title="Similar films"/>
        </Container>
    </>;
}
