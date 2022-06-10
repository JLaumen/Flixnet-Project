/*
Component to display similar items to a film or series
 */

import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";
import {Box, Button, Typography} from "@mui/material";
import {Keyboard, Mousewheel, Navigation, Pagination} from "swiper";
import {MediaItem} from "./MediaItem.jsx";
import {NavLink} from "react-router-dom";

export default (props) => {
  const category = props.category;
  const items = props.items;

  return <Box sx={{mb: 4}}>
    <Box sx={{display: 'flex', justifyContent: 'space-between',py: 2}}>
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
        className="mySwiper"
    >
      {items ? items.results.map((item, i) => <SwiperSlide key={i}><MediaItem item={item} category={category}/></SwiperSlide>) : ""}
    </Swiper>
  </Box>;
}
