import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";
import "swiper/scss/navigation";
import "swiper/scss/pagination";

import {Box, Container, Typography} from "@mui/material";

import {Keyboard, Mousewheel, Navigation, Pagination, Parallax} from "swiper";

export default function HeroSlide() {
    return (
        <Swiper
            style={{
                "--swiper-navigation-color": "#fff",
                "--swiper-pagination-color": "#fff",
            }}
            slidesPerView={1}
            pagination={true}
            parallax={true}
            mousewheel={{
                forceToAxis: true
            }}
            keyboard={true}
            modules={[Navigation, Pagination, Mousewheel, Keyboard, Parallax]}
        ><div
            slot="container-start"
            style={{
                    "position": "absolute",
                    "left": 0,
                    "top": 0,
                    "width": "130vw",
                    "height": "100vh",
                "-webkit-background-size": "cover",
                "background-size": "cover",
                "background-position": "center",
                "background-image":
                    'linear-gradient(to top, #121212, rgba(0, 0, 0, 0)),\n' +
                    '    url(\'https://wwcsff.com/wp-content/uploads/2019/05/film-background-1334067869u9d.jpg\')',
            }}
            data-swiper-parallax="-23%"
        ></div>
            <SwiperSlide>
                <HeroSlideItem title="Create Your Watchlist" desc="Look at a collection of over a million films. Sort on genre, actor or director. Do you want to watch the film? Add it to your watchlist."/>
            </SwiperSlide>
            <SwiperSlide>
                <HeroSlideItem title="Add Your Friends" desc="Invite your best friend (or not so best friends) for a film night. Select the watching providers of you and your friends. Are you in a specif mood? Specify the genre of the films you want to see."/>
            </SwiperSlide>
            <SwiperSlide>
                <HeroSlideItem title="Sit Back and eat Popcorn " desc="Our advanced AI (if statements) will choose a film suitable to all your friends. Never argue about choosing a film anymore. Enjoy!"/>
            </SwiperSlide>
        </Swiper>
    );
}

function HeroSlideItem(props) {
    return (
    <Box sx={(theme) => ({height: "93vh"})} >
        <Container maxWidth="xl">
            <Box sx={{pt: 30, maxWidth: 0.4}}>
                <Typography variant={"h2"} sx={{fontSize: '5rem', fontWeight: 700, lineHeight: 1}}>{props.title}</Typography>
                <Typography sx={{fontWeight: 700}}>{props.desc}</Typography>
            </Box>
        </Container>
    </Box>
    );
}
