const express = require("express");
const path = require("path");

const PORT = 8000;

const app = express();
app.use("/", express.static(path.join(__dirname, "/../client/public/")));
app.use("/dist", express.static(path.join(__dirname, "/../client/dist/")));
app.listen(PORT);
