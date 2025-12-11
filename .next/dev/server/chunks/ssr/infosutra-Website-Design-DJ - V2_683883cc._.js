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
"[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SectorsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/components/navigation.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/components/footer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/leaf.js [app-ssr] (ecmascript) <export default as Leaf>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/lightbulb.js [app-ssr] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/@radix-ui/react-tabs/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/infosutra-Website-Design-DJ - V2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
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
function SectorsPage() {
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("education");
    const { isVisible: ctaVisible, ref: ctaRef } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$hooks$2f$useScrollAnimation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollAnimation"])({
        threshold: 0.2
    });
    // Handle URL hash to set active tab
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleHash = ()=>{
            const hash = window.location.hash.slice(1); // Remove the '#' symbol
            if (hash && [
                "education",
                "health",
                "waste",
                "research"
            ].includes(hash)) {
                setActiveTab(hash);
                // Scroll to tabs section after a brief delay to ensure DOM is ready
                setTimeout(()=>{
                    const tabsSection = document.getElementById("tabs-section");
                    if (tabsSection) {
                        tabsSection.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }
                }, 100);
            }
        };
        // Check hash on initial load
        handleHash();
        // Listen for hash changes (e.g., when clicking links from footer)
        window.addEventListener("hashchange", handleHash);
        return ()=>window.removeEventListener("hashchange", handleHash);
    }, []);
    const sectors = [
        {
            id: "education",
            name: "Education",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
            gradientStyle: {
                background: "linear-gradient(135deg, #7BAE4A, #C9D86A)"
            },
            image: "/EDU.jpg",
            description: "Transforming learning ecosystems through innovative, inclusive, and sustainable approaches.",
            initiatives: [
                "Teacher training and professional development",
                "Curriculum design and pedagogical innovation",
                "Digital literacy and EdTech integration",
                "Learning assessments and monitoring",
                "School leadership and management"
            ]
        },
        {
            id: "health",
            name: "Health & Nutrition",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"],
            gradientStyle: {
                background: "linear-gradient(135deg, #53C2C5, #8BD3DF)"
            },
            image: "/HN.jpg",
            description: "Building healthier communities through evidence-based interventions, preventive healthcare programs, and nutrition initiatives that strengthen community resilience.",
            initiatives: [
                "Community Health Programs",
                "Nutrition & Food Security",
                "Maternal & Child Health",
                "Disease Prevention & Awareness",
                "Health Systems Strengthening"
            ]
        },
        {
            id: "waste",
            name: "Waste Management",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__["Leaf"],
            gradientStyle: {
                background: "linear-gradient(135deg, #8BD3DF, #53C2C5)"
            },
            image: "/WM.jpg",
            description: "Creating circular economies through innovative waste solutions, community recycling programs, and environmental awareness that drive sustainable livelihoods.",
            initiatives: [
                "Zero Waste Models",
                "Recycling Program Development",
                "Waste Segregation Systems",
                "Community Awareness Campaigns",
                "Green Job Creation"
            ]
        },
        {
            id: "research",
            name: "Research & Innovation",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"],
            gradientStyle: {
                background: "linear-gradient(135deg, #C9D86A, #7BAE4A)"
            },
            image: "/Reserch.jpg",
            description: "Driving evidence-based solutions through rigorous research, data analytics, and collaborative innovation that inform policy and practice.",
            initiatives: [
                "Applied Research Studies",
                "Data Analytics & Insights",
                "Impact Evaluation",
                "Policy Research",
                "Innovation Labs"
            ]
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Navigation"], {}, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "text-white py-20",
                style: {
                    background: "linear-gradient(135deg, #53C2C5 0%, #7BAE4A 50%, #8BD3DF 100%)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-5xl font-bold mb-4 animate-fade-in-down",
                            children: "Our Sector Expertise"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl text-white/90 animate-fade-in-up animation-delay-200",
                            children: "Deep domain knowledge across education, health, environment, and research"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                    lineNumber: 129,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "tabs-section",
                className: "py-20 bg-[#f5f6f7]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
                        value: activeTab,
                        onValueChange: (value)=>{
                            setActiveTab(value);
                            // Update URL hash when tab changes
                            window.history.replaceState(null, "", `#${value}`);
                        },
                        className: "w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["List"], {
                                className: "flex flex-wrap justify-center gap-4 mb-12 border-b border-gray-300 pb-4",
                                children: sectors.map((sector)=>{
                                    const SectorIcon = sector.icon;
                                    const isActive = activeTab === sector.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"], {
                                        value: sector.id,
                                        className: `
                      flex min-w-[220px] items-center justify-center gap-3 px-6 py-4 rounded-t-lg font-semibold text-lg transition-all duration-200 text-center border-b-2 border-transparent
                      ${isActive ? "bg-white text-[#53C2C5] border-[#53C2C5] shadow-sm" : "text-slate-600 hover:text-[#53C2C5] hover:bg-white/50"}
                    `,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectorIcon, {
                                                className: `w-5 h-5 ${isActive ? "text-[#53C2C5]" : "text-slate-500"}`
                                            }, void 0, false, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                lineNumber: 170,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: sector.name
                                            }, void 0, false, {
                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                lineNumber: 175,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, sector.id, true, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                        lineNumber: 158,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            sectors.map((sector)=>{
                                const SectorIcon = sector.icon;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$tabs$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"], {
                                    value: sector.id,
                                    className: "mt-8",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-lg shadow-lg overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-2 gap-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-[500px] md:h-auto",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-full w-full",
                                                        style: sector.gradientStyle,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                            src: sector.image || "/placeholder.svg",
                                                            alt: sector.name,
                                                            className: "w-full h-full object-cover"
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                            lineNumber: 198,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                        lineNumber: 194,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                    lineNumber: 193,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-8 md:p-12 flex flex-col justify-between",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-4 mb-6",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-12 h-12 bg-[#53C2C5] rounded-lg flex items-center justify-center",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectorIcon, {
                                                                                className: "w-6 h-6 text-white"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                                lineNumber: 212,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                            lineNumber: 211,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                                            className: "text-3xl font-bold text-[#53C2C5]",
                                                                            children: sector.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                            lineNumber: 214,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                    lineNumber: 210,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-lg text-slate-700 mb-8 leading-relaxed",
                                                                    children: sector.description
                                                                }, void 0, false, {
                                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                    lineNumber: 220,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "mb-8",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "text-xl font-bold text-[#53C2C5] mb-4",
                                                                            children: "What We Offer"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                            lineNumber: 226,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "space-y-3",
                                                                            children: sector.initiatives.map((initiative, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    className: "flex items-start gap-3 text-slate-700",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                                            className: "w-5 h-5 text-[#53C2C5] shrink-0 mt-0.5"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                                            lineNumber: 235,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            children: initiative
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                                            lineNumber: 236,
                                                                                            columnNumber: 35
                                                                                        }, this)
                                                                                    ]
                                                                                }, i, true, {
                                                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                                    lineNumber: 231,
                                                                                    columnNumber: 33
                                                                                }, this))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                            lineNumber: 229,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                                    lineNumber: 225,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                            lineNumber: 208,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/contact",
                                                            className: "inline-block w-full md:w-auto text-center px-8 py-3 bg-[#53C2C5] text-white font-semibold rounded-lg hover:bg-[#7BAE4A] transition-colors duration-200",
                                                            children: "Discuss This Service"
                                                        }, void 0, false, {
                                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                            lineNumber: 244,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                            lineNumber: 191,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 19
                                    }, this)
                                }, sector.id, false, {
                                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                                    lineNumber: 185,
                                    columnNumber: 17
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                        lineNumber: 143,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                    lineNumber: 142,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                lineNumber: 141,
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
                            children: "Interested in Collaboration?"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                            lineNumber: 270,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: `text-xl mb-8 text-white/90 ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-200`,
                            children: "Let's discuss how we can partner to create sustainable impact in your community."
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                            lineNumber: 277,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/contact",
                            className: `btn-secondary hover:scale-105 transition-transform ${ctaVisible ? __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$lib$2f$utils$2f$animations$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ANIMATIONS"].fadeInUp : "opacity-0"} animation-delay-300`,
                            children: "Get in Touch"
                        }, void 0, false, {
                            fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                            lineNumber: 285,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                    lineNumber: 269,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$infosutra$2d$Website$2d$Design$2d$DJ__$2d$__V2$2f$components$2f$footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                fileName: "[project]/infosutra-Website-Design-DJ - V2/app/sectors/page.tsx",
                lineNumber: 296,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
];

//# sourceMappingURL=infosutra-Website-Design-DJ%20-%20V2_683883cc._.js.map