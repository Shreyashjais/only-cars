module.exports = [
"[project]/src/components/location/useLocation.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLocation",
    ()=>useLocation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
function useLocation() {
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) {
            return {
                status: "idle"
            };
        }
        //TURBOPACK unreachable
        ;
        const savedCity = undefined;
    });
    const detectLocation = ()=>{
        if (!navigator.geolocation) {
            setState({
                status: "error",
                message: "Geolocation not supported"
            });
            return;
        }
        setState({
            status: "loading"
        });
        navigator.geolocation.getCurrentPosition(async (position)=>{
            try {
                const { latitude, longitude } = position.coords;
                const res = await fetch(`${("TURBOPACK compile-time value", "https://nominatim.openstreetmap.org")}/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                const data = await res.json();
                const city = data.address.city || data.address.town || data.address.village || "Unknown location";
                localStorage.setItem("city", city);
                setState({
                    status: "success",
                    city
                });
            } catch  {
                setState({
                    status: "error",
                    message: "Failed to fetch location"
                });
            }
        }, (error)=>{
            if (error.code === error.PERMISSION_DENIED) {
                setState({
                    status: "denied"
                });
            } else {
                setState({
                    status: "error",
                    message: error.message
                });
            }
        });
    };
    return {
        state,
        detectLocation
    };
}
}),
"[project]/src/components/location/locationButton.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LocationPill
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa6$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa6/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/md/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$location$2f$useLocation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/location/useLocation.ts [app-ssr] (ecmascript)");
;
;
;
;
function LocationPill() {
    const { state, detectLocation } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$location$2f$useLocation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLocation"])();
    const label = (()=>{
        switch(state.status){
            case "idle":
                return "Detect location";
            case "loading":
                return "Detecting...";
            case "success":
                return state.city;
            case "denied":
                return "Enter location";
            case "error":
                return "Location unavailable";
            default:
                return "Detect location";
        }
    })();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: detectLocation,
        className: " flex items-center gap-2 bg-[#F1F5F9] px-4 py-2 rounded-full text-sm cursor-pointer hover:bg-[#e8edf3] transition",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa6$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaLocationDot"], {
                className: "text-[#0284c7]"
            }, void 0, false, {
                fileName: "[project]/src/components/location/locationButton.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-gray-800",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/location/locationButton.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$md$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MdKeyboardArrowDown"], {
                className: "text-gray-600"
            }, void 0, false, {
                fileName: "[project]/src/components/location/locationButton.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/location/locationButton.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/location/locationButton.tsx [app-ssr] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/location/locationButton.tsx [app-ssr] (ecmascript)"));
}),
];

//# sourceMappingURL=src_components_location_d0fae698._.js.map