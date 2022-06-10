/*
Dialog containing a user's followers and the users followed by this user.
 */

import React from "react";
import {Avatar, Dialog, DialogTitle, IconButton, List, ListItem, ListItemAvatar, ListItemButton, ListItemText, Tab, Tabs,} from "@mui/material";
import {Close} from "@mui/icons-material";
import FollowButton from "./FollowButton.jsx";
import AuthContext from "../AuthContext.js";
import {Link} from "react-router-dom";

export default function FollowerDialog(props) {
  const [tab, setTab] = React.useState(0);
  const [followers, setFollowers] = React.useState([]);
  const [following, setFollowing] = React.useState([]);

  const auth = React.useContext(AuthContext);

  const {open, onClose, username} = props;

  const refresh = () => {
    if (tab === 0) { // Followers
      fetch("/api/user/"+username+"/followers", {
        headers: {"Authorization": "Bearer " + auth.accessToken}
      })
          .then((r) => r.json())
          .then(json => setFollowers(json.followers))
          .catch(() => {});
    } else { // Following
      fetch("/api/user/"+username+"/following", {
        headers: {"Authorization": "Bearer " + auth.accessToken}
      })
          .then((r) => r.json())
          .then(json => setFollowing(json.following))
          .catch(() => {});
    }
  }

  React.useEffect(refresh, [tab]);

  return <Dialog open={open} onClose={onClose}>
    <IconButton sx={{position: 'absolute', top: theme => theme.spacing(3), right: theme => theme.spacing(3)}} onClick={onClose}>
      <Close/>
    </IconButton>
    <DialogTitle>People</DialogTitle>
    <Tabs
        value={tab}
        onChange={(e, val) => setTab(val)}
    >
      <Tab label="Followers" sx={{fontSize: '1.5rem'}}/>
      <Tab label="Following" sx={{fontSize: '1.5rem'}}/>
    </Tabs>
    <List sx={{width: "100%", height: "50vh", overflow: "scroll"}}>
      {[followers, following][tab].map((user, i) => {
        return <ListItem
            key={i}
            secondaryAction={<FollowButton user={user} onFinish={refresh}/>}
            disablePadding
        >
          <ListItemButton sx={{borderRadius: 5, my: 0}} component={Link} to={"/user/" + user.username} onClick={onClose}>
            <ListItemAvatar>
              <Avatar/>
            </ListItemAvatar>
            <ListItemText primary={user.display_name || user.username} secondary={user.display_name ? user.username : undefined}/>
          </ListItemButton>
        </ListItem>;
      })}
    </List>
  </Dialog>
}
