import React from "react";
import {Routes, Route, Navigate} from "react-router-dom";

import {CssBaseline, ThemeProvider} from "@mui/material";

import Header from "./components/header/Header"
import HomePage from "./pages/HomePage";
import AuthContext from "./AuthContext";
import CatalogPage from "./pages/CatalogPage";
import DetailPage from "./pages/DetailPage";
import WatchPartyPage from "./pages/WatchPartyPage";
import theme from "./theme.js";
import UserPage from "./pages/UserPage";
import WatchlistPage from "./pages/WatchlistPage";

function App() {
  const [accessToken, setAccessToken] = React.useState();

  return <ThemeProvider theme={theme}>
    <AuthContext.Provider value={{accessToken, setAccessToken}}>
      <CssBaseline />
      <Routes>
        <Route element={<Header />}>
          <Route path="/" element={<HomePage />} />

          <Route path="/:category" element={<CatalogPage />}/>
          <Route path="/:category/genre/:genre_id" element={<CatalogPage />}/>

          <Route path="/:category/search/:keyword" element={<CatalogPage />} />
          <Route path="/:category/:id" element={<DetailPage />} />

          <Route path="/watchlist" element={<WatchlistPage />} />

          <Route path="/watchparty" element={<WatchPartyPage />} />

          <Route path="/user/:username" element={<UserPage />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace={true} />}/>
        </Route>
      </Routes>
    </AuthContext.Provider>
  </ThemeProvider>;
}

export default App;
  