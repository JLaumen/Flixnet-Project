import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";
import {Paper, Typography} from "@mui/material";

export default function HomePage() {
  return (
      <Swiper slidesPerView={3}>
        {[...Array(10).keys()].map(n => <SwiperSlide key={n}>
          <Paper sx={(theme) => ({mx: theme.spacing()})} elevation={24}>
            <Typography variant={"h2"}>Film</Typography>
            <Typography>Cool film</Typography>
          </Paper>
        </SwiperSlide>)}
      </Swiper>

  );
}
