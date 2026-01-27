module.exports = [
"[project]/src/components/general/sectionHeader.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
const SectionHeader = ({ title, subtitle, alignLeft = false })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `flex flex-col my-5 justify-between px-3 ${alignLeft ? "items-start text-left" : "items-center text-center"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full max-w-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-2xl sm:text-3xl md:text-5xl font-semibold text-[#21282C]",
                    children: title
                }, void 0, false, {
                    fileName: "[project]/src/components/general/sectionHeader.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/general/sectionHeader.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-4 text-sm sm:text-base md:text-lg text-gray-500",
                children: subtitle
            }, void 0, false, {
                fileName: "[project]/src/components/general/sectionHeader.tsx",
                lineNumber: 28,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/general/sectionHeader.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = SectionHeader;
}),
"[project]/src/components/general/smallHeader.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
const SmallHeader = ({ title, color = "#000000" })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3 w-full justify-center py-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[2px] w-full max-w-[40px] rounded-full",
                style: {
                    background: `linear-gradient(to left, ${color}, rgba(0,0,0,0))`
                }
            }, void 0, false, {
                fileName: "[project]/src/components/general/smallHeader.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-lg sm:text-xl md:text-2xl font-extrabold",
                style: {
                    color
                },
                children: title
            }, void 0, false, {
                fileName: "[project]/src/components/general/smallHeader.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[2px] w-full max-w-[40px] rounded-full",
                style: {
                    background: `linear-gradient(to right, ${color}, rgba(0,0,0,0))`
                }
            }, void 0, false, {
                fileName: "[project]/src/components/general/smallHeader.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/general/smallHeader.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = SmallHeader;
}),
"[project]/src/components/howItWorks/infoCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
const InfoCard = ({ icon, title, subtitle, color = "#0f6f7c" })=>{
    const lightBg = `${color}15`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-200 ",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                style: {
                    backgroundColor: lightBg,
                    color
                },
                children: icon
            }, void 0, false, {
                fileName: "[project]/src/components/howItWorks/infoCard.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-lg font-semibold text-[#21282C] mb-1",
                children: title
            }, void 0, false, {
                fileName: "[project]/src/components/howItWorks/infoCard.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-gray-500 leading-5",
                children: subtitle
            }, void 0, false, {
                fileName: "[project]/src/components/howItWorks/infoCard.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/howItWorks/infoCard.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = InfoCard;
}),
"[project]/src/utils/constant.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "carCardData",
    ()=>carCardData,
    "carData",
    ()=>carData,
    "carDetailData",
    ()=>carDetailData,
    "exteriorSection",
    ()=>exteriorSection,
    "featuredTabs",
    ()=>featuredTabs,
    "feedBackData",
    ()=>feedBackData,
    "forBuyers",
    ()=>forBuyers,
    "forSellers",
    ()=>forSellers,
    "inspectionModes",
    ()=>inspectionModes,
    "inspectionPoints",
    ()=>inspectionPoints,
    "interiorSection",
    ()=>interiorSection,
    "mechanicalSection",
    ()=>mechanicalSection,
    "progressBarData",
    ()=>progressBarData,
    "tipsData",
    ()=>tipsData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$ci$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/ci/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$go$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/go/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$lu$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/lu/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa6$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa6/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$gi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/gi/index.mjs [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
const forBuyers = [
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$ci$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CiSearch"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 16,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#105F7A",
        title: "Browse & Filter",
        subtitle: "Search through certified cars with detailed filters for brand, price, fuel type, and more"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$go$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoShieldCheck"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 23,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#105F7A",
        title: "Inspected & Certified",
        subtitle: "Every car comes with a 300-point inspection report and warranty options"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$lu$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LuHandshake"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 30,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#105F7A",
        title: "Test Drive & Reserve",
        subtitle: "Book a home test drive or reserve your car for ₹5,000 with 7-day return option"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa6$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaArrowTrendUp"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 37,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#105F7A",
        title: "Easy Financing & Delivery",
        subtitle: "Get pre-approved loans with low EMI and doorstep delivery with RC transfer"
    }
];
const forSellers = [
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaCamera"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 48,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#FF6333",
        title: "Upload & Valuation",
        subtitle: "Upload photos and get instant AI-powered valuation based on market trends"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$go$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoShieldCheck"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 55,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#FF6333",
        title: "Free Inspection",
        subtitle: "Book free home inspection or drop at our hub for professional 300-point check"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaRupeeSign"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 62,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#FF6333",
        title: "Instant Offers",
        subtitle: "Get instant offers from OnlyCars or list at your price for maximum reach"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$lu$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LuHandshake"], {
            size: 22
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 69,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        color: "#FF6333",
        title: "Fast Payment",
        subtitle: "Complete sale in 24 hours with immediate bank transfer and paperwork support"
    }
];
const featuredTabs = [
    {
        key: "latest",
        label: "All Cars"
    },
    {
        key: "under5Lakh",
        label: "Under ₹5L"
    },
    {
        key: "suvs",
        label: "SUVs"
    },
    {
        key: "sedans",
        label: "Sedans"
    },
    {
        key: "hatchbacks",
        label: "Hatchbacks"
    },
    {
        key: "luxury",
        label: "Luxury"
    }
];
const carData = [
    {
        image: "/assets/car.jpeg",
        title: "Maruti Suzuki Swift VXI",
        ownerType: "1st Owner",
        year: "2020",
        kms: "25,000",
        fuel: "Petrol",
        location: "Mumbai, Maharashtra",
        price: "₹5.45L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    },
    {
        image: "/assets/car.jpeg",
        title: "Hyundai Creta SX Diesel",
        ownerType: "1st Owner",
        year: "2021",
        kms: "29,850",
        fuel: "Diesel",
        location: "Bangalore, Karnataka",
        price: "₹12.80L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    },
    {
        image: "/assets/car.jpeg",
        title: "Honda City VX CVT",
        ownerType: "2nd Owner",
        year: "2019",
        kms: "46,500",
        fuel: "Petrol",
        location: "Delhi, NCR",
        price: "₹9.20L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    },
    {
        image: "/assets/car.jpeg",
        title: "Toyota Fortuner 4X2 AT",
        ownerType: "2nd Owner",
        year: "2018",
        kms: "62,000",
        fuel: "Diesel",
        location: "Pune, Maharashtra",
        price: "₹28.5L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    },
    {
        image: "/assets/car.jpeg",
        title: "Kia Seltos GTX Plus",
        ownerType: "1st Owner",
        year: "2022",
        kms: "18,000",
        fuel: "Petrol",
        location: "Hyderabad, Telangana",
        price: "₹17.25L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    },
    {
        image: "/assets/car.jpeg",
        title: "Mahindra Thar LX Diesel",
        ownerType: "1st Owner",
        year: "2022",
        kms: "12,500",
        fuel: "Diesel",
        location: "Jaipur, Rajasthan",
        price: "₹15.40L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    },
    {
        image: "/assets/car.jpeg",
        title: "Tata Harrier XZA Plus",
        ownerType: "2nd Owner",
        year: "2020",
        kms: "39,200",
        fuel: "Diesel",
        location: "Chennai, Tamil Nadu",
        price: "₹18.60L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    },
    {
        image: "/assets/car.jpeg",
        title: "Volkswagen Polo GT TSI",
        ownerType: "1st Owner",
        year: "2021",
        kms: "17,300",
        fuel: "Petrol",
        location: "Kolkata, West Bengal",
        price: "₹9.90L",
        certified: true,
        slug: "hyundai-creta-2022-delhi"
    }
];
const feedBackData = [
    {
        "name": "Aarav Mehta",
        "pic": "/assets/person.jpeg",
        "feedback": "Amazing service and very professional team. The process was smooth and transparent.",
        "city": "Mumbai",
        "rating": 5
    },
    {
        "name": "Riya Sharma",
        "pic": "/assets/person.jpeg",
        "feedback": "Really happy with the work quality and fast delivery. Definitely recommended!",
        "city": "Delhi",
        "rating": 4.5
    },
    {
        "name": "Kabir Singh",
        "pic": "/assets/person.jpeg",
        "feedback": "The experience could have been slightly better, but I appreciate their efforts.",
        "city": "Bangalore",
        "rating": 4
    },
    {
        "name": "Saanvi Khanna",
        "pic": "/assets/person.jpeg",
        "feedback": "Great expertise! They handled everything professionally and on time.",
        "city": "Hyderabad",
        "rating": 4.8
    },
    {
        "name": "Aditya Patel",
        "pic": "/assets/person.jpeg",
        "feedback": "Very responsive and supportive team. I am fully satisfied with the service.",
        "city": "Ahmedabad",
        "rating": 5
    },
    {
        "name": "Ishita Verma",
        "pic": "/assets/person.jpeg",
        "feedback": "Good experience overall! Would love to work with them again.",
        "city": "Pune",
        "rating": 4.3
    },
    {
        "name": "Rohan Kapoor",
        "pic": "/assets/person.jpeg",
        "feedback": "Affordable pricing and great quality. They exceeded expectations.",
        "city": "Chennai",
        "rating": 4.7
    },
    {
        "name": "Meera Joshi",
        "pic": "/assets/person.jpeg",
        "feedback": "Good experience but delivery could have been faster. Still satisfied.",
        "city": "Kolkata",
        "rating": 4.2
    }
];
const progressBarData = [
    {
        "key": 1,
        "label": "Car Details"
    },
    {
        "key": 2,
        "label": "Photos"
    },
    {
        "key": 3,
        "label": "Condition"
    },
    {
        "key": 4,
        "label": "Documents"
    },
    {
        "key": 5,
        "label": "Pricing"
    }
];
const tipsData = [
    "Front, rear, and both sides",
    "Interior dashboard and seats",
    "Odometer reading",
    "Engine bay and tyres"
];
const exteriorSection = {
    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaCarSide"], {
        size: 25,
        className: "text-[#1E40AF] "
    }, void 0, false, {
        fileName: "[project]/src/utils/constant.tsx",
        lineNumber: 279,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0)),
    title: "Exterior",
    photoText: "Add Photos of Scratches/Dents",
    fields: [
        {
            name: "paintCondition",
            label: "Paint Condition",
            options: [
                {
                    label: "None",
                    value: "none"
                },
                {
                    label: "Minor",
                    value: "minor"
                },
                {
                    label: "Major",
                    value: "major"
                }
            ]
        },
        {
            name: "tyreTread",
            label: "Tyre Tread",
            options: [
                {
                    label: "> 70%",
                    value: "70plus"
                },
                {
                    label: "50-70%",
                    value: "50-70"
                },
                {
                    label: "< 50%",
                    value: "50minus"
                }
            ]
        }
    ]
};
const interiorSection = {
    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa6$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaChair"], {
        size: 25,
        className: "text-[#1E40AF]"
    }, void 0, false, {
        fileName: "[project]/src/utils/constant.tsx",
        lineNumber: 303,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0)),
    title: "Interior",
    photoText: "Add Photos of Damage",
    fields: [
        {
            name: "seatCondition",
            label: "Seat Condition",
            options: [
                {
                    label: "Clean",
                    value: "clean"
                },
                {
                    label: "Stains",
                    value: "stains"
                },
                {
                    label: "Tears",
                    value: "tears"
                }
            ]
        },
        {
            name: "airConditioning",
            label: "Air Conditioning",
            options: [
                {
                    label: "Working",
                    value: "working"
                },
                {
                    label: "Not Working",
                    value: "not-working"
                }
            ]
        }
    ]
};
const mechanicalSection = {
    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaTools"], {
        size: 25,
        className: "text-[#1E40AF]"
    }, void 0, false, {
        fileName: "[project]/src/utils/constant.tsx",
        lineNumber: 326,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0)),
    title: "Mechanical",
    fields: [
        {
            name: "engineStatus",
            label: "Engine Status",
            options: [
                {
                    label: "Normal",
                    value: "normal"
                },
                {
                    label: "Check Engine On",
                    value: "check-engine"
                }
            ]
        },
        {
            name: "serviceHistory",
            label: "Service History",
            options: [
                {
                    label: "Available",
                    value: "available"
                },
                {
                    label: "Not Available",
                    value: "not-available"
                }
            ]
        }
    ]
};
const inspectionModes = [
    {
        id: "home",
        title: "Book a free home inspection",
        subtitle: "Our expert will visit you at your preferred time and location.",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaHome"], {
            className: "text-[#0051AD]",
            size: 24
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 353,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "hub",
        title: "Drop off at our hub",
        subtitle: "Visit our nearest center for a quick 45-minute inspection.",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaStore"], {
            className: "text-[#0051AD]",
            size: 24
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 359,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    }
];
const inspectionPoints = [
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaUserCog"], {
            size: 20,
            className: "text-[#0051AD]"
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 364,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        label: "Engine"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaCogs"], {
            size: 20,
            className: "text-[#0051AD]"
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 365,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        label: "Transmission"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaCarSide"], {
            size: 20,
            className: "text-[#0051AD]"
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 366,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        label: "Exterior Body"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$gi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GiCarSeat"], {
            size: 20,
            className: "text-[#0051AD]"
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 367,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        label: "Interior"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$gi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GiCarWheel"], {
            size: 20,
            className: "text-[#0051AD]"
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 368,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        label: "Tires & Brakes"
    },
    {
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaBolt"], {
            size: 20,
            className: "text-[#0051AD]"
        }, void 0, false, {
            fileName: "[project]/src/utils/constant.tsx",
            lineNumber: 369,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0)),
        label: "Electronics"
    }
];
const carCardData = [
    {
        "id": 1,
        "certified": true,
        "owner": "1st Owner",
        "rating": 4.8,
        "title": "Hyundai Creta SX 2020",
        "price": "14.50L",
        "emi": "24,500/mo",
        "kms": "28k km",
        "fuel": "Diesel",
        "transmission": "Manual",
        "year": 2020,
        "location": "Mumbai, Maharashtra",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 2,
        "certified": true,
        "owner": "2nd Owner",
        "rating": 4.6,
        "title": "Kia Seltos HTX 2021",
        "price": "13.25L",
        "emi": "22,000/mo",
        "kms": "19k km",
        "fuel": "Petrol",
        "transmission": "Automatic",
        "year": 2021,
        "location": "Bengaluru, Karnataka",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 3,
        "certified": false,
        "owner": "1st Owner",
        "rating": 4.5,
        "title": "Maruti Brezza ZDi 2019",
        "price": "9.80L",
        "emi": "18,200/mo",
        "kms": "34k km",
        "fuel": "Diesel",
        "transmission": "Manual",
        "year": 2019,
        "location": "Pune, Maharashtra",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 4,
        "certified": true,
        "owner": "1st Owner",
        "rating": 4.9,
        "title": "Toyota Fortuner 4x4 2018",
        "price": "32.50L",
        "emi": "52,000/mo",
        "kms": "45k km",
        "fuel": "Diesel",
        "transmission": "Automatic",
        "year": 2018,
        "location": "Delhi, NCR",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 5,
        "certified": false,
        "owner": "2nd Owner",
        "rating": 4.3,
        "title": "Honda City VX 2020",
        "price": "11.25L",
        "emi": "20,800/mo",
        "kms": "22k km",
        "fuel": "Petrol",
        "transmission": "Manual",
        "year": 2020,
        "location": "Chennai, Tamil Nadu",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 6,
        "certified": true,
        "owner": "1st Owner",
        "rating": 4.7,
        "title": "Tata Harrier XZ 2021",
        "price": "17.40L",
        "emi": "27,900/mo",
        "kms": "15k km",
        "fuel": "Diesel",
        "transmission": "Automatic",
        "year": 2021,
        "location": "Hyderabad, Telangana",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 7,
        "certified": false,
        "owner": "3rd Owner",
        "rating": 4.2,
        "title": "Mahindra XUV500 W9 2017",
        "price": "12.10L",
        "emi": "19,000/mo",
        "kms": "59k km",
        "fuel": "Diesel",
        "transmission": "Manual",
        "year": 2017,
        "location": "Ahmedabad, Gujarat",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 8,
        "certified": true,
        "owner": "1st Owner",
        "rating": 4.9,
        "title": "BMW X1 sDrive20d 2019",
        "price": "29.90L",
        "emi": "48,500/mo",
        "kms": "38k km",
        "fuel": "Diesel",
        "transmission": "Automatic",
        "year": 2019,
        "location": "Kolkata, West Bengal",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 9,
        "certified": true,
        "owner": "2nd Owner",
        "rating": 4.4,
        "title": "Volkswagen Polo GT TSI 2020",
        "price": "8.90L",
        "emi": "15,600/mo",
        "kms": "17k km",
        "fuel": "Petrol",
        "transmission": "Automatic",
        "year": 2020,
        "location": "Surat, Gujarat",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    },
    {
        "id": 10,
        "certified": false,
        "owner": "1st Owner",
        "rating": 4.1,
        "title": "Renault Kiger RXZ Turbo 2022",
        "price": "8.50L",
        "emi": "14,800/mo",
        "kms": "12k km",
        "fuel": "Petrol",
        "transmission": "Manual",
        "year": 2022,
        "location": "Jaipur, Rajasthan",
        "image": "/assets/car.jpeg",
        "slug": "hyundai-creta-2022-delhi"
    }
];
const carDetailData = {
    id: "swift-2021-vxi",
    slug: "hyundai-creta-2022-delhi",
    title: "2021 Maruti Suzuki Swift VXI",
    location: "Bengaluru, Karnataka",
    price: {
        amount: 650000,
        display: "₹ 6.50 Lakh",
        negotiable: true,
        emiStartsAt: "₹12,500/month",
        reserveAmount: 5000
    },
    actions: {
        reserve: true,
        bookTestDrive: true
    },
    highlights: [
        "6 Months Warranty",
        "7-Day Return",
        "Assured Buyback"
    ],
    gallery: {
        images: [
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg",
            "/assets/car.jpeg"
        ]
    },
    overview: {
        description: "This 2021 Maruti Suzuki Swift VXI is a well-maintained, single-owner vehicle perfect for city driving and weekend getaways. It boasts excellent fuel efficiency, a peppy engine, and a surprisingly spacious interior. All services have been completed at authorized centers, and the car comes with a comprehensive inspection report for your peace of mind."
    },
    specs: [
        {
            label: "1st Owner",
            value: "Carefully driven",
            icon: "owner"
        },
        {
            label: "24,150 kms",
            icon: "kms",
            value: "Genuine mileage"
        },
        {
            label: "Petrol",
            value: "23.2 kmpl",
            icon: "fuel"
        },
        {
            value: "KA-05 Registration",
            label: "Reg. Year 2021",
            icon: "registration"
        },
        {
            label: " Comprehensive Insurance",
            value: "Valid until Aug 2025",
            icon: "insurance"
        },
        {
            value: "Transmission",
            label: "Manual",
            icon: "gear"
        }
    ],
    inspectionReport: {
        score: 8.5,
        grade: "Excellent",
        summary: "Inspected on 150+ checkpoints by our certified technicians.",
        certifiedBy: "OnlyCars Certified",
        sections: [
            {
                title: "Engine",
                status: "No issues found",
                statusType: "good"
            },
            {
                title: "Tires",
                status: "80% tread left",
                statusType: "good"
            },
            {
                title: "Transmission",
                status: "Smooth shifting",
                statusType: "good"
            },
            {
                title: "Exterior",
                status: "Minor scratches",
                statusType: "warning"
            }
        ],
        downloadableReport: true
    }
};
}),
"[project]/src/components/landingPage/generalInfo.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$general$2f$sectionHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/general/sectionHeader.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$general$2f$smallHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/general/smallHeader.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$howItWorks$2f$infoCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/howItWorks/infoCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$constant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/constant.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function GeneralInfo() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8  md:mt-2 py-14",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$general$2f$sectionHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                title: "How It Works",
                subtitle: "Simple, transparent, and hassle-free process for buyers and sellers"
            }, void 0, false, {
                fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$general$2f$smallHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        title: "For Buyers",
                        color: "#105F7A"
                    }, void 0, false, {
                        fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$constant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forBuyers"].map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$howItWorks$2f$infoCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                icon: item.icon,
                                title: item.title,
                                subtitle: item.subtitle,
                                color: item.color
                            }, index, false, {
                                fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                                lineNumber: 22,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$general$2f$smallHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        title: "For Sellers",
                        color: "#FF6333"
                    }, void 0, false, {
                        fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$constant$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forSellers"].map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$howItWorks$2f$infoCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                icon: item.icon,
                                title: item.title,
                                subtitle: item.subtitle,
                                color: item.color
                            }, index, false, {
                                fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                                lineNumber: 38,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/landingPage/generalInfo.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/landingPage/generalInfo.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = GeneralInfo;
}),
];

//# sourceMappingURL=src_e941c5da._.js.map