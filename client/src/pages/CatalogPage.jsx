import React from "react";

import {Box, Button, Container, IconButton, TextField, Toolbar} from "@mui/material";
import {MovieGrid} from "../components/movie-grid/MovieGrid";
import {Search} from "@mui/icons-material";

export default function CatalogPage() {
    window.scrollTo(0,0);
    return <>
        <Toolbar/>
        <Container maxWidth="xl" sx={{mt: 10}}>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', width: '22.5vw'}}>
                <TextField
                    label="Enter keyword"
                    id="outlined-size-small"
                    size="small"
                    sx={{width: '20vw'}}
                />
                <IconButton sx={(theme) => ({color: theme.palette.common.white, backgroundColor: theme.palette.primary.main})} component="span">
                    <Search/>
                </IconButton>
            </Box>
            <Box sx={{my: 4}}>
                <MovieGrid/>
            </Box>
            <Box sx={{display: 'flex', justifyContent: 'center', my: 4}}>
                <Button variant="outlined">Load more</Button>
            </Box>
        </Container>
    </>;
}
