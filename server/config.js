let config;
try {
  config = require("../config.json");
} catch {
  config = {};
}

module.exports = config;
