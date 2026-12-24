/* mini-g-002 */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // g:react-dom/client
  var require_client = __commonJS({
    "g:react-dom/client"(exports, module) {
      module.exports = window.__R["react-dom/client"];
    }
  });

  // g:react
  var require_react = __commonJS({
    "g:react"(exports, module) {
      module.exports = window.__R["react"];
    }
  });

  // g:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "g:react/jsx-runtime"(exports, module) {
      module.exports = window.__R["react/jsx-runtime"];
    }
  });

  // <stdin>
  var import_client = __toESM(require_client());

  // a:app
  var import_react4 = __toESM(require_react());

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  var import_react3 = __toESM(require_react(), 1);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
  var toKebabCase = (value) => {
    if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) return value;
    return (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
  function toLucideIconData(iconName, iconNode, aliases = []) {
    if (iconNode == null) {
      throw new Error("[lucide]: iconNode is required when icon name is used");
    }
    return {
      name: toKebabCase(iconName),
      size: 24,
      node: iconNode,
      ...aliases.length > 0 ? { aliases } : {}
    };
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
  var toCamelCase = (string) => {
    let out = "";
    let upperNext = false;
    for (const ch of string) {
      if (ch === "-" || ch === "_" || ch <= " ") {
        upperNext = out.length > 0;
        continue;
      }
      if (out.length === 0) {
        out += ch.toLowerCase();
      } else {
        out += upperNext ? ch.toUpperCase() : ch;
      }
      upperNext = false;
    }
    return out;
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
  var import_react2 = __toESM(require_react(), 1);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
  var mergeClasses = (...classes) => {
    const tokens = /* @__PURE__ */ new Set();
    for (const cls of classes) {
      if (typeof cls !== "string") continue;
      for (const token of cls.split(/\s+/)) {
        if (token) tokens.add(token);
      }
    }
    return [...tokens].join(" ");
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
  function isDefined(value) {
    return value !== null && value !== void 0;
  }
  function buildLucideIconNode(icon, params = {}) {
    const attributeNames = params.attributeNames ?? {};
    const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
    const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
    const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
    const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
    const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
    const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
    const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
    let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
    if (params.absoluteStrokeWidth) {
      const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
      if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
    }
    const attributes = {
      ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
        attrs[getAttributeName(attrName)] = value;
        return attrs;
      }, {}),
      ..."color" in params && params.color && {
        [getAttributeName("stroke")]: params.color
      },
      ..."size" in params && isDefined(params.size) && {
        [getAttributeName("width")]: params.size,
        [getAttributeName("height")]: params.size
      },
      ..."width" in params && isDefined(params.width) && {
        [getAttributeName("width")]: params.width
      },
      ..."height" in params && isDefined(params.height) && {
        [getAttributeName("height")]: params.height
      },
      [getAttributeName("stroke-width")]: calculatedStrokeWidth,
      ...className && {
        [getAttributeName("class")]: className
      },
      [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
      ...params.hasA11yProp === false ? {
        [getAttributeName("aria-hidden")]: "true"
      } : {},
      ..."attributes" in params && params.attributes
    };
    return [
      "svg",
      attributes,
      icon.node.map((child) => {
        const [name, attrs, children] = child;
        const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
        return children ? [name, nextAttrs, children] : [name, nextAttrs];
      })
    ];
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
  function buildLucideIconForReact(icon, params = {}) {
    return buildLucideIconNode(icon, {
      ...params,
      attributeNames: {
        ...params.attributeNames,
        class: "className",
        "stroke-width": "strokeWidth",
        "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin",
        "vector-effect": "vectorEffect"
      }
    });
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
  var hasA11yProp = (props) => {
    if (props == null || typeof props !== "object") {
      return false;
    }
    for (const prop in props) {
      if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
        return true;
      }
    }
    return false;
  };

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/context.mjs
  var import_react = __toESM(require_react(), 1);
  var LucideContext = (0, import_react.createContext)({});
  var useLucideContext = () => (0, import_react.useContext)(LucideContext);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
  var Icon = (0, import_react2.forwardRef)(
    ({
      color,
      size,
      width,
      height,
      strokeWidth,
      absoluteStrokeWidth,
      nonScalingStroke,
      className = "",
      children,
      iconNode = [],
      icon = {
        node: iconNode,
        aliases: [],
        size: 24
      },
      ...rest
    }, ref) => {
      const {
        size: contextSize = 24,
        strokeWidth: contextStrokeWidth = 2,
        absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
        nonScalingStroke: contextNonScalingStroke = false,
        color: contextColor = "currentColor",
        className: contextClass = ""
      } = useLucideContext() ?? {};
      const hasAccessibleProp = hasA11yProp(rest);
      const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
        color: color ?? contextColor,
        width: width ?? size ?? contextSize,
        height: height ?? size ?? contextSize,
        strokeWidth: strokeWidth ?? contextStrokeWidth,
        absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
        nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
        className: mergeClasses(contextClass, className),
        hasA11yProp: hasAccessibleProp,
        attributes: rest
      });
      return (0, import_react2.createElement)(
        name,
        {
          ref,
          ...svgAttributes
        },
        [
          ...builtIconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
  function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
    const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
    const Component = (0, import_react3.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
        ref,
        icon: iconData,
        className,
        ...props
      })
    );
    if (iconData.name) {
      Component.displayName = toPascalCase(iconData.name);
    }
    return Component;
  }

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData = {
    name: "book-open",
    size: 24,
    node: [
      ["path", { d: "M12 5v16", key: "1f6ucr" }],
      [
        "path",
        {
          d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
          key: "1hjely"
        }
      ]
    ]
  };
  __iconData.node;
  var BookOpen = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData2 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData2.node;
  var CircleCheckBig = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData3 = {
    name: "headphones",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
          key: "1xhozi"
        }
      ]
    ]
  };
  __iconData3.node;
  var Headphones = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mic.mjs
  var __iconData4 = {
    name: "mic",
    size: 24,
    node: [
      ["path", { d: "M12 19v3", key: "npa21l" }],
      ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
      ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
    ]
  };
  __iconData4.node;
  var Mic = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData5 = {
    name: "play",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
          key: "10ikf1"
        }
      ]
    ]
  };
  __iconData5.node;
  var Play = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData6 = {
    name: "star",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z",
          key: "1ijqcx"
        }
      ]
    ]
  };
  __iconData6.node;
  var Star = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData7 = {
    name: "volume-2",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
          key: "uqj9uw"
        }
      ],
      ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
      ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
    ]
  };
  __iconData7.node;
  var Volume2 = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData8 = {
    name: "zap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
          key: "1ozidm"
        }
      ]
    ]
  };
  __iconData8.node;
  var Zap = createLucideIcon(__iconData8);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("learn");
    const [speaking, setSpeaking] = (0, import_react4.useState)(null);
    const speak = (text) => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "de-DE";
        utterance.rate = 0.9;
        setSpeaking(text);
        utterance.onend = () => setSpeaking(null);
        window.speechSynthesis.speak(utterance);
      } else {
        alert("Your browser doesn't support audio.");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#F0F2F5] text-slate-800 font-sans selection:bg-indigo-200 selection:text-indigo-900 overflow-hidden relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 z-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-300/30 rounded-full blur-[120px] animate-blob mix-blend-multiply filter" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-300/30 rounded-full blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply filter" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-pink-300/30 rounded-full blur-[120px] animate-blob animation-delay-4000 mix-blend-multiply filter" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-6xl mx-auto px-6 py-8 min-h-screen flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "flex justify-between items-center mb-12 animate-fade-in-down", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white font-bold text-xl", children: "S" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-2xl font-bold tracking-tight text-slate-900", children: "Stellas" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-medium text-slate-500 uppercase tracking-widest", children: "German" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "hidden md:flex bg-white/40 backdrop-blur-md border border-white/50 rounded-full p-1.5 shadow-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => setActiveTab("learn"),
                className: `px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === "learn" ? "bg-white shadow-md text-indigo-600" : "text-slate-600 hover:bg-white/50"}`,
                children: "Rules"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => setActiveTab("practice"),
                className: `px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === "practice" ? "bg-white shadow-md text-indigo-600" : "text-slate-600 hover:bg-white/50"}`,
                children: "Practice"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "flex-grow", children: activeTab === "learn" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearningMode, { speak, speaking }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PracticeMode, { speak }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-12 text-center text-slate-400 text-sm py-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2024 Stellas Deutsch. Enjoy the ride." }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.8s ease-out;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        /* Custom Scrollbar for sleek look */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent; 
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1; 
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8; 
        }
      ` })
    ] });
  };
  var LearningMode = ({ speak, speaking }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-8 animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:col-span-4 lg:col-span-3 space-y-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-xl border border-white/60 shadow-xl rounded-3xl p-6 sticky top-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold mb-4 text-slate-800", children: "The basics" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "space-y-3", children: [
          { icon: Zap, label: "Vowels: length" },
          { icon: Star, label: "Umlauts and diphthongs" },
          { icon: Mic, label: "Consonants" },
          { icon: Headphones, label: "Stress" }
        ].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex items-center gap-3 text-slate-600 p-2 hover:bg-white/50 rounded-xl transition cursor-pointer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-indigo-100 p-2 rounded-lg text-indigo-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 16 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-sm", children: item.label })
        ] }, idx)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg shadow-indigo-500/30", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg mb-2", children: "Tip from Stellas" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90 leading-relaxed", children: "Reading aloud is a sport. Give your mouth a 15-minute workout every day!" })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "md:col-span-8 lg:col-span-9 space-y-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { title: "1. Vowels: length and sound", icon: Zap, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RuleBlock, { title: "Long (open syllable / h / double vowel)", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Brot", trans: "Bread", speaking }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Sohn", trans: "Son", speaking }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Boot", trans: "Boat", speaking })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RuleBlock, { title: "Short (closed syllable)", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Brand", trans: "Fire", speaking }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Sonne", trans: "Sun", speaking }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "ob", trans: "Whether", speaking })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 p-4 bg-yellow-50/50 border border-yellow-200/50 rounded-2xl text-sm text-yellow-800", children: [
            "🔥 ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Important:" }),
            " A double consonant makes the vowel before it short (",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Sonne" }),
            ")."
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, { title: "2. Umlauts and diphthongs", icon: Star, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-semibold text-slate-700", children: "Umlauts" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Männer", trans: "[ɛ] Men", speaking }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Öl", trans: "[ø] Oil", speaking }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "fühlen", trans: "[y] To feel", speaking })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-3 md:col-span-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-semibold text-slate-700", children: "Diphthongs (vowel pairs)" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Leid", trans: "ei → [aɪ]", speaking }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Leute", trans: "eu → [ɔɪ]", speaking }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Häuser", trans: "äu → [ɔɪ]", speaking }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordPair, { speak, word: "Liebe", trans: "ie → [i:]", speaking })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, { title: "3. Consonants: the fine print", icon: Mic, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 p-3 rounded-xl border border-white/60 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xl font-bold text-indigo-600 mb-1", children: "s → [z]" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-2", children: "before a vowel" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Sonne" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 p-3 rounded-xl border border-white/60 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xl font-bold text-indigo-600 mb-1", children: "ss/ß → [s]" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-2", children: "always voiceless" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Straße" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 p-3 rounded-xl border border-white/60 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xl font-bold text-indigo-600 mb-1", children: "z → [ts]" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mb-2", children: "like “ts” in “cats”" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Zoo" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-blue-50/50 to-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-slate-700 mb-3 flex items-center gap-2", children: "🦎 CH the chameleon" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row gap-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-semibold text-slate-500 uppercase tracking-wider", children: "Like [x] (raspy)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mb-2", children: "after a, o, u" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Buch" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Nacht" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-px bg-slate-200 hidden md:block" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-semibold text-slate-500 uppercase tracking-wider", children: "Like [ç] (soft)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 mb-2", children: "after i, e, ä, ö..." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Ich" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Bücher" })
                ] })
              ] })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { title: "4. Stress", icon: Headphones, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-indigo-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl shadow-lg shadow-indigo-500/40", children: "90%" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg text-slate-700 font-medium", children: [
                "of words are stressed on ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-600 font-bold", children: "the first syllable" }),
                "."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 mt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Urlaub" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "ankommen" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 pt-6 border-t border-slate-200/50 grid md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "badge-red mb-2 block w-max", children: "Unstressed prefixes" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-600", children: "be-, ge-, er-, ver-, zer-" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "verstehen" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "badge-blue mb-2 block w-max", children: "Foreign words" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-600", children: "Stress often lands at the end" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniWord, { speak, word: "Student" })
            ] })
          ] })
        ] })
      ] })
    ] });
  };
  var PracticeMode = ({ speak }) => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const questions = [
      {
        question: "How do you say “eu” in “Leute”?",
        word: "Leute",
        options: [
          { id: 1, text: "Like “oy” in “boy”", correct: true },
          { id: 2, text: "Like “eh-oo”", correct: false },
          { id: 3, text: "Like “you”", correct: false }
        ]
      },
      {
        question: "Which word has a long vowel?",
        word: "Brot",
        // Hint
        options: [
          { id: 1, text: "Sonne (double n)", correct: false },
          { id: 2, text: "Brot (open syllable: Bro-te)", correct: true },
          { id: 3, text: "nennen (double n)", correct: false }
        ]
      },
      {
        question: "How do you say “ch” in “Nacht”?",
        word: "Nacht",
        options: [
          { id: 1, text: "Soft [ç] (like the h in “huge”)", correct: false },
          { id: 2, text: "Hard [x] (like Scottish “loch”)", correct: true },
          { id: 3, text: "Like “sh”", correct: false }
        ]
      },
      {
        question: "Where does the stress fall in “verstehen”?",
        word: "verstehen",
        options: [
          { id: 1, text: "On the prefix ver-", correct: false },
          { id: 2, text: "On the root -steh-", correct: true },
          { id: 3, text: "On the ending", correct: false }
        ]
      },
      {
        question: "How do you say “z” at the start of a word?",
        word: "Zoo",
        options: [
          { id: 1, text: "Like z in “zebra”", correct: false },
          { id: 2, text: "Like ts in “cats”", correct: true },
          { id: 3, text: "Like s in “sun”", correct: false }
        ]
      }
    ];
    const handleAnswer = (isCorrect) => {
      if (selected !== null) return;
      setSelected(true);
      if (isCorrect) setScore(score + 1);
      setTimeout(() => {
        if (currentQ < questions.length - 1) {
          setCurrentQ(currentQ + 1);
          setSelected(null);
        } else {
          setShowResult(true);
        }
      }, 1500);
    };
    const resetQuiz = () => {
      setScore(0);
      setCurrentQ(0);
      setShowResult(false);
      setSelected(null);
    };
    if (showResult) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center justify-center h-full animate-fade-in-up", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, { title: "Result", icon: Star, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-10 px-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-6xl mb-4", children: score === questions.length ? "🎉" : score > questions.length / 2 ? "👍" : "📚" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-800 mb-2", children: [
          score,
          " of ",
          questions.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8", children: score === questions.length ? "Excellent! You're a master of phonetics." : "Good, but you can do better. Go over the rules again!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: resetQuiz,
            className: "bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-indigo-500/30 transition transform hover:scale-105",
            children: "Try again"
          }
        )
      ] }) }) });
    }
    const q = questions[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4 flex justify-between text-sm font-medium text-slate-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Question ",
          currentQ + 1,
          " of ",
          questions.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Score: ",
          score
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-2 bg-slate-200 rounded-full mb-8 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "h-full bg-indigo-500 transition-all duration-500 ease-out",
          style: { width: `${(currentQ + 1) / questions.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { title: "Quick check", icon: BookOpen, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-4", children: q.question }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => speak(q.word),
              className: "inline-flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full text-indigo-600 font-semibold hover:bg-indigo-100 transition",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 }),
                'Listen to "',
                q.word,
                '"'
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleAnswer(opt.correct),
            disabled: selected !== null,
            className: `w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-200
                ${selected !== null && opt.correct ? "bg-green-100 border-green-300 text-green-800" : ""}
                ${selected !== null && !opt.correct && selected ? "opacity-50" : ""}
                ${selected === null ? "bg-white/50 border-white/60 hover:bg-white hover:shadow-md text-slate-700" : ""}
              `,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: opt.text }),
              selected !== null && opt.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-600" })
            ]
          },
          opt.id
        )) })
      ] })
    ] });
  };
  var GlassCard = ({ title, icon: Icon2, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-xl border border-white/50 shadow-xl shadow-slate-200/50 rounded-3xl p-6 md:p-8 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-2.5 rounded-xl shadow-sm text-indigo-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-slate-800", children: title })
    ] }),
    children
  ] });
  var RuleBlock = ({ title, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/30 rounded-2xl p-5 border border-white/40", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-200/50 pb-2", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children })
  ] });
  var WordPair = ({ speak, word, trans, speaking }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      onClick: () => speak(word),
      className: "flex items-center justify-between group cursor-pointer p-2 -mx-2 rounded-lg hover:bg-white/60 transition",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-full flex items-center justify-center transition-colors ${speaking === word ? "bg-indigo-500 text-white" : "bg-white text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white"}`, children: speaking === word ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, className: "ml-0.5" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg text-slate-800", children: word })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-500 text-sm font-medium", children: trans })
      ]
    }
  );
  var MiniWord = ({ speak, word }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick: () => speak(word),
      className: "inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-700 shadow-sm hover:shadow hover:text-indigo-600 transition",
      children: [
        word,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "opacity-50" })
      ]
    }
  );
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
