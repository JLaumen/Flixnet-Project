/*
Loads configuration options from config.json if it exists.
 */

const config = await import("../config.json", {assert: {type: "json"}})
    .catch(() => ({default: {}})); // return empty object on fail

export default config.default;
