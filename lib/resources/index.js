'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

module.exports = (client) => ({
  account: require('./account')(client),
  products: require('./products')(client),
  tasks: require('./tasks')(client),
  agents: require('./agents')(client),
  templates: require('./templates')(client),
  companies: require('./companies')(client),
  protocols: require('./protocols')(client),
  runs: require('./runs')(client),
  billing: require('./billing')(client),
  workspace: require('./workspace')(client),
  tools: require('./tools')(client),
  social: require('./social')(client),
  ads: require('./ads')(client),
  radar: require('./radar')(client),
  bookings: require('./bookings')(client),
  mcp: require('./mcp')(client),
  meta: require('./meta')(client),
});
