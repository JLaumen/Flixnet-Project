/*
Main file. Registers parts of the API to Express.
 */

import express from "express";
import url from "url";
import history from "connect-history-api-fallback";

import api from "./api/api.mjs";

const PORT = 8000;

const app = express();

// Serve API
app.use("/api", [api]);

// Serve client
app.use("/dist", express.static(url.fileURLToPath(new URL("../client/dist", import.meta.url))));
app.use(history());
app.use(express.static(url.fileURLToPath(new URL("../client/public", import.meta.url))));

app.listen(PORT);
