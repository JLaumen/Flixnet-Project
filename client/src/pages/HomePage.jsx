/*
This is the home page for the app. Some other components redirect to this page
if the user is not logged in.

The page contains a hero slide. This hero slide takes up most of the space
when the user first visits the app. It gives an overview of what users can use
the app for and invites new users to create an account.

When users scroll down, they can see four carousels, each displaying a
different category of films and series. These categories are loaded from the
TMDb API and as such, they will be different if the user visits the app at a
later time.

In some cases, React router may decide not to unmount this component. One
disadvantage of this is that the top of the page may not always be displayed
when the user switches from another long page such as CatalogPage or DetailPage.
To solve this, the component will ensure that the view is automatically
scrolled up every time the component is mounted.

All the content in this component is inside a Container from MaterialUI. It will
center the content with some empty space on both sides. This is to make things a
bit easier on the eyes of users with very wide screens.
*/

import React from "react";
import "swiper/scss";
import HeroSlide from "../components/HeroSlide.jsx";
import Carousel from "../components/Carousel.jsx"
import {Container} from "@mui/material";

export default function HomePage() {
  React.useEffect(() => window.scrollTo(0, 0), []);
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
