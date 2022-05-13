import React from "react";
import {Routes, Route, Navigate} from "react-router-dom";

import {CssBaseline} from "@mui/material";

import Layout from "./Layout";
import HomePage from "./HomePage";
import SignupPage from "./SignupPage";
import LoginPage from "./LoginPage";
import "./App.scss";

function App() {
  return <>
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
  </>;
}

export default App;
