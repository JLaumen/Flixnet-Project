import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";

import {Box, Button, Typography} from "@mui/material";

import {Keyboard, Mousewheel} from "swiper";

function Carousel(props) {
    const item={};

    return ( <><Box sx={{mb: 4}}>
            <Box sx={{display: 'flex', justifyContent: 'space-between',py: 4}}>
            <Typography variant={"h2"} sx={{fontSize: '1.5rem', fontWeight: 700}}>{props.title}</Typography>
            <Button variant="outlined" sx={{borderColor: '#fff', borderRadius: '15px', height: 30, color: '#fff', border: 2}}>View More</Button>
            </Box>
        <Swiper
            slidesPerView={6}
            spaceBetween={10}
            mousewheel={{
                forceToAxis: true
            }}
            keyboard={true}
            modules={[Mousewheel, Keyboard]}
            className="mySwiper"
        >
            <SwiperSlide>
                <MovieItem item={item}/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
            <SwiperSlide>
                <MovieItem/>
            </SwiperSlide>
        </Swiper>
        </Box>
        </>
    );
}

function MovieItem(props) {
    return ( <>
        <Box sx={(theme) => ({height: "40vh", borderRadius: "15px", backgroundSize: 'cover', backgroundPosition: 'center', backgroundImage: 'url(\'https://image.tmdb.org/t/p/original//or06FN3Dka5tukK1e9sl16pB3iy.jpg\')'})} >

        </Box>
            <Typography sx={{fontSize: '1.1rem', fontWeight: 700, py: 1}}>Avengers: Endgame</Typography>
        </>
    );
}

export default Carousel;
