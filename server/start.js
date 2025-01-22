require("@babel/register")({
  presets: ["@babel/preset-env"],
  "plugins": [
      ["@babel/transform-runtime"]
  ]
});

module.exports = require('./server.js')
# updated 2025-01-22T14:42:45
