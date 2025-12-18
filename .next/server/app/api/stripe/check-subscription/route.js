"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/stripe/check-subscription/route";
exports.ids = ["app/api/stripe/check-subscription/route"];
exports.modules = {

/***/ "../../client/components/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/client/components/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/action-async-storage.external.js");

/***/ }),

/***/ "../../client/components/request-async-storage.external":
/*!********************************************************************************!*\
  !*** external "next/dist/client/components/request-async-storage.external.js" ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/request-async-storage.external.js");

/***/ }),

/***/ "../../client/components/static-generation-async-storage.external":
/*!******************************************************************************************!*\
  !*** external "next/dist/client/components/static-generation-async-storage.external.js" ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/static-generation-async-storage.external.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "child_process":
/*!********************************!*\
  !*** external "child_process" ***!
  \********************************/
/***/ ((module) => {

module.exports = require("child_process");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("events");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

module.exports = require("https");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&page=%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fstripe%2Fcheck-subscription%2Froute.ts&appDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&page=%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fstripe%2Fcheck-subscription%2Froute.ts&appDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _home_siddharth_noteforge_ai_app_api_stripe_check_subscription_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/stripe/check-subscription/route.ts */ \"(rsc)/./app/api/stripe/check-subscription/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/stripe/check-subscription/route\",\n        pathname: \"/api/stripe/check-subscription\",\n        filename: \"route\",\n        bundlePath: \"app/api/stripe/check-subscription/route\"\n    },\n    resolvedPagePath: \"/home/siddharth/noteforge-ai/app/api/stripe/check-subscription/route.ts\",\n    nextConfigOutput,\n    userland: _home_siddharth_noteforge_ai_app_api_stripe_check_subscription_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/stripe/check-subscription/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZzdHJpcGUlMkZjaGVjay1zdWJzY3JpcHRpb24lMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRnN0cmlwZSUyRmNoZWNrLXN1YnNjcmlwdGlvbiUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRnN0cmlwZSUyRmNoZWNrLXN1YnNjcmlwdGlvbiUyRnJvdXRlLnRzJmFwcERpcj0lMkZob21lJTJGc2lkZGhhcnRoJTJGbm90ZWZvcmdlLWFpJTJGYXBwJnBhZ2VFeHRlbnNpb25zPXRzeCZwYWdlRXh0ZW5zaW9ucz10cyZwYWdlRXh0ZW5zaW9ucz1qc3gmcGFnZUV4dGVuc2lvbnM9anMmcm9vdERpcj0lMkZob21lJTJGc2lkZGhhcnRoJTJGbm90ZWZvcmdlLWFpJmlzRGV2PXRydWUmdHNjb25maWdQYXRoPXRzY29uZmlnLmpzb24mYmFzZVBhdGg9JmFzc2V0UHJlZml4PSZuZXh0Q29uZmlnT3V0cHV0PSZwcmVmZXJyZWRSZWdpb249Jm1pZGRsZXdhcmVDb25maWc9ZTMwJTNEISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7QUFBc0c7QUFDdkM7QUFDYztBQUN1QjtBQUNwRztBQUNBO0FBQ0E7QUFDQSx3QkFBd0IsZ0hBQW1CO0FBQzNDO0FBQ0EsY0FBYyx5RUFBUztBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0EsWUFBWTtBQUNaLENBQUM7QUFDRDtBQUNBO0FBQ0E7QUFDQSxRQUFRLGlFQUFpRTtBQUN6RTtBQUNBO0FBQ0EsV0FBVyw0RUFBVztBQUN0QjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ3VIOztBQUV2SCIsInNvdXJjZXMiOlsid2VicGFjazovL25vdGVmb3JnZS1haS8/NzRlZSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBcHBSb3V0ZVJvdXRlTW9kdWxlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvZnV0dXJlL3JvdXRlLW1vZHVsZXMvYXBwLXJvdXRlL21vZHVsZS5jb21waWxlZFwiO1xuaW1wb3J0IHsgUm91dGVLaW5kIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvZnV0dXJlL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IHBhdGNoRmV0Y2ggYXMgX3BhdGNoRmV0Y2ggfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvcGF0Y2gtZmV0Y2hcIjtcbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCIvaG9tZS9zaWRkaGFydGgvbm90ZWZvcmdlLWFpL2FwcC9hcGkvc3RyaXBlL2NoZWNrLXN1YnNjcmlwdGlvbi9yb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvc3RyaXBlL2NoZWNrLXN1YnNjcmlwdGlvbi9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL3N0cmlwZS9jaGVjay1zdWJzY3JpcHRpb25cIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL3N0cmlwZS9jaGVjay1zdWJzY3JpcHRpb24vcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCIvaG9tZS9zaWRkaGFydGgvbm90ZWZvcmdlLWFpL2FwcC9hcGkvc3RyaXBlL2NoZWNrLXN1YnNjcmlwdGlvbi9yb3V0ZS50c1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHJlcXVlc3RBc3luY1N0b3JhZ2UsIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzIH0gPSByb3V0ZU1vZHVsZTtcbmNvbnN0IG9yaWdpbmFsUGF0aG5hbWUgPSBcIi9hcGkvc3RyaXBlL2NoZWNrLXN1YnNjcmlwdGlvbi9yb3V0ZVwiO1xuZnVuY3Rpb24gcGF0Y2hGZXRjaCgpIHtcbiAgICByZXR1cm4gX3BhdGNoRmV0Y2goe1xuICAgICAgICBzZXJ2ZXJIb29rcyxcbiAgICAgICAgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZVxuICAgIH0pO1xufVxuZXhwb3J0IHsgcm91dGVNb2R1bGUsIHJlcXVlc3RBc3luY1N0b3JhZ2UsIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzLCBvcmlnaW5hbFBhdGhuYW1lLCBwYXRjaEZldGNoLCAgfTtcblxuLy8jIHNvdXJjZU1hcHBpbmdVUkw9YXBwLXJvdXRlLmpzLm1hcCJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&page=%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fstripe%2Fcheck-subscription%2Froute.ts&appDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./app/api/stripe/check-subscription/route.ts":
/*!****************************************************!*\
  !*** ./app/api/stripe/check-subscription/route.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   runtime: () => (/* binding */ runtime)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var stripe__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! stripe */ \"(rsc)/./node_modules/stripe/esm/stripe.esm.node.js\");\n/* harmony import */ var next_headers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/headers */ \"(rsc)/./node_modules/next/dist/api/headers.js\");\n/* harmony import */ var _supabase_supabase_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @supabase/supabase-js */ \"(rsc)/./node_modules/@supabase/supabase-js/dist/esm/wrapper.mjs\");\n\n\n\n\nconst getStripe = ()=>{\n    if (!process.env.STRIPE_SECRET_KEY) {\n        throw new Error(\"STRIPE_SECRET_KEY is not set\");\n    }\n    return new stripe__WEBPACK_IMPORTED_MODULE_1__[\"default\"](process.env.STRIPE_SECRET_KEY, {\n        apiVersion: \"2025-02-24.acacia\"\n    });\n};\nconst runtime = \"nodejs\";\nasync function GET(req) {\n    try {\n        // Try to get token from Authorization header first, then from cookies\n        const authHeader = req.headers.get(\"Authorization\");\n        const token = authHeader?.replace(\"Bearer \", \"\") || (0,next_headers__WEBPACK_IMPORTED_MODULE_2__.cookies)().get(\"sb-access-token\")?.value;\n        if (!token) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"Unauthorized\"\n            }, {\n                status: 401\n            });\n        }\n        const supabase = (0,_supabase_supabase_js__WEBPACK_IMPORTED_MODULE_3__.createClient)(\"https://lvqpvjdpzbaeddodhfnv.supabase.co\", \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2cXB2amRwemJhZWRkb2RoZm52Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzODE3NTAsImV4cCI6MjA4MDk1Nzc1MH0.w2AGnp0A8-5eI_E4d6W6dcENBgDY-Jof_uuxyHWHv6o\", {\n            global: {\n                headers: {\n                    Authorization: `Bearer ${token}`\n                }\n            }\n        });\n        const { data: { user }, error: userError } = await supabase.auth.getUser();\n        if (userError || !user) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"Unauthorized\"\n            }, {\n                status: 401\n            });\n        }\n        if (!user.email) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"User email not available\"\n            }, {\n                status: 400\n            });\n        }\n        const stripe = getStripe();\n        const customers = await stripe.customers.list({\n            email: user.email,\n            limit: 1\n        });\n        if (customers.data.length === 0) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                subscribed: false\n            });\n        }\n        const customerId = customers.data[0].id;\n        const subscriptions = await stripe.subscriptions.list({\n            customer: customerId,\n            status: \"active\",\n            limit: 1\n        });\n        const hasActiveSub = subscriptions.data.length > 0;\n        let productId = null;\n        let subscriptionEnd = null;\n        if (hasActiveSub) {\n            const subscription = subscriptions.data[0];\n            subscriptionEnd = new Date(subscription.current_period_end * 1000).toISOString();\n            productId = subscription.items.data[0].price.product;\n        }\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            subscribed: hasActiveSub,\n            product_id: productId,\n            subscription_end: subscriptionEnd\n        });\n    } catch (err) {\n        console.error(\"Check subscription error:\", err);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: err.message || \"Failed to check subscription\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL3N0cmlwZS9jaGVjay1zdWJzY3JpcHRpb24vcm91dGUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQXdEO0FBQzVCO0FBQ1c7QUFDYztBQUVyRCxNQUFNSSxZQUFZO0lBQ2hCLElBQUksQ0FBQ0MsUUFBUUMsR0FBRyxDQUFDQyxpQkFBaUIsRUFBRTtRQUNsQyxNQUFNLElBQUlDLE1BQU07SUFDbEI7SUFDQSxPQUFPLElBQUlQLDhDQUFNQSxDQUFDSSxRQUFRQyxHQUFHLENBQUNDLGlCQUFpQixFQUFFO1FBQy9DRSxZQUFZO0lBQ2Q7QUFDRjtBQUVPLE1BQU1DLFVBQVUsU0FBUztBQUV6QixlQUFlQyxJQUFJQyxHQUFnQjtJQUN4QyxJQUFJO1FBQ0Ysc0VBQXNFO1FBQ3RFLE1BQU1DLGFBQWFELElBQUlFLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDO1FBQ25DLE1BQU1DLFFBQVFILFlBQVlJLFFBQVEsV0FBVyxPQUFPZixxREFBT0EsR0FBR2EsR0FBRyxDQUFDLG9CQUFvQkc7UUFFdEYsSUFBSSxDQUFDRixPQUFPO1lBQ1YsT0FBT2hCLHFEQUFZQSxDQUFDbUIsSUFBSSxDQUFDO2dCQUFFQyxPQUFPO1lBQWUsR0FBRztnQkFBRUMsUUFBUTtZQUFJO1FBQ3BFO1FBRUEsTUFBTUMsV0FBV25CLG1FQUFZQSxDQUMzQkUsMENBQW9DLEVBQ3BDQSxrTkFBeUMsRUFDekM7WUFDRW9CLFFBQVE7Z0JBQUVYLFNBQVM7b0JBQUVZLGVBQWUsQ0FBQyxPQUFPLEVBQUVWLE1BQU0sQ0FBQztnQkFBQztZQUFFO1FBQzFEO1FBR0YsTUFBTSxFQUNKVyxNQUFNLEVBQUVDLElBQUksRUFBRSxFQUNkUixPQUFPUyxTQUFTLEVBQ2pCLEdBQUcsTUFBTVAsU0FBU1EsSUFBSSxDQUFDQyxPQUFPO1FBRS9CLElBQUlGLGFBQWEsQ0FBQ0QsTUFBTTtZQUN0QixPQUFPNUIscURBQVlBLENBQUNtQixJQUFJLENBQUM7Z0JBQUVDLE9BQU87WUFBZSxHQUFHO2dCQUFFQyxRQUFRO1lBQUk7UUFDcEU7UUFFQSxJQUFJLENBQUNPLEtBQUtJLEtBQUssRUFBRTtZQUNmLE9BQU9oQyxxREFBWUEsQ0FBQ21CLElBQUksQ0FBQztnQkFBRUMsT0FBTztZQUEyQixHQUFHO2dCQUFFQyxRQUFRO1lBQUk7UUFDaEY7UUFFQSxNQUFNWSxTQUFTN0I7UUFDZixNQUFNOEIsWUFBWSxNQUFNRCxPQUFPQyxTQUFTLENBQUNDLElBQUksQ0FBQztZQUFFSCxPQUFPSixLQUFLSSxLQUFLO1lBQUVJLE9BQU87UUFBRTtRQUU1RSxJQUFJRixVQUFVUCxJQUFJLENBQUNVLE1BQU0sS0FBSyxHQUFHO1lBQy9CLE9BQU9yQyxxREFBWUEsQ0FBQ21CLElBQUksQ0FBQztnQkFBRW1CLFlBQVk7WUFBTTtRQUMvQztRQUVBLE1BQU1DLGFBQWFMLFVBQVVQLElBQUksQ0FBQyxFQUFFLENBQUNhLEVBQUU7UUFDdkMsTUFBTUMsZ0JBQWdCLE1BQU1SLE9BQU9RLGFBQWEsQ0FBQ04sSUFBSSxDQUFDO1lBQ3BETyxVQUFVSDtZQUNWbEIsUUFBUTtZQUNSZSxPQUFPO1FBQ1Q7UUFFQSxNQUFNTyxlQUFlRixjQUFjZCxJQUFJLENBQUNVLE1BQU0sR0FBRztRQUNqRCxJQUFJTyxZQUFZO1FBQ2hCLElBQUlDLGtCQUFrQjtRQUV0QixJQUFJRixjQUFjO1lBQ2hCLE1BQU1HLGVBQWVMLGNBQWNkLElBQUksQ0FBQyxFQUFFO1lBQzFDa0Isa0JBQWtCLElBQUlFLEtBQUtELGFBQWFFLGtCQUFrQixHQUFHLE1BQU1DLFdBQVc7WUFDOUVMLFlBQVlFLGFBQWFJLEtBQUssQ0FBQ3ZCLElBQUksQ0FBQyxFQUFFLENBQUN3QixLQUFLLENBQUNDLE9BQU87UUFDdEQ7UUFFQSxPQUFPcEQscURBQVlBLENBQUNtQixJQUFJLENBQUM7WUFDdkJtQixZQUFZSztZQUNaVSxZQUFZVDtZQUNaVSxrQkFBa0JUO1FBQ3BCO0lBQ0YsRUFBRSxPQUFPVSxLQUFVO1FBQ2pCQyxRQUFRcEMsS0FBSyxDQUFDLDZCQUE2Qm1DO1FBQzNDLE9BQU92RCxxREFBWUEsQ0FBQ21CLElBQUksQ0FDdEI7WUFBRUMsT0FBT21DLElBQUlFLE9BQU8sSUFBSTtRQUErQixHQUN2RDtZQUFFcEMsUUFBUTtRQUFJO0lBRWxCO0FBQ0YiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ub3RlZm9yZ2UtYWkvLi9hcHAvYXBpL3N0cmlwZS9jaGVjay1zdWJzY3JpcHRpb24vcm91dGUudHM/MTI2NCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZXh0UmVxdWVzdCwgTmV4dFJlc3BvbnNlIH0gZnJvbSBcIm5leHQvc2VydmVyXCI7XG5pbXBvcnQgU3RyaXBlIGZyb20gXCJzdHJpcGVcIjtcbmltcG9ydCB7IGNvb2tpZXMgfSBmcm9tIFwibmV4dC9oZWFkZXJzXCI7XG5pbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tIFwiQHN1cGFiYXNlL3N1cGFiYXNlLWpzXCI7XG5cbmNvbnN0IGdldFN0cmlwZSA9ICgpID0+IHtcbiAgaWYgKCFwcm9jZXNzLmVudi5TVFJJUEVfU0VDUkVUX0tFWSkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlNUUklQRV9TRUNSRVRfS0VZIGlzIG5vdCBzZXRcIik7XG4gIH1cbiAgcmV0dXJuIG5ldyBTdHJpcGUocHJvY2Vzcy5lbnYuU1RSSVBFX1NFQ1JFVF9LRVksIHtcbiAgICBhcGlWZXJzaW9uOiBcIjIwMjUtMDItMjQuYWNhY2lhXCIsXG4gIH0pO1xufTtcblxuZXhwb3J0IGNvbnN0IHJ1bnRpbWUgPSBcIm5vZGVqc1wiO1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gR0VUKHJlcTogTmV4dFJlcXVlc3QpIHtcbiAgdHJ5IHtcbiAgICAvLyBUcnkgdG8gZ2V0IHRva2VuIGZyb20gQXV0aG9yaXphdGlvbiBoZWFkZXIgZmlyc3QsIHRoZW4gZnJvbSBjb29raWVzXG4gICAgY29uc3QgYXV0aEhlYWRlciA9IHJlcS5oZWFkZXJzLmdldChcIkF1dGhvcml6YXRpb25cIik7XG4gICAgY29uc3QgdG9rZW4gPSBhdXRoSGVhZGVyPy5yZXBsYWNlKFwiQmVhcmVyIFwiLCBcIlwiKSB8fCBjb29raWVzKCkuZ2V0KFwic2ItYWNjZXNzLXRva2VuXCIpPy52YWx1ZTtcblxuICAgIGlmICghdG9rZW4pIHtcbiAgICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiBcIlVuYXV0aG9yaXplZFwiIH0sIHsgc3RhdHVzOiA0MDEgfSk7XG4gICAgfVxuXG4gICAgY29uc3Qgc3VwYWJhc2UgPSBjcmVhdGVDbGllbnQoXG4gICAgICBwcm9jZXNzLmVudi5ORVhUX1BVQkxJQ19TVVBBQkFTRV9VUkwhLFxuICAgICAgcHJvY2Vzcy5lbnYuTkVYVF9QVUJMSUNfU1VQQUJBU0VfQU5PTl9LRVkhLFxuICAgICAge1xuICAgICAgICBnbG9iYWw6IHsgaGVhZGVyczogeyBBdXRob3JpemF0aW9uOiBgQmVhcmVyICR7dG9rZW59YCB9IH0sXG4gICAgICB9XG4gICAgKTtcblxuICAgIGNvbnN0IHtcbiAgICAgIGRhdGE6IHsgdXNlciB9LFxuICAgICAgZXJyb3I6IHVzZXJFcnJvcixcbiAgICB9ID0gYXdhaXQgc3VwYWJhc2UuYXV0aC5nZXRVc2VyKCk7XG5cbiAgICBpZiAodXNlckVycm9yIHx8ICF1c2VyKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogXCJVbmF1dGhvcml6ZWRcIiB9LCB7IHN0YXR1czogNDAxIH0pO1xuICAgIH1cblxuICAgIGlmICghdXNlci5lbWFpbCkge1xuICAgICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6IFwiVXNlciBlbWFpbCBub3QgYXZhaWxhYmxlXCIgfSwgeyBzdGF0dXM6IDQwMCB9KTtcbiAgICB9XG5cbiAgICBjb25zdCBzdHJpcGUgPSBnZXRTdHJpcGUoKTtcbiAgICBjb25zdCBjdXN0b21lcnMgPSBhd2FpdCBzdHJpcGUuY3VzdG9tZXJzLmxpc3QoeyBlbWFpbDogdXNlci5lbWFpbCwgbGltaXQ6IDEgfSk7XG5cbiAgICBpZiAoY3VzdG9tZXJzLmRhdGEubGVuZ3RoID09PSAwKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBzdWJzY3JpYmVkOiBmYWxzZSB9KTtcbiAgICB9XG5cbiAgICBjb25zdCBjdXN0b21lcklkID0gY3VzdG9tZXJzLmRhdGFbMF0uaWQ7XG4gICAgY29uc3Qgc3Vic2NyaXB0aW9ucyA9IGF3YWl0IHN0cmlwZS5zdWJzY3JpcHRpb25zLmxpc3Qoe1xuICAgICAgY3VzdG9tZXI6IGN1c3RvbWVySWQsXG4gICAgICBzdGF0dXM6IFwiYWN0aXZlXCIsXG4gICAgICBsaW1pdDogMSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGhhc0FjdGl2ZVN1YiA9IHN1YnNjcmlwdGlvbnMuZGF0YS5sZW5ndGggPiAwO1xuICAgIGxldCBwcm9kdWN0SWQgPSBudWxsO1xuICAgIGxldCBzdWJzY3JpcHRpb25FbmQgPSBudWxsO1xuXG4gICAgaWYgKGhhc0FjdGl2ZVN1Yikge1xuICAgICAgY29uc3Qgc3Vic2NyaXB0aW9uID0gc3Vic2NyaXB0aW9ucy5kYXRhWzBdO1xuICAgICAgc3Vic2NyaXB0aW9uRW5kID0gbmV3IERhdGUoc3Vic2NyaXB0aW9uLmN1cnJlbnRfcGVyaW9kX2VuZCAqIDEwMDApLnRvSVNPU3RyaW5nKCk7XG4gICAgICBwcm9kdWN0SWQgPSBzdWJzY3JpcHRpb24uaXRlbXMuZGF0YVswXS5wcmljZS5wcm9kdWN0IGFzIHN0cmluZztcbiAgICB9XG5cbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oe1xuICAgICAgc3Vic2NyaWJlZDogaGFzQWN0aXZlU3ViLFxuICAgICAgcHJvZHVjdF9pZDogcHJvZHVjdElkLFxuICAgICAgc3Vic2NyaXB0aW9uX2VuZDogc3Vic2NyaXB0aW9uRW5kLFxuICAgIH0pO1xuICB9IGNhdGNoIChlcnI6IGFueSkge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJDaGVjayBzdWJzY3JpcHRpb24gZXJyb3I6XCIsIGVycik7XG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKFxuICAgICAgeyBlcnJvcjogZXJyLm1lc3NhZ2UgfHwgXCJGYWlsZWQgdG8gY2hlY2sgc3Vic2NyaXB0aW9uXCIgfSxcbiAgICAgIHsgc3RhdHVzOiA1MDAgfVxuICAgICk7XG4gIH1cbn1cblxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsIlN0cmlwZSIsImNvb2tpZXMiLCJjcmVhdGVDbGllbnQiLCJnZXRTdHJpcGUiLCJwcm9jZXNzIiwiZW52IiwiU1RSSVBFX1NFQ1JFVF9LRVkiLCJFcnJvciIsImFwaVZlcnNpb24iLCJydW50aW1lIiwiR0VUIiwicmVxIiwiYXV0aEhlYWRlciIsImhlYWRlcnMiLCJnZXQiLCJ0b2tlbiIsInJlcGxhY2UiLCJ2YWx1ZSIsImpzb24iLCJlcnJvciIsInN0YXR1cyIsInN1cGFiYXNlIiwiTkVYVF9QVUJMSUNfU1VQQUJBU0VfVVJMIiwiTkVYVF9QVUJMSUNfU1VQQUJBU0VfQU5PTl9LRVkiLCJnbG9iYWwiLCJBdXRob3JpemF0aW9uIiwiZGF0YSIsInVzZXIiLCJ1c2VyRXJyb3IiLCJhdXRoIiwiZ2V0VXNlciIsImVtYWlsIiwic3RyaXBlIiwiY3VzdG9tZXJzIiwibGlzdCIsImxpbWl0IiwibGVuZ3RoIiwic3Vic2NyaWJlZCIsImN1c3RvbWVySWQiLCJpZCIsInN1YnNjcmlwdGlvbnMiLCJjdXN0b21lciIsImhhc0FjdGl2ZVN1YiIsInByb2R1Y3RJZCIsInN1YnNjcmlwdGlvbkVuZCIsInN1YnNjcmlwdGlvbiIsIkRhdGUiLCJjdXJyZW50X3BlcmlvZF9lbmQiLCJ0b0lTT1N0cmluZyIsIml0ZW1zIiwicHJpY2UiLCJwcm9kdWN0IiwicHJvZHVjdF9pZCIsInN1YnNjcmlwdGlvbl9lbmQiLCJlcnIiLCJjb25zb2xlIiwibWVzc2FnZSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./app/api/stripe/check-subscription/route.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@supabase","vendor-chunks/tslib","vendor-chunks/iceberg-js","vendor-chunks/stripe","vendor-chunks/qs","vendor-chunks/object-inspect","vendor-chunks/get-intrinsic","vendor-chunks/side-channel-list","vendor-chunks/side-channel-weakmap","vendor-chunks/has-symbols","vendor-chunks/function-bind","vendor-chunks/side-channel-map","vendor-chunks/side-channel","vendor-chunks/get-proto","vendor-chunks/call-bind-apply-helpers","vendor-chunks/dunder-proto","vendor-chunks/math-intrinsics","vendor-chunks/call-bound","vendor-chunks/es-errors","vendor-chunks/gopd","vendor-chunks/es-define-property","vendor-chunks/hasown","vendor-chunks/es-object-atoms"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&page=%2Fapi%2Fstripe%2Fcheck-subscription%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fstripe%2Fcheck-subscription%2Froute.ts&appDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fsiddharth%2Fnoteforge-ai&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();