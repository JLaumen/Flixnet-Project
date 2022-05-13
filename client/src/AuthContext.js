import React from "react";

const AuthContext = React.createContext({
  accessToken: "",
  setAccessToken: (x) => {}
});

export default AuthContext;
