import React from "react";
import {Routes, Route, Navigate} from "react-router-dom";

import {createTheme, CssBaseline, ThemeProvider} from "@mui/material";

import Header from "./components/header/Header"
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import "./App.scss";
import AuthContext from "./AuthContext";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      light: "#6f80ff",
      main: "#2954df",
      dark: "#002cac",
      contrastText: "#fff"
    }
  },
  typography: {
    fontFamily: "Montserrat, sans-serif"
  },
  components: {
    MuiButton: {
      defaultProps: {
        size: 'medium',
        disableRipple: true
      }
    },
    MuiIconButton: {
      defaultProps: {
        size: 'medium',
        disableRipple: true
      }
    },
    MuiButtonBase: {
      defaultProps: {
        size: 'medium',
        disableRipple: true
      }
    },
    MuiToolbar: {
      defaultProps: {
        variant: 'regular'
      }
    }
  }
});

function App() {
  const [accessToken, setAccessToken] = React.useState();

  return <ThemeProvider theme={theme}>
    <AuthContext.Provider value={{accessToken, setAccessToken}}>
      <CssBaseline />
      <Routes>
        <Route element={<Header />}>
          <Route path="/" element={<HomePage />} />

          {/* Dummy pages to demonstrate menu */}
          <Route path="/films" />
          <Route path="/series" />

          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace={true} />}/>
        </Route>
      </Routes>
    </AuthContext.Provider>
  </ThemeProvider>;
}

export default App;
