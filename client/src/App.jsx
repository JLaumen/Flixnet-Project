/*
Main component. Stores API access tokens and user data and contains React router routes to other components.
 */

import React from "react";
import {Routes, Route, Navigate} from "react-router-dom";

import {CssBaseline, ThemeProvider} from "@mui/material";

import Layout from "./Layout.jsx"
import HomePage from "./pages/HomePage";
import AuthContext from "./AuthContext";
import CatalogPage from "./pages/CatalogPage";
import DetailPage from "./pages/DetailPage";
import WatchPartyPage from "./pages/WatchPartyPage";
import theme from "./theme.js";
import UserPage from "./pages/UserPage";
import WatchlistPage from "./pages/WatchlistPage";
import SettingsPage from "./pages/SettingsPage.jsx";

function App() {
  const [authData, setAuthData] = React.useState({});

  const refreshProfile = () => {
    if (!authData.accessToken) {
      setAuthData({...authData, user: undefined});
      return;
    }

    fetch("/api/me", {
      headers: {"Authorization": "Bearer " + authData.accessToken}
    })
        .then(response => response.json())
        .then(user => setAuthData({...authData, user}))
        .catch(() => setAuthData({...authData, user: undefined}));
  };

  React.useEffect(refreshProfile, [authData.accessToken]);

  const setAccessToken = token => {
    if (!token) {
      setAuthData({accessToken: ""});
      return;
    }

    setAuthData({accessToken: token});
  };

  return <ThemeProvider theme={theme}>
    <AuthContext.Provider value={{accessToken: authData.accessToken, setAccessToken, user: authData.user, refreshProfile}}>
      <CssBaseline />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />

          <Route path="/film" element={<CatalogPage category="film"/>}/>
          <Route path="/film/genre/:genre_id" element={<CatalogPage category="film"/>}/>
          <Route path="/film/search/:keyword" element={<CatalogPage category="film"/>} />
          <Route path="/film/:id" element={<DetailPage category="film"/>} />

          <Route path="/series" element={<CatalogPage category="series"/>}/>
          <Route path="/series/genre/:genre_id" element={<CatalogPage category="series"/>}/>
          <Route path="/series/search/:keyword" element={<CatalogPage category="series"/>} />
          <Route path="/series/:id" element={<DetailPage category="series"/>} />

          <Route path="/watchlist" element={<WatchlistPage />} />

          <Route path="/watchparty" element={<WatchPartyPage />} />

          <Route path="/settings" element={<SettingsPage/>}/>

          <Route path="/user/:username" element={<UserPage />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace={true} />}/>
        </Route>
      </Routes>
    </AuthContext.Provider>
  </ThemeProvider>;
}

export default App;
