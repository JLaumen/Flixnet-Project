import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";

import {Box, Button, CircularProgress, Typography} from "@mui/material";

import {Keyboard, Mousewheel, Navigation, Pagination} from "swiper";
import {MovieItem} from "./MovieItem.jsx";
import {NavLink} from "react-router-dom";

function Carousel(props) {

  const category = props.category;
  const type = props.type
  const [items, setItems] = React.useState(null);

  React.useEffect(() => {
    fetch("/api/" + category + "/" + type + "/1")
        .then(response => response.json())
        .then(json => setItems(json))
        .catch(() => {});
  }, [category]);

  return <Box mb={4}>
    <Box display="flex" justifyContent="space-between" py={2}>
      <Typography variant={"h2"} sx={{fontSize: '1.5rem', fontWeight: 700}}>{props.title}</Typography>
      <Button variant="outlined" onClick={props.onClick} component={props.category ? NavLink : undefined} to={"/"+props.category}>View More</Button>
    </Box>
    <Swiper
        style={{
          "--swiper-navigation-color": "#fff",
          "--swiper-pagination-color": "#fff",
        }}
        slidesPerView={1}
        slidesPerGroupSkip={1}
        speed={800}
        loop={true}
        loopFillGroupWithBlank={true}
        navigation={true}
        breakpoints={{
          769: {
            slidesPerView: 6,
            slidesPerGroup: 6,
          },
        }}
        spaceBetween={10}
        mousewheel={{
          forceToAxis: true
        }}
        keyboard={true}
        modules={[Mousewheel, Keyboard, Pagination, Navigation]}
    >
      {items ? items.results.map((item, i) => <SwiperSlide key={i}><MovieItem item={item} category={category}/></SwiperSlide>) : <CircularProgress />}
    </Swiper>
  </Box>;
}

export default Carousel;
