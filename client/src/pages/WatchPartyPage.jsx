import React from "react";
import "swiper/scss";
import {
    Autocomplete,
    Box,
    Button,
    Checkbox,
    CircularProgress,
    Container,
    LinearProgress,
    TextField,
    Toolbar,
    Typography
} from "@mui/material";
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import Grid from '@mui/material/Grid';
import WatchPartyItem from "../components/WatchPartyItem.jsx";
import AuthContext from "../AuthContext.js";
import {Navigate} from "react-router-dom";

const icon = <CheckBoxOutlineBlankIcon fontSize="small"/>;
const checkedIcon = <CheckBoxIcon fontSize="small"/>;

export default () => {

    const auth = React.useContext(AuthContext);
    if (!auth.accessToken) return <Navigate to={"/"}/>;

    const [isClicked, setIsClicked] = React.useState(false);    // True if button to start calculator has been clicked
    const [progress, setProgress] = React.useState(0);          // Progress of loading-bar
    const [buffer, setBuffer] = React.useState(0);              // Buffer of loading-bar
    const [filmList, setFilmList] = React.useState([]);         // List of optimal movies as ID
    const [filmItemList, setFilmItemList] = React.useState([]); // List of optimal movies as FilmItem
    const [matchRatio, setMatchRatio] = React.useState(0);      // Ratio of how many users want to see the optimal movie
    const [hasFetched, setHasFetched] = React.useState(false);

    if(!hasFetched) {
        globalThis.following = [];
        globalThis.selectedUsers = [];
        globalThis.options = [];
        globalThis.friends = [];
        fetch("/api/user/"+auth.user.username+"/following", {
            headers: {"Authorization": "Bearer " + auth.accessToken}
        })
            .then((r) => r.json())
            .then(json => {following = json.following;
                handleFollowers();
                setHasFetched(true);})
            .catch(() => {});
    }


    function handleFollowers() {
        for (const option of following) {
            friends.push({label: option.username});
        }
        for (const option of friends) {
            const firstLetter = option.label[0].toUpperCase();
            options.push({
                firstLetter: /\d/.test(firstLetter) ? '0-9' : firstLetter,
                ...option,
            });
        }
        setProgress(0); // Force update
    }

    /*
    onClick function of "Start" button.
    Toggles isClicked and calls the calculator.
    Sets filmItemList to value returned from watchPartyCalculator.
     */
    const handleValue = () => {
        if (!isClicked) {
            watchPartyCalculator().then(itemList => setFilmItemList(itemList));
        }
        setIsClicked(true);
    }

    /*
    Main function to calculate the optimal film.
    This could be separate functions for readability, but doing it this way made it much simpler to deal with promises.
    Sets filmList to a list of optimal films.
    Sets matchRatio to the ratio of matches with the optimal film and selected users.
    Return: a list of optimal films as FilmItems in JSON.
     */
    async function watchPartyCalculator() {
        let userList = handleSelectedUsers(selectedUsers);
        let potentialFilms = [];
        // Fetch all potential films from the selected users' watchlists
        for (let user of userList) {
            let watchlist = await fetch("api/user/" + user + "/watchlist/film")
                .then(response => response.json())
                .catch(ignore => {
                    alert("Error connecting to the server. Please check your internet connection!");
                });
            potentialFilms.push(...watchlist.watchlist);
        }
        let bestFilmList = [];
        let count = 0;
        let bestFilmCount = 0;
        // Find amount of occurrences of each film in all watchlists
        for (const film1 of potentialFilms) {
            for (const film2 of potentialFilms) {
                if (film1.id === film2.id) {
                    count++;
                }
            }
            if (count === bestFilmCount && !bestFilmList.includes(film1.id)) {
                bestFilmList.push(film1.id);
            } else if (count > bestFilmCount) {
                bestFilmList = [film1.id];
                bestFilmCount = count;
            }
            count = 0;
        }
        setFilmList(bestFilmList);
        setMatchRatio((bestFilmCount) / userList.length);

        const itemList = [];
        // Fetch all MovieItems from the TMDB API
        for (const film of bestFilmList) {
            const item = await fetch("/api/film/" + film.toString()+"/0")
                .then(response => response.json())
                .catch(ignore => alert("Error connecting to the server. Please check your internet connection!"));
            itemList.push(item);
        }
        return itemList;
    }

    /*
    Fills loading-bar by a totally not random amount.
     */
    const progressRef = React.useRef(() => {
    });
    React.useEffect(() => {
        progressRef.current = () => {
            if (isClicked && progress < 100) {
                const diff = Math.random() * 20;
                const diff2 = Math.random() * 20;
                setProgress(progress + diff);
                setBuffer(progress + diff + diff2);
            }
        };
    });

    React.useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setInterval(() => {
            progressRef.current();
        }, 500);

        return () => {
            clearInterval(timer);
        };
    }, []);

    /*
    Input: a list of users in pesky JSON format.
    Output: a list of users as nice strings.
     */
    function handleSelectedUsers(array) {
        let output = [];
        for (const item of array) {
            output.push(item.label);
        }
        return output;
    }


    return <>
        <Toolbar/>
        <Container maxWidth="xl" sx={{mt: 10}}>
            <Grid container spacing={2} sx={{mt: 15}}>
                <Grid item xs={5}>
                    <Box>
                        <Autocomplete
                            multiple
                            options={options.sort((a, b) => -b.firstLetter.localeCompare(a.firstLetter))}
                            groupBy={(option) => option.firstLetter}
                            getOptionLabel={(option) => option.label}
                            filterSelectedOptions
                            onChange={(event, newValue) => {
                                selectedUsers = newValue;
                                setIsClicked(false);
                                setProgress(0);
                                setBuffer(0);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Invite Friends"
                                />
                            )}
                        />
                        <Autocomplete
                            multiple
                            options={providers}
                            disableCloseOnSelect
                            getOptionLabel={(option) => option.label}
                            renderOption={(props, option, {selected}) => (
                                <li {...props}>
                                    <Checkbox
                                        icon={icon}
                                        checkedIcon={checkedIcon}
                                        style={{marginRight: 8}}
                                        checked={selected}
                                    />
                                    {option.label}
                                </li>
                            )}
                            sx={{mt: 2}}
                            renderInput={(params) => (
                                <TextField {...params} label="Watching Providers"/>
                            )}
                        />
                        <Button fullWidth variant="contained" onClick={handleValue}
                                sx={{mt: 4, fontSize: '1.2rem'}}>Select
                        </Button>
                    </Box>
                </Grid>
                <Grid item xs={7}>
                    <Box sx={(theme) => ({p: 6, borderRadius: '30px', backgroundColor: theme.palette.divider})}>
                        <Typography variant={"h2"} sx={{fontSize: '3rem', fontWeight: 700, lineHeight: 1}}>
                            Click and Go
                        </Typography>
                        <Typography sx={{fontWeight: 500, mt: 2, fontSize: '1rem'}}>
                            Invite your friends for a Watch Party. Select the watching providers of you all. Press the
                            button to receive a perfect
                            recommendation for all of you.
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Box sx={{mt: 6}}>
                {
                    isClicked && progress < 100 ?
                        <>
                            <LinearProgress variant="buffer" value={progress} valueBuffer={buffer}/>
                            <Typography sx={{
                                m: 'auto',
                                mt: 10,
                                p: 3,
                                backgroundColor: 'divider',
                                width: 0.4,
                                borderRadius: '15px',
                                textAlign: 'center'
                            }}>
                                Our advanced AI is calculating the best film suitable to all of you using DEEP LEARNING.
                                One moment please, this may take a while.
                                <CircularProgress sx={{mt: 3}}/>
                            </Typography>
                        </>
                        :
                        <>
                        </>
                }
                {
                    progress > 100 ?
                        <>
                            <Typography fontWeight={700} fontSize="1.1rem" sx={{mb: "1.1rem"}}>
                                Based on your watchlists, we recommend watching the following movies:
                            </Typography>
                            <Grid container spacing={2}>
                                {filmItemList.map((film, key) => <Grid item xs={12} sm={12} md={6}><WatchPartyItem
                                    title={film.title}
                                    backdrop={film.backdrop_path}
                                    to={`/film/${film.id}`}
                                    score={Math.round(Math.min((matchRatio * 4 + 6 + 0.01 * (filmList.length - key + 1) ** 2 + Number.EPSILON) * 100, 1000)) / 100
                                    }/></Grid>)}
                            </Grid>
                        </>
                        :
                        <>
                        </>
                }
            </Box>
        </Container>
    </>;
}

// const friends = [
//     {label: 'Job Toby'},
//     {label: 'Mart Koster'},
//     {label: 'Jasper Laumen'},
//     {label: 'Simon Ruiz'},
//     {label: 'Josien van den Tempel'},
//     {label: "Merlijn Vleugels"},
//     {label: 'Tanja Muller'},
//     {label: 'Merijn Spitters'}]

const providers = [
    {label: 'Netflix'},
    {label: 'HBO Max'},
    {label: 'Paramount+'},
    {label: 'Hulu'},
    {label: 'Disney+'},
    {label: "Apple TV"},
    {label: 'Amazon Prime'}]
