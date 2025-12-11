module.exports = [
"[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navigation",
    ()=>Navigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
"use client";
;
;
;
;
;
function Navigation() {
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [openDropdown, setOpenDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const sectors = [
        {
            name: "Education & Learning",
            href: "/sectors#education"
        },
        {
            name: "Health & Nutrition",
            href: "/sectors#health"
        },
        {
            name: "Waste Management",
            href: "/sectors#waste"
        },
        {
            name: "Research & Innovation",
            href: "/sectors#research"
        }
    ];
    const aboutPages = [
        {
            name: "About Infosutra",
            href: "/about/about-infosutra"
        },
        {
            name: "Our Team",
            href: "/about/our-team"
        },
        {
            name: "Clients & Partners",
            href: "/about/clients-partners"
        },
        {
            name: "Our Footprints",
            href: "/about/our-footprints"
        }
    ];
    const resourcesPages = [
        {
            name: "Blog",
            href: "/resources/blog"
        },
        {
            name: "Newsletter",
            href: "/resources/newsletter"
        },
        {
            name: "Media & Publication",
            href: "/resources/media-publication"
        }
    ];
    const thematicAreasPages = [
        {
            name: "Research",
            href: "/thematic-areas/research"
        },
        {
            name: "Education",
            href: "/thematic-areas/education"
        },
        {
            name: "ARSH",
            href: "/thematic-areas/arsh"
        },
        {
            name: "Agri-Preneurship",
            href: "/thematic-areas/agri-preneurship"
        },
        {
            name: "Entrepreneurship",
            href: "/thematic-areas/entrepreneurship"
        },
        {
            name: "Waste Management",
            href: "/thematic-areas/waste-management"
        },
        {
            name: "Community Development",
            href: "/thematic-areas/community-development"
        },
        {
            name: "Stories of Impact",
            href: "/thematic-areas/stories-of-impact"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-[#53C2C5]/10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-center h-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "flex items-center gap-2 group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-10 h-10 flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        src: "/logo.jpeg",
                                        alt: "Infosutra",
                                        width: 43,
                                        height: 43
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                        lineNumber: 53,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 52,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-lg bg-gradient-to-r from-[#53C2C5] to-[#7BAE4A] bg-clip-text text-transparent hidden sm:inline",
                                    children: "Infosutra"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 55,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 51,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "hidden md:flex items-center gap-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "text-slate-700 hover:text-[#53C2C5] transition-colors font-medium",
                                    children: "Home"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium",
                                            children: [
                                                "About Us",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: "w-4 h-4 transition-transform group-hover:rotate-180"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 73,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 71,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute left-0 mt-2 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 76,
                                                    columnNumber: 17
                                                }, this),
                                                aboutPages.map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: page.href,
                                                        className: "relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all",
                                                        children: page.name
                                                    }, page.name, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 75,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium",
                                            children: [
                                                "Services",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: "w-4 h-4 transition-transform group-hover:rotate-180"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 91,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute left-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 17
                                                }, this),
                                                sectors.map((sector)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: sector.href,
                                                        className: "relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all",
                                                        children: sector.name
                                                    }, sector.name, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                        lineNumber: 98,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium",
                                            children: [
                                                "Resources",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: "w-4 h-4 transition-transform group-hover:rotate-180"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 113,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute left-0 mt-2 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 116,
                                                    columnNumber: 17
                                                }, this),
                                                resourcesPages.map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: page.href,
                                                        className: "relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all",
                                                        children: page.name
                                                    }, page.name, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                        lineNumber: 118,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 115,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 110,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "flex items-center gap-1 text-slate-700 hover:text-[#53C2C5] transition-colors font-medium",
                                            children: [
                                                "Thematic Areas",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: "w-4 h-4 transition-transform group-hover:rotate-180"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute left-0 mt-2 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-[#53C2C5]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                    lineNumber: 136,
                                                    columnNumber: 17
                                                }, this),
                                                thematicAreasPages.map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: page.href,
                                                        className: "relative block px-4 py-2.5 text-slate-700 hover:bg-gradient-to-r hover:from-[#53C2C5]/10 hover:to-[#7BAE4A]/10 hover:text-[#53C2C5] transition-all",
                                                        children: page.name
                                                    }, page.name, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                                        lineNumber: 138,
                                                        columnNumber: 19
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                            lineNumber: 135,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/contact",
                                    className: "text-slate-700 hover:text-[#53C2C5] transition-colors font-medium",
                                    children: "Contact"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 148,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/contact",
                                    className: "btn-primary",
                                    children: "Partner With Us"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 154,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setMobileOpen(!mobileOpen),
                            className: "md:hidden p-2 text-slate-700",
                            children: mobileOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-6 h-6"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                lineNumber: 165,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                className: "w-6 h-6"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                lineNumber: 167,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 160,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                mobileOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "md:hidden bg-white/95 backdrop-blur-md border-t border-[#53C2C5]/20 py-4 space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "block px-4 py-2 text-slate-700 hover:text-[#53C2C5] font-medium",
                            children: "Home"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 175,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpenDropdown(openDropdown === "about" ? null : "about"),
                            className: "w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium",
                            children: [
                                "About Us",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                    className: `w-4 h-4 transition-transform ${openDropdown === "about" ? "rotate-180" : ""}`
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 189,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 182,
                            columnNumber: 13
                        }, this),
                        openDropdown === "about" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2",
                            children: aboutPages.map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: page.href,
                                    className: "block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]",
                                    onClick: ()=>setMobileOpen(false),
                                    children: page.name
                                }, page.name, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 198,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 196,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpenDropdown(openDropdown === "sectors" ? null : "sectors"),
                            className: "w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium",
                            children: [
                                "Services",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                    className: `w-4 h-4 transition-transform ${openDropdown === "sectors" ? "rotate-180" : ""}`
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 217,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 210,
                            columnNumber: 13
                        }, this),
                        openDropdown === "sectors" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2",
                            children: sectors.map((sector)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: sector.href,
                                    className: "block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]",
                                    onClick: ()=>setMobileOpen(false),
                                    children: sector.name
                                }, sector.name, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 226,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 224,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpenDropdown(openDropdown === "resources" ? null : "resources"),
                            className: "w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium",
                            children: [
                                "Resources",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                    className: `w-4 h-4 transition-transform ${openDropdown === "resources" ? "rotate-180" : ""}`
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 247,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 238,
                            columnNumber: 13
                        }, this),
                        openDropdown === "resources" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2",
                            children: resourcesPages.map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: page.href,
                                    className: "block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]",
                                    onClick: ()=>setMobileOpen(false),
                                    children: page.name
                                }, page.name, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 256,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 254,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setOpenDropdown(openDropdown === "thematic-areas" ? null : "thematic-areas"),
                            className: "w-full text-left px-4 py-2 text-slate-700 hover:text-[#53C2C5] flex justify-between items-center font-medium",
                            children: [
                                "Thematic Areas",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                    className: `w-4 h-4 transition-transform ${openDropdown === "thematic-areas" ? "rotate-180" : ""}`
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 277,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 268,
                            columnNumber: 13
                        }, this),
                        openDropdown === "thematic-areas" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-br from-[#53C2C5]/5 to-[#7BAE4A]/5 py-2",
                            children: thematicAreasPages.map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: page.href,
                                    className: "block px-8 py-2 text-sm text-slate-700 hover:text-[#53C2C5]",
                                    onClick: ()=>setMobileOpen(false),
                                    children: page.name
                                }, page.name, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                                    lineNumber: 286,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 284,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            className: "block px-4 py-2 text-slate-700 hover:text-[#53C2C5] font-medium",
                            onClick: ()=>setMobileOpen(false),
                            children: "Contact"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 297,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            className: "block px-4 py-2 btn-primary mx-4",
                            onClick: ()=>setMobileOpen(false),
                            children: "Partner With Us"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                            lineNumber: 304,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
                    lineNumber: 174,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
            lineNumber: 48,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
}),
"[project]/infosutra-Website-Design-DJ - V2/lib/hooks/useScrollAnimation.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useScrollAnimation",
    ()=>useScrollAnimation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function useScrollAnimation(options = {}) {
    const { threshold = 0.1, rootMargin = "0px", triggerOnce = true } = options;
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const observer = new IntersectionObserver(([entry])=>{
            if (entry.isIntersecting) {
                setIsVisible(true);
                // Disconnect observer if triggerOnce is true
                if (triggerOnce && ref.current) {
                    observer.disconnect();
                }
            } else if (!triggerOnce) {
                // Allow re-triggering if triggerOnce is false
                setIsVisible(false);
            }
        }, {
            threshold,
            rootMargin
        });
        if (ref.current) {
            observer.observe(ref.current);
        }
        return ()=>{
            observer.disconnect();
        };
    }, [
        threshold,
        rootMargin,
        triggerOnce
    ]);
    return {
        isVisible,
        ref
    };
}
}),
"[project]/infosutra-Website-Design-DJ - V2/lib/utils/animations.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Animation utility functions for consistent animation patterns
 */ /**
 * Calculate stagger delay for sequential animations
 *
 * @param index - Index of the element in the sequence
 * @param baseDelay - Base delay in milliseconds (default: 100ms)
 * @returns Inline style object with animation delay
 *
 * @example
 * ```tsx
 * items.map((item, index) => (
 *   <div key={index} style={getStaggerDelay(index)}>
 *     {item}
 *   </div>
 * ))
 * ```
 */ __turbopack_context__.s([
    "ANIMATIONS",
    ()=>ANIMATIONS,
    "DELAYS",
    ()=>DELAYS,
    "TRANSITIONS",
    ()=>TRANSITIONS,
    "getAnimationClass",
    ()=>getAnimationClass,
    "getStaggerDelay",
    ()=>getStaggerDelay
]);
function getStaggerDelay(index, baseDelay = 100) {
    return {
        animationDelay: `${index * baseDelay}ms`
    };
}
function getAnimationClass(animation, isVisible) {
    return isVisible ? animation : "opacity-0";
}
const ANIMATIONS = {
    fadeIn: "animate-fade-in",
    fadeInUp: "animate-fade-in-up",
    fadeInDown: "animate-fade-in-down",
    fadeInLeft: "animate-fade-in-left",
    fadeInRight: "animate-fade-in-right",
    scaleIn: "animate-scale-in",
    bounceIn: "animate-bounce-in",
    slideUp: "animate-slide-up",
    pulseSoft: "animate-pulse-soft",
    glow: "animate-glow",
    float: "animate-float",
    accordionDown: "animate-accordion-down",
    accordionUp: "animate-accordion-up"
};
const DELAYS = {
    short: "animation-delay-200",
    medium: "animation-delay-300",
    long: "animation-delay-400"
};
const TRANSITIONS = {
    all: "transition-all",
    colors: "transition-colors",
    transform: "transition-transform"
};
}),
"[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/linkedin.js [app-ssr] (ecmascript) <export default as Linkedin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/twitter.js [app-ssr] (ecmascript) <export default as Twitter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/mail.js [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/lib/hooks/useScrollAnimation.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/lib/utils/animations.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function Footer() {
    const { isVisible: footerVisible, ref: footerRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.1
    });
    const footerColumns = [
        {
            title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "font-bold text-lg mb-4 flex items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        src: "/logo.jpeg",
                        alt: "Infosutra",
                        width: 43,
                        height: 43
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 18,
                        columnNumber: 11
                    }, this),
                    "Infosutra"
                ]
            }, void 0, true, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 17,
                columnNumber: 9
            }, this),
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-white/80 leading-relaxed",
                children: "Partnering for sustainable development, innovation, and inclusive growth across communities."
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 23,
                columnNumber: 9
            }, this)
        },
        {
            title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "font-bold text-lg mb-4",
                children: "Quick Links"
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 30,
                columnNumber: 14
            }, this),
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "space-y-2 text-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/about/about-infosutra",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "About Us"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 34,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/sectors#education",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "Services"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 42,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/thematic-areas",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "Thematic Areas"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 50,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "Contact"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 58,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this)
        },
        {
            title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "font-bold text-lg mb-4",
                children: "Our Focus Areas"
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 69,
                columnNumber: 14
            }, this),
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "space-y-2 text-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/sectors#education",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "Education & Learning"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 73,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/sectors#health",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "Health & Nutrition"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 81,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/sectors#waste",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "Waste Management"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 89,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/sectors#research",
                            className: "text-white/80 hover:text-white transition-colors",
                            children: "Research & Innovation"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 97,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 71,
                columnNumber: 9
            }, this)
        },
        {
            title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "font-bold text-lg mb-4",
                children: "Get In Touch"
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 108,
                columnNumber: 14
            }, this),
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "space-y-3 text-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                lineNumber: 112,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "mailto:contact@infosutra.co.in",
                                className: "text-white/80 hover:text-white transition-colors",
                                children: "contact@infosutra.co.in"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                lineNumber: 113,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "tel:+911234567890",
                                className: "text-white/80 hover:text-white transition-colors",
                                children: [
                                    "+91 9721663322",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, this),
                                    "+91 8527697795"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                lineNumber: 122,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 120,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                lineNumber: 132,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-white/80",
                                children: "LUCKNOW, UTTAR PRADESH PIN-226010 (INDIA)"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                lineNumber: 133,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                        lineNumber: 131,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                lineNumber: 110,
                columnNumber: 9
            }, this)
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "text-white",
        style: {
            background: "linear-gradient(to right,#7BAE4A, #2d6930 )"
        },
        ref: footerRef,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-4 gap-8 mb-8",
                    children: footerColumns.map((column, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: footerVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0",
                            style: footerVisible ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStaggerDelay"])(index, 100) : undefined,
                            children: [
                                column.title,
                                column.content
                            ]
                        }, index, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 151,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                    lineNumber: 149,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `border-t border-white/20 pt-8 flex justify-between items-center flex-wrap gap-4 ${footerVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeIn : "opacity-0"}`,
                    style: footerVisible ? {
                        animationDelay: "400ms"
                    } : undefined,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-white/60",
                            children: "© 2025 Infosutra. All rights reserved. Building partnerships for sustainable change."
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 169,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "#",
                                    className: "text-white/60 hover:text-white transition-all hover:scale-110",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__["Linkedin"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                        lineNumber: 178,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                    lineNumber: 174,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "#",
                                    className: "text-white/60 hover:text-white transition-all hover:scale-110",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__["Twitter"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                        lineNumber: 184,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "#",
                                    className: "text-white/60 hover:text-white transition-all hover:scale-110",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                                    lineNumber: 186,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                            lineNumber: 173,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
                    lineNumber: 163,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
            lineNumber: 148,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
}
}),
"[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CommunityDevelopmentPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Groups$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/Groups.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$BatteryChargingFull$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/BatteryChargingFull.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Diamond$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/Diamond.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Security$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/Security.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Public$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/Public.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Assignment$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/Assignment.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/BarChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$TrendingUp$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/TrendingUp.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Spa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@mui/icons-material/esm/Spa.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/lib/hooks/useScrollAnimation.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/lib/utils/animations.ts [app-ssr] (ecmascript)");
"use client";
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
;
;
;
;
function CommunityDevelopmentPage() {
    const { isVisible: heroVisible, ref: heroRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.1
    });
    const { isVisible: contentVisible, ref: contentRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    const { isVisible: ctaVisible, ref: ctaRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    const { isVisible: whyVisible, ref: whyRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    const { isVisible: focusVisible, ref: focusRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    const { isVisible: impactVisible, ref: impactRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    const { isVisible: offersVisible, ref: offersRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    const getStaggerDelay = (index)=>({
            animationDelay: `${index * 100}ms`
        });
    const initiatives = [
        "Participatory planning and development",
        "Community capacity building",
        "Livelihood enhancement programs",
        "Social infrastructure development",
        "Women's empowerment initiatives",
        "Youth engagement and leadership",
        "Community resource management"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Navigation"], {}, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                ref: heroRef,
                className: "text-white py-20",
                style: {
                    background: "linear-gradient(135deg, #7BAE4A 0%, #8BD3DF 50%, #53C2C5 100%)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `flex justify-center mb-4 ${heroVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeIn : "opacity-0"}`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center hover:scale-110 hover:rotate-6 transition-all duration-300",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Groups$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    sx: {
                                        fontSize: 32,
                                        color: "white"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 76,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: `text-5xl font-bold mb-4 ${heroVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInDown : "opacity-0"}`,
                            children: "Community Development"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: `text-xl text-white/90 ${heroVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                            children: "Building resilient communities through participatory approaches and sustainable development initiatives"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                    lineNumber: 69,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                ref: contentRef,
                className: "py-20 bg-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-12 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `${contentVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInLeft : "opacity-0"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-3xl font-bold text-[#357a38] mb-6",
                                        children: "Our Community Development Approach"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                        lineNumber: 106,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg text-slate-700 mb-6 leading-relaxed",
                                        children: "We work with communities to identify their needs, build their capacities, and create sustainable solutions. Our approach is participatory, inclusive, and focused on empowering communities to drive their own development."
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg text-slate-700 mb-6 leading-relaxed",
                                        children: "Through partnerships with local organizations, government bodies, and community leaders, we implement programs that address multiple dimensions of development - economic, social, and environmental - to create lasting positive change."
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                        lineNumber: 115,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `bg-[#f5f6f7] p-8 rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${contentVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-2xl font-bold text-[#357a38] mb-6",
                                        children: "What We Offer"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-4",
                                        children: initiatives.map((initiative, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-3 text-slate-700",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        className: "w-5 h-5 text-[#6b8e23] shrink-0 mt-0.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                        lineNumber: 133,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: initiative
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                        lineNumber: 134,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, i, true, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                lineNumber: 132,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                        lineNumber: 130,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                lineNumber: 122,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                    lineNumber: 99,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-white",
                ref: whyRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: `text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${whyVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInDown : "opacity-0"}`,
                                    children: "Why Choose Infosutra"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 147,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex justify-center items-center gap-2 mb-4 ${whyVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeIn : "opacity-0"} animation-delay-200`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-1 w-12 sm:w-16 bg-[#53C2C5]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 159,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-1 w-16 sm:w-24 bg-[#7BAE4A]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 154,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: `text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${whyVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-300`,
                                    children: "Why Infosutra Is Your Partner in Community Development"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 162,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 146,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-4xl mx-auto",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `bg-[#f5f6f7] p-8 rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${whyVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-2xl font-bold text-[#1e3a5f] mb-6",
                                        children: "Key Points:"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                        lineNumber: 176,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-4 text-slate-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        className: "text-[#1e3a5f]",
                                                        children: "Proven Expertise:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "Over two decades of experience in creating impactful community programs."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                lineNumber: 180,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        className: "text-[#1e3a5f]",
                                                        children: "Collaborative Approach:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                        lineNumber: 186,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "Partnering with governments, non-profits, and local organizations for inclusive development."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                lineNumber: 185,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        className: "text-[#1e3a5f]",
                                                        children: "Holistic Solutions:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                        lineNumber: 193,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "Addressing social, economic, and environmental needs through integrated approaches."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                lineNumber: 192,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        className: "text-[#1e3a5f]",
                                                        children: "Empowerment-Focused:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                        lineNumber: 200,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    "Strengthening local leadership and fostering self-sufficiency within communities."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                lineNumber: 199,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-white",
                ref: focusRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: `text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${focusVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInDown : "opacity-0"}`,
                                    children: "Focus Areas"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 216,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex justify-center items-center gap-2 mb-4 ${focusVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeIn : "opacity-0"} animation-delay-200`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-1 w-12 sm:w-16 bg-[#53C2C5]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 228,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-1 w-16 sm:w-24 bg-[#7BAE4A]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 229,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: `text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${focusVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-300`,
                                    children: "Our Focus Areas in Community Development"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 231,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 215,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8",
                            children: [
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$BatteryChargingFull$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Capacity Building & Empowerment",
                                    description: "Enhancing skills, knowledge, and abilities to empower individuals and communities to lead their own development."
                                },
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Diamond$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Economic Development & Livelihood Support",
                                    description: "Creating opportunities through entrepreneurship training, microfinance, and vocational skills to build economic resilience and stability."
                                },
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Security$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Education & Health Initiatives",
                                    description: "Improving access to quality education and healthcare through literacy programs, health education campaigns, and nutrition initiatives."
                                },
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Public$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Civic Engagement & Social Inclusion",
                                    description: "Encouraging inclusive participation, ensuring marginalized groups are heard, and fostering a sense of collective responsibility within communities."
                                }
                            ].map((area, index)=>{
                                const Icon = area.icon;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `bg-[#f5f6f7] p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${focusVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"}`,
                                    style: focusVisible ? getStaggerDelay(index) : undefined,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-4 md:mb-6 flex justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    sx: {
                                                        fontSize: {
                                                            xs: 32,
                                                            md: 40
                                                        },
                                                        color: "#1e3a5f"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                    lineNumber: 277,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                lineNumber: 276,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 275,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 text-center",
                                            children: area.title
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 282,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm sm:text-base text-slate-700 leading-relaxed text-center",
                                            children: area.description
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 285,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 268,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 239,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                    lineNumber: 214,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 213,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-white",
                ref: impactRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-4xl font-bold text-[#1e3a5f] mb-4",
                                    children: "Impact Section"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 299,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-center items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-12 h-1 bg-[#1e3a5f]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 303,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-16 h-1 bg-[#9acd32]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 304,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 302,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 298,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                            children: [
                                {
                                    metric: "1,000+",
                                    description: "individuals trained in capacity-building programs."
                                },
                                {
                                    metric: "1,000+",
                                    description: "families supported through livelihood initiatives."
                                },
                                {
                                    metric: "20+",
                                    description: "inclusive development projects implemented."
                                }
                            ].map((stat, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `bg-[#f5f6f7] p-8 rounded-lg text-center shadow-md hover:shadow-lg hover:scale-105 hover:-translate-y-1 transition-all duration-300 ${impactVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"}`,
                                    style: impactVisible ? getStaggerDelay(index) : undefined,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-5xl font-bold text-[#1e3a5f] mb-4",
                                            children: stat.metric
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 331,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-slate-600 leading-relaxed",
                                            children: stat.description
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 334,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 324,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 307,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                    lineNumber: 297,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 296,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-white",
                ref: offersRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: `text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 ${offersVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInDown : "opacity-0"}`,
                                    children: "What Infosutra Offers"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 347,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex justify-center items-center gap-2 mb-4 ${offersVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeIn : "opacity-0"} animation-delay-200`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-1 w-12 sm:w-16 bg-[#53C2C5]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 359,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-1 w-16 sm:w-24 bg-[#7BAE4A]"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 360,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 354,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: `text-xl sm:text-2xl font-semibold text-[#1e3a5f] ${offersVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-300`,
                                    children: "How Infosutra Supports Community Development"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 362,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 346,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
                            children: [
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Assignment$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Program Strategy & Planning",
                                    description: "Tailored strategies to address local needs and ensure long-term sustainability."
                                },
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Training & Capacity Building",
                                    description: "Empowering local leaders and organizations to take active roles in addressing challenges."
                                },
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Groups$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Livelihood Support & Economic Development",
                                    description: "Skills training, entrepreneurship programs, and financial services to foster economic growth."
                                },
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$Spa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Community Engagement & Mobilization",
                                    description: "Encouraging active participation in decision-making and development processes."
                                },
                                {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$mui$2f$icons$2d$material$2f$esm$2f$TrendingUp$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
                                    title: "Impact Assessment & Evaluation",
                                    description: "Monitoring and evaluating program outcomes to ensure continuous improvement."
                                }
                            ].map((offer, index)=>{
                                const Icon = offer.icon;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `bg-[#f5f6f7] p-6 md:p-8 rounded-xl hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 group ${offersVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"}`,
                                    style: offersVisible ? getStaggerDelay(index) : undefined,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-4 md:mb-6 flex justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    sx: {
                                                        fontSize: {
                                                            xs: 32,
                                                            md: 40
                                                        },
                                                        color: "#1e3a5f"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                    lineNumber: 415,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                                lineNumber: 414,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 413,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "text-lg sm:text-xl font-bold text-[#1e3a5f] mb-3 text-center",
                                            children: offer.title
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 420,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm sm:text-base text-slate-700 leading-relaxed text-center",
                                            children: offer.description
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                            lineNumber: 423,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 406,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 371,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                    lineNumber: 345,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 344,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 text-white text-center",
                style: {
                    background: "linear-gradient(135deg, #53C2C5 0%, #7BAE4A 50%, #8BD3DF 100%)"
                },
                ref: ctaRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto px-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: `text-4xl font-bold mb-4 ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInDown : "opacity-0"}`,
                            children: "Interested in Community Development?"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 443,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: `text-xl mb-8 text-white/90 ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                            children: "Let's discuss how we can partner to build stronger, more resilient communities."
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 450,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            className: `inline-flex items-center gap-2 btn-secondary hover:scale-105 transition-transform ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-300`,
                            children: [
                                "Get in Touch",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                                    lineNumber: 465,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                            lineNumber: 458,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                    lineNumber: 442,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 434,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/thematic-areas/community-development/page.tsx",
                lineNumber: 470,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
];

//# sourceMappingURL=infosutra-Website-Design-DJ%20-%20V2_1a925c9e._.js.map