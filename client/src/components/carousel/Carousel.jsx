import React, {useEffect, useState} from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/scss";

import {Box, Button, CircularProgress, Grid, Typography} from "@mui/material";

import {Keyboard, Mousewheel, Navigation, Pagination} from "swiper";
import {MovieItem} from "../movie-item/MovieItem";
import {NavLink, useParams} from "react-router-dom";

function Carousel(props) {

  const category = props.category;
  const type = props.type
  const [items, setItems] = useState(null);

  useEffect(() => {
    fetch("/api/" + category + "/" + type + "/1")
        .then(response => response.json())
        .then(json => setItems(json))
        .catch(err => {
          /* handle hier trouwens even je errors, als iemand plotseling offline is wil je niet dat dingen ontploffen */
        });
  }, [category]);


    return ( <><Box sx={{mb: 4}}>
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
            {
                items? items.results.map((item, i) => <SwiperSlide key={i}><MovieItem item={item} category={category}/></SwiperSlide>) : <><CircularProgress /></>
            }
        </Swiper>

        </Box>

        </>
    );
}

export default Carousel;
