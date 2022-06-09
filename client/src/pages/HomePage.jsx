import React from "react";
import "swiper/scss";
import HeroSlide from "../components/hero-slide/HeroSlide";
import Carousel from "../components/carousel/Carousel"
import {Button, Container, IconButton} from "@mui/material";
import {DeleteForever} from "@mui/icons-material";

export default function HomePage() {
  window.scrollTo(0,0);
  return <>
    <HeroSlide/>
    <Container maxWidth="xl">
      <Carousel title="Trending films" category="film" type="popular"/>
      <Carousel title="Top Rated films" category="film" type="top_rated"/>
      <Carousel title="Trending series" category="series" type="popular"/>
      <Carousel title="Top Rated series" category="series" type="top_rated"/>
    </Container>
  </>;
}
