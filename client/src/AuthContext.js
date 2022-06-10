/*
Context to contain access tokens and user profile data.
 */

import React from "react";

const AuthContext = React.createContext({
  accessToken: "",
  setAccessToken: (x) => {},
  refreshProfile: () => {}
});

export default AuthContext;
