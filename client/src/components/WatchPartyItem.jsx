import React from "react";
import {Box, Typography} from "@mui/material";
import {Link} from "react-router-dom";

export const WatchPartyItem = props => <Link to={props.to} style={{textDecoration: "none"}}>
    <Box p={2} position={"relative"} minHeight="15rem">
        <Box position={"absolute"} top={0} left={0}
             height={"100%"} width={"100%"}
             borderRadius={1}
             sx={{
                 maskImage: "linear-gradient(to right, rgba(0, 0, 0, 0.1) 0%, #000)",
                 background: `url(https://image.tmdb.org/t/p/original/${props.backdrop}) no-repeat center 25%`,
                 backgroundSize: "100% auto"
             }}
        />
        <Typography position={"relative"} zIndex={1}
                    fontWeight={700} fontSize="1.1rem"
                    sx={theme => ({
                        transition: theme.transitions.create(["color"]), color: theme.palette.common.white, ":hover": {
                            color: theme.palette.primary.main
                        }
                    })}>
            {props.title}
        </Typography>
        <Typography position={"relative"} zIndex={1} fontWeight={500} fontSize="0.8rem" sx={theme => ({
            transition: theme.transitions.create(["color"]), color: theme.palette.common.white,
        })}>
            Matching Score: {props.score}
        </Typography>
    </Box>
</Link>;

