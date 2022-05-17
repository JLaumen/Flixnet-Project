import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";
import {Box, Container, Typography} from "@mui/material";

import {Keyboard, Mousewheel, Navigation, Pagination} from "swiper";

export default function HeroSlide() {
    return (
        <Swiper
            slidesPerView={1}
            navigation={true}
            pagination={true}
            mousewheel={{
                forceToAxis: true
            }}
            keyboard={true}
            modules={[Navigation, Pagination, Mousewheel, Keyboard]}
            className="mySwiper"
        >
            {[...Array(10).keys()].map(n => <SwiperSlide key={n}>
                <Box sx={(theme) => ({height: "100vh", backgroundColor: theme.palette.primary.main})} >
                    <Container>
                        <Typography variant={"h2"}>Film</Typography>
                        <Typography>Cool film</Typography>
                    </Container>
                </Box>
            </SwiperSlide>)}
        </Swiper>
    );
}
