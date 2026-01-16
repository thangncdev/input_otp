"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _input = require("./input.js");
Object.keys(_input).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _input[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _input[key];
    }
  });
});
var _regexp = require("./regexp.js");
Object.keys(_regexp).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (key in exports && exports[key] === _regexp[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _regexp[key];
    }
  });
});
//# sourceMappingURL=index.js.map