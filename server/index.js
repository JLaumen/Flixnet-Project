const express = require("express");
const history = require("connect-history-api-fallback");
const path = require("path");

const PORT = 8000;

const app = express();

app.use("/api", [require("./api/api")]);
app.use("/dist", express.static(path.join(__dirname, "../client/dist/")));

app.use(history());
app.use(express.static(path.join(__dirname, "../client/public/")));
app.listen(PORT);
