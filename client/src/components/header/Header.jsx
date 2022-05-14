import React from "react";
import {Outlet, NavLink} from "react-router-dom";

import {
    AppBar, Avatar,
    Box,
    ButtonBase,
    styled,
    Toolbar,
    Typography,
    useScrollTrigger
} from "@mui/material";
import AuthContext from "../../AuthContext";

function MenuButton(props) {
    const Line = styled("span")(({theme}) => ({
        position: "absolute",
        top: "1.5rem",
        left: 0,
        height: 2,
        transition: theme.transitions.create(["width", "background-color"]),
        backgroundColor: theme.palette.primary.main,
        width: 0,
        ".active > &": {
            width: "100%"
        }
    }));
    return <ButtonBase component={NavLink} to={props.to} sx={{mx: 3, my: 1}}>
        <Typography variant="button">{props.children}</Typography>
        <Line/>
    </ButtonBase>;
}

export default function Layout() {
    const auth = React.useContext(AuthContext);

    const scrollTrigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 100
    });

    return <>
        {/* AppBar elevation is animated, but opacity is not. Just disable elevation for now */}
        <AppBar
            color={scrollTrigger ? "primary" : "transparent"}
            elevation={0}
            position="fixed"
        >
            <Toolbar>
                <Box sx={{flexGrow: 1}}>
                    <MenuButton to="/">Flixnet</MenuButton>
                </Box>
                <Box sx={{flexShrink: 0}}>
                    <MenuButton to="/films">Films</MenuButton>
                    <MenuButton to="/series">Series</MenuButton>
                    {auth.accessToken
                        ? <>
                            <Avatar />
                        </>
                        : <>
                            <MenuButton to="/signup">Sign Up</MenuButton>
                            <MenuButton to="/login">Log In</MenuButton>
                        </>
                    }
                </Box>
            </Toolbar>
        </AppBar>
        <Toolbar />

        <Outlet />
    </>
}
