import React, {useState} from "react";
import {Routes, Route, Navigate} from "react-router-dom";

import {createTheme, CssBaseline, ThemeProvider} from "@mui/material";

import Layout from "./Layout";
import HomePage from "./HomePage";
import SignupPage from "./SignupPage";
import LoginPage from "./LoginPage";
import "./App.scss";
import AuthContext from "./AuthContext";

const theme = createTheme({
  palette: {
    mode: "dark"
  },
  components: {
    MuiButton: {
      defaultProps: {
        size: 'medium'
      }
    },
    MuiFilledInput: {
      defaultProps: {
        margin: 'normal'
      }
    },
    MuiFormControl: {
      defaultProps: {
        margin: 'normal'
      }
    },
    MuiFormHelperText: {
      defaultProps: {
        margin: 'normal'
      }
    },
    MuiIconButton: {
      defaultProps: {
        size: 'medium'
      }
    },
    MuiInputBase: {
      defaultProps: {
        margin: 'normal'
      }
    },
    MuiInputLabel: {
      defaultProps: {
        margin: 'normal'
      }
    },
    MuiListItem: {
      defaultProps: {
        dense: false
      }
    },
    MuiOutlinedInput: {
      defaultProps: {
        margin: 'normal'
      }
    },
    MuiFab: {
      defaultProps: {
        size: 'medium'
      }
    },
    MuiTable: {
      defaultProps: {
        size: 'medium'
      }
    },
    MuiTextField: {
      defaultProps: {
        margin: 'dense'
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
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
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
