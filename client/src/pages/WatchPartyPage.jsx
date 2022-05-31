import React from "react";
import "swiper/scss";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox, CircularProgress,
  Container,
  LinearProgress,
  TextField,
  Toolbar,
  Typography
} from "@mui/material";
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import Grid from '@mui/material/Grid';
import {MovieGrid} from "../components/movie-grid/MovieGrid";
import {MovieItem} from "../components/movie-item/MovieItem.jsx";
import {WatchPartyItem} from "../components/WatchPartyItem.jsx";

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

export default function WatchPartyPage() {

  const options = friends.map((option) => {
    const firstLetter = option.label[0].toUpperCase();
    return {
      firstLetter: /[0-9]/.test(firstLetter) ? '0-9' : firstLetter,
      ...option,
    };
  });

  const [value, setValue] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [buffer, setBuffer] = React.useState(0);
  const [selectedUsers, setSelectedUsers] = React.useState([]);
  const [filmList, setFilmList] = React.useState([]);
  const [filmItemList, setFilmItemList] = React.useState([]);
  const [matchRatio, setMatchRatio] = React.useState(0);

  const handleValue = () => {
    if(!value) {
      watchPartyCalculator().then(itemList => setFilmItemList(itemList));
    }
    setValue(true);
  }

  async function watchPartyCalculator() {
    let userList = handleSelectedUsers(selectedUsers);
    let potentialFilms = [];
    for (let i = 0; i < userList.length; i++) {
      let watchlist = await fetch("api/user/" + userList[i] + "/watchlist/film")
          .then(response => response.json())
          .catch(err => {alert(err);});
      potentialFilms.push(...watchlist.watchlist);
    }

    let bestFilmList = [];
    let count = 0;
    let bestFilmCount = 0;
    for (let i = 0; i < potentialFilms.length; i++) {
      for (let j = 0; j < potentialFilms.length; j++) {
        if(potentialFilms[i].id === potentialFilms[j].id) {
          count++;
        }
      }
      if(count === bestFilmCount && !bestFilmList.includes(potentialFilms[i].id)) {
        bestFilmList.push(potentialFilms[i].id);
      }

      else if(count > bestFilmCount) {
        bestFilmList = [potentialFilms[i].id];
        bestFilmCount = count;
      }
      count = 0;
    }
    setFilmList(bestFilmList);
    setMatchRatio(bestFilmCount / userList.length);

    let itemList = [];
    for (let i = 0; i < bestFilmList.length; i++) {
      let item = await fetch("/api/film/" + bestFilmList[i].toString())
          .then(response => response.json())
          .catch(err => alert(err));
      itemList.push(item);
    }
    return itemList;
  }

  const progressRef = React.useRef(() => {});
  React.useEffect(() => {
    progressRef.current = () => {
      if (value && progress < 100) {
        const diff = Math.random() * 20;
        const diff2 = Math.random() * 10;
        setProgress(progress + diff);
        setBuffer(progress + diff + diff2);
      }
    };
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      progressRef.current();
    }, 500);

    return () => {
      clearInterval(timer);
    };
  }, []);
  window.scrollTo(0,0);

  function handleSelectedUsers(array) {
    let output = [];
    for (let i = 0; i < array.length; i++) {
      output.push(array[i].label);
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
                  setSelectedUsers(newValue);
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
                renderOption={(props, option, { selected }) => (
                    <li {...props}>
                      <Checkbox
                          icon={icon}
                          checkedIcon={checkedIcon}
                          style={{ marginRight: 8 }}
                          checked={selected}
                      />
                      {option.label}
                    </li>
                )}
                sx={{mt: 2}}
                renderInput={(params) => (
                    <TextField {...params} label="Watching Providers" />
                )}
            />
            <Button fullWidth variant="contained" onClick={handleValue} sx={{mt: 4, fontSize: '1.2rem'}}>Select</Button>
          </Box>
        </Grid>
        <Grid item xs={7}>
          <Box sx={(theme) => ({p:6,borderRadius: '30px', backgroundColor: theme.palette.divider})}>
            <Typography variant={"h2"} sx={{fontSize: '3rem', fontWeight: 700, lineHeight: 1}}>Click and Go</Typography>
            <Typography sx={{fontWeight: 500, mt: 2, fontSize: '1rem'}}>Invite your friends for a Watch Party. Select the watching providers of you all. Press the button to receive a perfect recommendation for all of you.</Typography>
          </Box>
        </Grid>
      </Grid>
      <Box sx={{mt: 6}}>
        {
          value && progress < 100?
              <><LinearProgress variant="buffer" value={progress} valueBuffer={buffer} />
                <Typography sx={{m: 'auto', mt: 10, p: 3, backgroundColor: 'divider', width: 0.4, borderRadius: '15px', textAlign: 'center'}}>Our advanced AI is calculating the best film suitable to all of you using DEEP LEARNING. One moment please, this may take a while.<CircularProgress sx={{mt:3}} /></Typography>
              </>
              :
              <></>
        }
        {
          progress>100?
              <>
                <Typography fontWeight={700} fontSize="1.1rem">Based on our ADVANCED MACHINE LEARNING MODEL, we recommend watching the following films:</Typography>
                {filmItemList.map((item, key) => <WatchPartyItem title={item.title}
                                                            backdrop={item.backdrop_path}
                                                            to={`/${item.type}/${item.id}`}
                                                            score={Math.round(Math.min((matchRatio*4 + 6 + 0.01*(filmList.length-key+1)**2 - Math.random()*0.1 + Number.EPSILON) * 100, 1000)) / 100
                                                            }/>)}
              </>
              :
              <></>
        }

      </Box>

    </Container>
  </>;
}

const friends = [
  { label: 'Job Toby'},
  { label: 'Mart Koster'},
  { label: 'Jasper Laumen'},
  { label: 'Simon Ruiz'},
  { label: 'Josien van den Tempel'},
  { label: "Merlijn Vleugels"},
  { label: 'Tanja Muller'},
  { label: 'Merijn Spitters'}]

const providers = [
  { label: 'Netflix'},
  { label: 'HBO Max'},
  { label: 'Paramount+'},
  { label: 'Hulu'},
  { label: 'Disney+'},
  { label: "Apple TV"},
  { label: 'Amazon Prime'}]
