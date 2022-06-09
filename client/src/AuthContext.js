import React from "react";

const AuthContext = React.createContext({
  accessToken: "",
  setAccessToken: (x) => {},
  refreshProfile: () => {}
});

export default AuthContext;
