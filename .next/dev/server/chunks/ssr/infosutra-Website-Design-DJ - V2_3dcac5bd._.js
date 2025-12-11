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
"[project]/infosutra-Website-Design-DJ - V2/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/building-2.js [app-ssr] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AwardIcon$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/award.js [app-ssr] (ecmascript) <export default as AwardIcon>");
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
function Home() {
    // Scroll animation hooks for different sections
    const { isVisible: statsVisible, ref: statsRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.1
    });
    const { isVisible: sectorsVisible, ref: sectorsRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.1
    });
    const { isVisible: testimonialsVisible, ref: testimonialsRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.1
    });
    const { isVisible: ctaVisible, ref: ctaRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    const sectors = [
        {
            id: "education",
            name: "Education & Learning",
            image: "/EDU.jpg",
            description: "Transforming learning ecosystems through teacher training, curriculum development, and digital literacy programs.",
            color: "from-[#7BAE4A] to-[#C9D86A]",
            stats: "50,000+ students impacted"
        },
        {
            id: "health",
            name: "Health & Nutrition",
            image: "/HN.jpg",
            description: "Building healthier communities through preventive healthcare, nutrition programs, and capacity building.",
            color: "from-[#53C2C5] to-[#8BD3DF]",
            stats: "35% reduction in malnutrition"
        },
        {
            id: "waste",
            name: "Waste Management",
            image: "/WM.jpg",
            description: "Creating circular economies through innovative waste solutions, recycling programs, and environmental awareness.",
            color: "from-[#8BD3DF] to-[#53C2C5]",
            stats: "70% waste diversion achieved"
        },
        {
            id: "research",
            name: "Research & Innovation",
            image: "/Reserch.jpg",
            description: "Driving evidence-based solutions through rigorous research, data analytics, and collaborative innovation.",
            color: "from-[#C9D86A] to-[#7BAE4A]",
            stats: "150+ research initiatives"
        }
    ];
    const stats = [
        {
            value: "500,000+",
            label: "Lives Impacted",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
            gradient: "from-[#53C2C5] to-[#7BAE4A]"
        },
        {
            value: "150+",
            label: "Partner Organizations",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"],
            gradient: "from-[#7BAE4A] to-[#C9D86A]"
        },
        {
            value: "12",
            label: "States Covered",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
            gradient: "from-[#C9D86A] to-[#8BD3DF]"
        },
        {
            value: "25+",
            label: "Years of Excellence",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AwardIcon$3e$__["AwardIcon"],
            gradient: "from-[#8BD3DF] to-[#53C2C5]"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Navigation"], {}, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "relative h-screen text-white overflow-hidden",
                style: {
                    backgroundImage: "linear-gradient(135deg, rgba(83, 194, 197, 0.34) 0%, rgba(123, 174, 74, 0.34) 50%, rgba(139, 211, 223, 0.30) 100%), url('/BG-HERO-SEC.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 127,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float animation-delay-500"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-1/2 left-1/2 w-64 h-64 bg-[#C9D86A]/10 rounded-full blur-3xl animate-pulse-soft"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative h-full flex items-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-w-2xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "font-dreaming text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-down",
                                        children: "Building Sustainable Futures Through Partnership & Innovation"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                        lineNumber: 135,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xl md:text-2xl mb-8 text-white/90 animate-fade-in-up animation-delay-200",
                                        children: "Infosutra partners with communities, governments, and organizations to drive meaningful change in education, health, environment, and research."
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                        lineNumber: 138,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/case-studies",
                                                className: "btn-primary flex items-center justify-center gap-2 hover:scale-105 transition-transform",
                                                children: [
                                                    "Explore Our Work",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "w-5 h-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                        lineNumber: 149,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                lineNumber: 144,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/contact",
                                                className: "btn-secondary flex items-center justify-center gap-2 hover:scale-105 transition-transform",
                                                children: [
                                                    "Partner With Us",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "w-5 h-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                        lineNumber: 156,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                lineNumber: 151,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                        lineNumber: 143,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 134,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-gradient-to-br from-[#f5f6f7] to-white",
                ref: statsRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: `font-dreaming text-4xl md:text-5xl font-bold text-center mb-4 gradient-text ${statsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeIn : "opacity-0"}`,
                            children: "Our Impact in Numbers"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: `text-center text-slate-600 mb-12 max-w-2xl mx-auto ${statsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                            children: "Transforming lives and communities through sustainable partnerships"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8",
                            children: stats.map((stat, index)=>{
                                const Icon = stat.icon;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `group relative ${statsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].scaleIn : "opacity-0"}`,
                                    style: statsVisible ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStaggerDelay"])(index, 100) : undefined,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 rounded-2xl bg-gradient-to-br from-[#53C2C5]/20 to-[#7BAE4A]/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 195,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative h-full text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:border-[#53C2C5]/40",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mb-6 flex justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `w-20 h-20 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-xl`,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                            className: "w-10 h-10"
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                            lineNumber: 201,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-5xl font-bold bg-gradient-to-br from-[#53C2C5] to-[#7BAE4A] bg-clip-text text-transparent mb-3",
                                                    children: stat.value
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-slate-700 font-medium",
                                                    children: stat.label
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 196,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                    lineNumber: 188,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 184,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                    lineNumber: 169,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-white",
                ref: sectorsRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: `font-dreaming text-4xl md:text-5xl font-bold mb-4 gradient-text ${sectorsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInDown : "opacity-0"}`,
                                    children: "Our Sector Expertise"
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                    lineNumber: 220,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: `text-lg text-slate-600 max-w-2xl mx-auto ${sectorsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                                    children: "We bring deep domain knowledge and practical experience across key sectors, working collaboratively to create sustainable, scalable impact."
                                }, void 0, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                            children: sectors.map((sector, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `group relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 flex flex-col md:flex-row ${sectorsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"}`,
                                    style: sectorsVisible ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStaggerDelay"])(index, 150) : undefined,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-gradient-to-br from-[#53C2C5]/10 to-[#7BAE4A]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 247,
                                            columnNumber: 17
                                        }, this),
                                        sector.image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    src: sector.image,
                                                    alt: sector.name,
                                                    fill: true,
                                                    className: "object-cover transition-transform duration-700 group-hover:scale-110",
                                                    sizes: "(max-width: 768px) 100vw, 50vw"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 250,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 257,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 249,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `w-full md:w-1/2 h-40 md:h-auto bg-gradient-to-br ${sector.color} p-8 flex items-center justify-center text-6xl`,
                                            children: sector.icon
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 260,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative p-8 w-full md:w-1/2 flex flex-col justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "font-dreaming text-2xl font-bold bg-gradient-to-r from-[#53C2C5] to-[#7BAE4A] bg-clip-text text-transparent mb-3",
                                                            children: sector.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                            lineNumber: 268,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-slate-600 mb-4 leading-relaxed",
                                                            children: sector.description
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                            lineNumber: 271,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[#C9D86A] font-semibold text-sm mb-4",
                                                            children: sector.stats
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                            lineNumber: 274,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 267,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: `/sectors#${sector.id}`,
                                                    className: "inline-flex items-center text-[#53C2C5] font-semibold hover:text-[#7BAE4A] transition-colors group/link",
                                                    children: [
                                                        "Learn More",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            className: "w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1"
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                            lineNumber: 283,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 278,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 266,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, sector.id, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                    lineNumber: 240,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 238,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                    lineNumber: 218,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-gradient-to-br from-[#f5f6f7] to-white",
                ref: testimonialsRef,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: `font-dreaming text-4xl md:text-5xl font-bold text-center mb-4 gradient-text ${testimonialsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeIn : "opacity-0"}`,
                            children: "Voices from the Field"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 298,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: `text-center text-slate-600 mb-12 max-w-2xl mx-auto ${testimonialsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                            children: "Real stories from our partners and communities"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 305,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                            children: [
                                {
                                    quote: "Infosutra's approach to community-centered education has transformed our district's learning outcomes. Their commitment to working alongside teachers and students, not just for them, makes all the difference.",
                                    author: "Dr. Priya Sharma",
                                    title: "District Education Officer, Maharashtra"
                                },
                                {
                                    quote: "The waste management solutions implemented by Infosutra have not only cleaned our streets but created sustainable livelihoods for our community. It's a model of true partnership.",
                                    author: "Rajesh Kumar",
                                    title: "Municipal Commissioner, Karnataka"
                                },
                                {
                                    quote: "Their research-backed approach to nutrition programs helped us reach over 10,000 mothers and children. The impact is visible in healthier families and stronger communities.",
                                    author: "Anita Desai",
                                    title: "NGO Director, Rajasthan"
                                }
                            ].map((testimonial, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `group relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-white/50 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${testimonialsVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"}`,
                                    style: testimonialsVisible ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getStaggerDelay"])(index, 150) : undefined,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-gradient-to-br from-[#53C2C5]/10 to-[#8BD3DF]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                        }, void 0, false, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 343,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-6xl text-[#53C2C5] mb-4 leading-none",
                                                    children: '"'
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 345,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-slate-700 mb-6 italic leading-relaxed",
                                                    children: testimonial.quote
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 348,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border-t border-[#53C2C5]/20 pt-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "font-semibold text-[#53C2C5] mb-1",
                                                            children: testimonial.author
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                            lineNumber: 352,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-slate-600",
                                                            children: testimonial.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                            lineNumber: 355,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                                    lineNumber: 351,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                            lineNumber: 344,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                    lineNumber: 334,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                            lineNumber: 313,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                    lineNumber: 297,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "relative py-24 text-white overflow-hidden",
                style: {
                    background: "linear-gradient(135deg, #53C2C5 0%, #7BAE4A 50%, #8BD3DF 100%)"
                },
                ref: ctaRef,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 377,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute bottom-10 left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float animation-delay-500"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 378,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                        lineNumber: 376,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: `font-dreaming text-4xl md:text-5xl font-bold mb-6 ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInDown : "opacity-0"}`,
                                children: "Ready to Create Impact Together?"
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 382,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: `text-xl mb-10 text-white/95 max-w-2xl mx-auto leading-relaxed ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                                children: "Whether you're a government agency, NGO, corporate partner, or community organization, let's collaborate to drive meaningful change."
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 389,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/contact",
                                className: `btn-secondary hover:scale-105 transition-all duration-300 inline-flex items-center gap-2 ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].scaleIn : "opacity-0"} animation-delay-400`,
                                children: [
                                    "Start a Conversation",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                        lineNumber: 405,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                                lineNumber: 398,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                        lineNumber: 381,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                lineNumber: 367,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/page.tsx",
                lineNumber: 410,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
];

//# sourceMappingURL=infosutra-Website-Design-DJ%20-%20V2_3dcac5bd._.js.map