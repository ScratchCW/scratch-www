(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["ScratchStorage"] = factory();
	else
		root["ScratchStorage"] = factory();
})(self, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 533:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/**
 * @param {Response} response the response from fetch()
 * @returns {boolean} true if the response is a "null response" where we successfully talked to the
 * source, but the source has no data for us.
 */
const isNullResponse = response =>
// can't access, eg. due to expired/missing project token
response.status === 403 ||
// assets does not exist
// assets.scratch.mit.edu also returns 503 for missing assets
response.status === 404 || response.status === 503;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (isNullResponse);

/***/ }),

/***/ 745:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RequestMetadata: () => (/* binding */ RequestMetadata),
/* harmony export */   applyMetadata: () => (/* binding */ applyMetadata),
/* harmony export */   "default": () => (/* binding */ exportData),
/* harmony export */   getMetadata: () => (/* binding */ getMetadata),
/* harmony export */   scratchFetch: () => (/* binding */ scratchFetch),
/* harmony export */   setMetadata: () => (/* binding */ setMetadata),
/* harmony export */   unsetMetadata: () => (/* binding */ unsetMetadata)
/* harmony export */ });
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/**
 * Metadata header names
 * @enum {string} The enum value is the name of the associated header.
 * @readonly
 */
const RequestMetadata = {
  /** The ID of the project associated with this request */
  ProjectId: 'X-Project-ID',
  /** The ID of the project run associated with this request */
  RunId: 'X-Run-ID'
};
/**
 * Metadata headers for requests
 * @type {Headers}
 */
const metadata = new Headers();
/**
 * Check if there is any metadata to apply.
 * @returns {boolean} true if `metadata` has contents, or false if it is empty.
 */
const hasMetadata = () => {
  /* global self */
  const searchParams = typeof self !== 'undefined' && self && self.location && self.location.search && self.location.search.split(/[?&]/) || [];
  if (!searchParams.includes('scratchMetadata=1')) {
    // for now, disable this feature unless scratchMetadata=1
    // TODO: remove this check once we're sure the feature works correctly in production
    return false;
  }
  for (const _ of metadata) {
    console.log(_);
    return true;
  }
  return false;
};
/**
 * Non-destructively merge any metadata state (if any) with the provided options object (if any).
 * If there is metadata state but no options object is provided, make a new object.
 * If there is no metadata state, return the provided options parameter without modification.
 * If there is metadata and an options object is provided, modify a copy and return it.
 * Headers in the provided options object may override headers generated from metadata state.
 * @param {RequestInit} [options] The initial request options. May be null or undefined.
 * @returns {RequestInit|undefined} the provided options parameter without modification, or a new options object.
 */
const applyMetadata = options => {
  if (hasMetadata()) {
    const augmentedOptions = Object.assign({
      credentials: 'include'
    }, options);
    augmentedOptions.headers = new Headers(metadata);
    if (options && options.headers) {
      // the Fetch spec says options.headers could be:
      // "A Headers object, an object literal, or an array of two-item arrays to set request's headers."
      // turn it into a Headers object to be sure of how to interact with it
      const overrideHeaders = options.headers instanceof Headers ? options.headers : new Headers(options.headers);
      for (const _ref of overrideHeaders.entries()) {
        var _ref2 = _slicedToArray(_ref, 2);
        const name = _ref2[0];
        const value = _ref2[1];
        augmentedOptions.headers.set(name, value);
      }
    }
    return augmentedOptions;
  }
  options = Object.assign({
    credentials: 'include'
  }, options);
  return options;
};
/**
 * Make a network request.
 * This is a wrapper for the global fetch method, adding some Scratch-specific functionality.
 * @param {RequestInfo|URL} resource The resource to fetch.
 * @param {RequestInit} options Optional object containing custom settings for this request.
 * @see {@link https://developer.mozilla.org/docs/Web/API/fetch} for more about the fetch API.
 * @returns {Promise<Response>} A promise for the response to the request.
 */
const scratchFetch = (resource, options) => {
  const augmentedOptions = applyMetadata(options);
  return fetch(resource, augmentedOptions);
};
/**
 * Set the value of a named request metadata item.
 * Setting the value to `null` or `undefined` will NOT remove the item.
 * Use `unsetMetadata` for that.
 * @param {string} name The name of the metadata item to set.
 * @param {string} value The value to set (will be converted to a string).
 */
const setMetadata = (name, value) => {
  metadata.set(name, value);
};
/**
 * Remove a named request metadata item.
 * @param {string} name The name of the metadata item to remove.
 */
const unsetMetadata = name => {
  metadata.delete(name);
};
/**
 * Retrieve a named request metadata item.
 * Only for use in tests. At the time of writing, used in scratch-vm tests.
 * @param {string} name The name of the metadata item to retrieve.
 * @returns {string | null} value The value of the metadata item, or `undefined` if it was not found.
 */
const getMetadata = name => metadata.get(name);
const exportData = {
  Headers,
  RequestMetadata,
  applyMetadata,
  scratchFetch,
  setMetadata,
  unsetMetadata,
  getMetadata
};


/***/ }),

/***/ 999:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* eslint-disable no-use-before-define */

const _require = __webpack_require__(745),
  scratchFetch = _require.scratchFetch;

// This throttles and retries scratchFetch() to mitigate the effect of random network errors and
// random browser errors (especially in Chrome)

let currentFetches = 0;
const queue = [];
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const startNextFetch = _ref => {
  let _ref2 = _slicedToArray(_ref, 3),
    resolve = _ref2[0],
    url = _ref2[1],
    options = _ref2[2];
  let failedAttempts = 0;

  /**
   * @param {Response} result From fetch()
   */
  const done = result => {
    // In macOS WKWebView, requests to file:// URLs return status: 0 and ok: false when they succeed, so we'll
    // mess with the object so everyone that uses this realizes it succeeded.
    // If the requests failed (because the file didn't exist) then fetch() rejects instead.
    if (result.status === 0) {
      Object.defineProperty(result, 'ok', {
        value: true
      });
      Object.defineProperty(result, 'status', {
        value: 200
      });
    }
    currentFetches--;
    checkStartNextFetch();
    resolve(result);
  };
  const attemptToFetch = () => scratchFetch(url, options).then(done).catch(error => {
    // If fetch() errors, it means there was a network error of some sort.
    // This is worth retrying, especially as some browser will randomly fail requests
    // if we send too many at once (as we do).

    console.warn("Attempt to fetch ".concat(url, " failed"), error);
    if (failedAttempts < 2) {
      failedAttempts++;
      sleep((failedAttempts + Math.random() - 1) * 5000).then(attemptToFetch);
      return;
    }

    // The fetch() error is usually very generic, so we'll add enough information
    // to possibly be useful.
    done(Promise.reject(new Error("Storage request ".concat(url, " failed: ").concat(error))));
  });
  attemptToFetch();
};
const checkStartNextFetch = () => {
  if (currentFetches < 100 && queue.length > 0) {
    currentFetches++;
    startNextFetch(queue.shift());
  }
};
const saferFetch = (url, options) => new Promise(resolve => {
  queue.push([resolve, url, options]);
  checkStartNextFetch();
});
module.exports = saferFetch;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
/* eslint-env worker */

const isNullResponse = __webpack_require__(533);
const saferFetch = __webpack_require__(999);
const complete = [];
let timeoutId = null;
const checkCompleted = () => {
  if (timeoutId) return;
  timeoutId = setTimeout(() => {
    timeoutId = null;
    if (complete.length) {
      // Send our chunk of completed requests and instruct postMessage to
      // transfer the buffers instead of copying them.
      postMessage(complete.slice(),
      // Instruct postMessage that these buffers in the sent message
      // should use their Transferable trait. After the postMessage
      // call the "buffers" will still be in complete if you looked,
      // but they will all be length 0 as the data they reference has
      // been sent to the window. This lets us send a lot of data
      // without the normal postMessage behaviour of making a copy of
      // all of the data for the window.
      complete.map(response => response.buffer).filter(Boolean));
      complete.length = 0;
    }
  });
};

/**
 * Receive a job from the parent and fetch the requested data.
 * @param {object} options.job A job id, url, and options descriptor to perform.
 */
const onMessage = _ref => {
  let job = _ref.data;
  saferFetch(job.url, job.options).then(result => {
    if (result.ok) return result.arrayBuffer();
    if (isNullResponse(result)) return Promise.reject(new Error('Asset not found'));
    return Promise.reject(result.status);
  }).then(buffer => complete.push({
    id: job.id,
    buffer
  })).catch(error => complete.push({
    id: job.id,
    error: error || "Failed request: ".concat(job.url)
  })).then(checkCompleted);
};

// crossFetch means "fetch" is now always supported
postMessage({
  support: {
    fetch: true
  }
});
self.addEventListener('message', onMessage);
/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=fetch-worker.52c7522be72ca3f776c3.js.map