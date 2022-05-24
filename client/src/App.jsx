import React from "react";
import {Routes, Route, Navigate} from "react-router-dom";

import {CssBaseline, ThemeProvider} from "@mui/material";

import Header from "./components/header/Header"
import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import AuthContext from "./AuthContext";
import CatalogPage from "./pages/CatalogPage";
import DetailPage from "./pages/DetailPage";
const theme = require("./theme");

function App() {
  const [accessToken, setAccessToken] = React.useState();

  return <ThemeProvider theme={theme}>
    <AuthContext.Provider value={{accessToken, setAccessToken}}>
      <CssBaseline />
      <Routes>
        <Route element={<Header />}>
          <Route path="/" element={<HomePage />} />

          {/* Dummy pages to demonstrate menu */}
          <Route path="/films" element={<CatalogPage/>}/>
          <Route path="/series" />

          <Route path="/:category/search/:keyword" element={<CatalogPage />} />

          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/:category/:id" element={<DetailPage />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace={true} />}/>
        </Route>
      </Routes>
    </AuthContext.Provider>
  </ThemeProvider>;
}

export default App;
  