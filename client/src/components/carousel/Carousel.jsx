import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";

import {Box, Button, Grid, Typography} from "@mui/material";

import {Keyboard, Mousewheel, Navigation, Pagination} from "swiper";
import {MovieItem} from "../movie-item/MovieItem";

function Carousel(props) {
    const item = props.item;

    return ( <><Box sx={{mb: 4}}>
            <Box sx={{display: 'flex', justifyContent: 'space-between',py: 2}}>
            <Typography variant={"h2"} sx={{fontSize: '1.5rem', fontWeight: 700}}>{props.title}</Typography>
            <Button variant="outlined">View More</Button>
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
            {Array.from(Array(40)).map((_, i) => (
                <SwiperSlide key={i}>
                    <MovieItem item={item}/>
                </SwiperSlide>
            ))}
        </Swiper>
        </Box>
        </>
    );
}

export default Carousel;
