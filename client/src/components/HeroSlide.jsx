/*
Hero slide for the home page. Contains some basic usage instructions for the app.
 */

import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";
import "swiper/scss/navigation";
import "swiper/scss/pagination";
import {Box, Container, Typography} from "@mui/material";
import {Autoplay, Keyboard, Mousewheel, Navigation, Pagination, Parallax} from "swiper";

export default function HeroSlide() {
  const aboveTitle = "Organise a watch party in three simple steps"
  return <Swiper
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
      speed={700}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      keyboard={true}
      modules={[Autoplay, Navigation, Pagination, Mousewheel, Keyboard, Parallax]}
  ><div
      slot="container-start"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "130vw",
        height: "100vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundImage: "linear-gradient(to top, #121212, rgba(0, 0, 0, 0)), url(\"https://www.lukasnieuweboer.nl/aranyani/wp-content/uploads/2022/05/cinema-e1653580995630.jpeg\")"
      }}
      data-swiper-parallax="-23%"
  ></div>
    <SwiperSlide>
      <HeroSlideItem aboveTitle={aboveTitle} title="1. Create Your Watchlist" desc="Browse through a collection of millions of films and series. See something you like? Add it to your personal watchlist."/>
    </SwiperSlide>
    <SwiperSlide>
      <HeroSlideItem aboveTitle={aboveTitle} title="2. Follow Your Friends" desc="Add your friends to a watch party and select the watching providers you have access to."/>
    </SwiperSlide>
    <SwiperSlide>
      <HeroSlideItem aboveTitle={aboveTitle} title="3. Sit Back and Enjoy" desc="We will suggest films that your entire friend group might like. Say goodbye to arguing about what films to watch!"/>
    </SwiperSlide>
    <SwiperSlide>
      <HeroSlideItem aboveTitle={aboveTitle} title="Sign Up Now!" desc="Create an account now to get started."/>
    </SwiperSlide>
  </Swiper>;
}

function HeroSlideItem(props) {
  return <Box sx={{height: "93vh"}} >
    <Container maxWidth="xl">
      <Box sx={{pt: 30, maxWidth: 0.4}}>
        <Typography fontSize="1.5rem" fontWeight={500} mt={2}>{props.aboveTitle}</Typography>
        <Typography variant="h2" fontSize="5rem" fontWeight={700} lineHeight={1}>{props.title}</Typography>
        <Typography fontWeight={700} mt={2}>{props.desc}</Typography>
      </Box>
    </Container>
  </Box>;
}
