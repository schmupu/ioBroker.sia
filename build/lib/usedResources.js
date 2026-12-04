"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var usedResources_exports = {};
__export(usedResources_exports, {
  registerUsedResource: () => registerUsedResource
});
module.exports = __toCommonJS(usedResources_exports);
const USED_RESOURCES_FEATURE = "CONTROLLER_USED_RESOURCES";
async function registerUsedResource(adapter, type, data) {
  const resourceAdapter = adapter;
  if (typeof resourceAdapter.registerUsedResource !== "function" || typeof resourceAdapter.supportsFeature !== "function" || !resourceAdapter.supportsFeature.call(adapter, USED_RESOURCES_FEATURE)) {
    return false;
  }
  try {
    await resourceAdapter.registerUsedResource.call(adapter, type, data);
    return true;
  } catch (err) {
    adapter.log.warn(
      `Cannot report the used ${type} ${JSON.stringify(data)} to js-controller: ${err.message}`
    );
    return false;
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  registerUsedResource
});
//# sourceMappingURL=usedResources.js.map
