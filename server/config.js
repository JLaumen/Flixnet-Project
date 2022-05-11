let local;
try {
  local = require("../config/local.json");
} catch {
  local = {};
}

module.exports = { ...require("../config/default.json"), ...local };
