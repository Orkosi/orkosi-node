'use strict';

const { Orkosi } = require('./client');
const { OrkosiError, OrkosiConnectionError } = require('./errors');
const { version, apiVersion } = require('./version');

module.exports = Orkosi;
module.exports.Orkosi = Orkosi;
module.exports.default = Orkosi;
module.exports.OrkosiError = OrkosiError;
module.exports.OrkosiConnectionError = OrkosiConnectionError;
module.exports.version = version;
module.exports.apiVersion = apiVersion;
