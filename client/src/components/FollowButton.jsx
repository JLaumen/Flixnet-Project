/*
Button for authenticated users to follow or unfollow one specific user.
Used in FollowerDialog and UserPage.
 */

import {PersonAdd, PersonRemove} from "@mui/icons-material";
import {Button} from "@mui/material";
import React from "react";
import AuthContext from "../AuthContext.js";

export default (props) => {
  const {user, onFinish, ...rest} = props;
  const auth = React.useContext(AuthContext);

  // No following yourself
  if (!auth.user || auth.user.username === user.username) return null;

  const onFollowClick = () => {
    fetch("/api/user/"+user.username+"/follow", {
      headers: {"Authorization": "Bearer " + auth.accessToken},
      method: "post",
      body: new URLSearchParams({follow: !user.following})
    }).then(() => onFinish()).catch(() => {});
  };

  return <Button {...rest} onClick={onFollowClick} variant="contained" startIcon={user.following ? <PersonRemove/> : <PersonAdd/>}>
    {user.following ? "Unfollow" : "Follow"}
  </Button>;
}
