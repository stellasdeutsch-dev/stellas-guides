/* mini-g-048 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
  var __iconData = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
    ]
  };
  __iconData.node;
  var ArrowRight = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var BookOpen = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData3 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData3.node;
  var ChevronDown = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData4 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData4.node;
  var CircleCheckBig = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/layers.mjs
  var __iconData5 = {
    name: "layers",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
          key: "zw3jo"
        }
      ],
      [
        "path",
        {
          d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
          key: "1wduqc"
        }
      ],
      [
        "path",
        {
          d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
          key: "kqbvx6"
        }
      ]
    ],
    aliases: ["layers-3"]
  };
  __iconData5.node;
  var Layers = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData6 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData6.node;
  var RefreshCw = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var Star = createLucideIcon(__iconData7);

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
  var GlassCard = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `backdrop-blur-xl bg-white/40 border border-white/40 shadow-xl rounded-3xl p-6 md:p-8 transition-all duration-500 hover:shadow-2xl hover:bg-white/50 ${className}`, children });
  var GlassCardSmall = ({ de, ru, arrow, de2, ru2 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/30 rounded-xl p-3 flex flex-col items-center justify-center text-center border border-white/20 shadow-sm hover:scale-105 transition-transform", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg text-slate-800", children: de }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-500", children: ru }),
    arrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-2 text-blue-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 }) }),
    de2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg text-blue-700", children: de2 }),
    ru2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-500", children: ru2 })
  ] });
  var ListItem = ({ prefix, desc, ex }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-3 border-b border-black/5 pb-2 last:border-0", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-baseline", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-slate-800 bg-white/50 px-2 rounded-md", children: prefix }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-slate-600", children: desc })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-500 mt-1 italic", children: ex })
  ] });
  var GroupCard = ({ title, icon, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/30 border border-white/40 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", { className: "font-bold text-slate-700 mb-3 flex items-center gap-2 border-b border-white/30 pb-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl", children: icon }),
      " ",
      title
    ] }),
    children
  ] });
  var NavTab = ({ label, icon: Icon2, isActive, onClick }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${isActive ? "bg-slate-900 text-white shadow-lg scale-105" : "bg-white/30 text-slate-700 hover:bg-white/60"}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
        label
      ]
    }
  );
  var theoryData = [
    {
      id: 1,
      title: "1️⃣ Why so many prefixes?",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Instead of cramming a pile of separate words, you just add a prefix to a verb you already know. You've got the base verb's past forms, rules, and conjugation down, so all that's left is the twist the prefix brings." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/20 p-4 rounded-xl border border-white/30", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-blue-900", children: "💡 The idea" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A prefix can nudge the meaning or flip it upside down, like give and give up. It's a great chance to build a “constellation” of meanings around one root." })
        ] })
      ] })
    },
    {
      id: 2,
      title: "2️⃣ Does the meaning stay or change?",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Often the prefix just adds a shade to the original meaning:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCardSmall, { de: "stehen", ru: "to stand", arrow: true, de2: "aufstehen", ru2: "to get up" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCardSmall, { de: "gehen", ru: "to go", arrow: true, de2: "ausgehen", ru2: "to go out" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-4", children: "But sometimes you get a completely new meaning:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCardSmall, { de: "hören", ru: "to hear", arrow: true, de2: "aufhören", ru2: "to stop" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCardSmall, { de: "fangen", ru: "to catch", arrow: true, de2: "anfangen", ru2: "to begin" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm italic opacity-80 mt-2", children: "Tip: first treat a prefixed verb as a separate word, and only then look at which verb it's built on." })
      ] })
    },
    {
      id: 3,
      title: "3️⃣ Separable and inseparable prefixes",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The big German “trick”: many prefixes are separable. That means they run off to the end of the sentence!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-4 rounded-xl border border-green-500/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-green-800 mb-2", children: "Separable (auf-)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg font-serif", children: [
            "Ich ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-green-700 border-b-2 border-green-700", children: "stehe" }),
            " früh ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-green-700 border-b-2 border-green-700", children: "auf" }),
            "."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-70 mt-1", children: "(I get up early): the prefix auf went to the end!" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-r from-red-500/10 to-rose-500/10 p-4 rounded-xl border border-red-500/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-red-800 mb-2", children: "Inseparable (ver-)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg font-serif", children: [
            "Ich ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-red-700", children: "verstehe" }),
            " alles."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-70 mt-1", children: "(I understand everything): the prefix stays put." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm", children: "Why so complicated? Rhetorical question: Germans just shrug too. Take it as a given." })
      ] })
    },
    {
      id: 4,
      title: "4️⃣ The prefix list: who goes where?",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-red-600 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 16 }),
            " Inseparable"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: ["be-", "ge-", "er-", "ent-", "emp-", "ver-", "zer-"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-red-100/50 text-red-800 rounded-full border border-red-200 shadow-sm backdrop-blur-sm", children: p }, p)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-green-600 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 16 }),
            " Separable"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: ["ab-", "an-", "auf-", "aus-", "bei-", "ein-", "fest-", "her-", "hin-", "los-", "mit-", "nach-", "vor-", "weg-", "wieder-", "zu-", "zurück-", "zusammen-"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-green-100/50 text-green-800 rounded-full border border-green-200 shadow-sm backdrop-blur-sm", children: p }, p)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-yellow-600 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }),
            " Chameleons (can be either)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: ["über-", "unter-", "durch-", "um-", "wieder-"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-yellow-100/50 text-yellow-800 rounded-full border border-yellow-200 shadow-sm backdrop-blur-sm", children: p }, p)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm italic", children: "Memorize them all at once? No way! But you'll get used to them over time." })
      ] })
    },
    {
      id: 5,
      title: "5️⃣ Groups by meaning",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GroupCard, { title: "Adding (positive)", icon: "📈", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "ein-", desc: "in / entering", ex: "eintreten (to enter), einschlafen (to fall asleep)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "auf-", desc: "up / opening", ex: "aufstehen (to get up), aufmachen (to open)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "an-", desc: "approach / growth", ex: "ankommen (to arrive), ansteigen (to rise)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GroupCard, { title: "Taking away (negative)", icon: "📉", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "aus-", desc: "out / separating", ex: "aussteigen (to get off), ausschneiden (to cut out)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "ab-", desc: "down / reducing", ex: "abspringen (to jump off), abgeben (to hand over)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "weg-", desc: "removal", ex: "weggehen (to leave), wegnehmen (to take away)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GroupCard, { title: "Direction", icon: "🧭", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "weiter-", desc: "onward", ex: "weitergehen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "zurück-", desc: "back", ex: "zurückkommen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "rein/raus-", desc: "in/out", ex: "reinfahren, rausbringen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "rauf/runter-", desc: "up/down", ex: "rauftragen, runterschauen" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GroupCard, { title: "Specialists", icon: "🎯", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "zusammen-", desc: "together", ex: "zusammenhalten" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "mit-", desc: "along with someone", ex: "mitkommen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "wieder-", desc: "again", ex: "wiederkommen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItem, { prefix: "voll-", desc: "completely", ex: "vollenden" })
        ] })
      ] })
    },
    {
      id: 6,
      title: "6️⃣ At work in a sentence",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 p-4 rounded-xl shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-semibold mb-2", children: "1. Simple sentence" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A separable prefix goes to the end, an inseparable one stays." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "list-disc list-inside mt-2 text-sm opacity-80", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
              "Ich stehe früh ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "auf" }),
              "."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ich verstehe alles." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 p-4 rounded-xl shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-semibold mb-2", children: "2. With a modal verb" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The prefixed verb (either kind) goes to the end as an infinitive, in one word." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "list-disc list-inside mt-2 text-sm opacity-80", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
              "Ich muss früh ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "aufstehen" }),
              "."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
              "Ich muss alles ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "verstehen" }),
              "."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 p-4 rounded-xl shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-semibold mb-2", children: "3. Conjunction (weil, wenn, dass)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
            "The verb goes to the end, and the prefix ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "stays attached" }),
            "."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "list-disc list-inside mt-2 text-sm opacity-80", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
            "Es ist gut, wenn ich früh ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "aufstehe" }),
            "."
          ] }) })
        ] })
      ] })
    },
    {
      id: 7,
      title: "7️⃣ Practice and patience",
      content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "prose prose-blue text-slate-800", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Don't try to learn everything at once. The secret is practice:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "space-y-2 mt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
            "📰 ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Read:" }),
            " You'll spot the patterns."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
            "🎧 ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Listen:" }),
            " You'll hear how native speakers play with prefixes."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
            "📖 ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Watch:" }),
            " Prefixes will become second nature."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
            "🗣 ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Speak:" }),
            " Practice with native speakers."
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-4 font-medium text-center", children: "Prefix chaos isn't so scary if you look at it with a smile! 😊" })
      ] })
    }
  ];
  var exercisesData = [
    { id: 1, phrase: "aufstehen / ich", hint: "Separable (auf-)", answer: "Ich stehe früh auf.", explanation: "Separable: the prefix auf- goes to the end." },
    { id: 2, phrase: "verstehen / du", hint: "Inseparable (ver-)", answer: "Du verstehst alles.", explanation: "Inseparable: the prefix ver- stays with the verb." },
    { id: 3, phrase: "mitkommen / wir", hint: "Separable (mit-)", answer: "Wir kommen mit.", explanation: "Separable: the prefix mit- goes to the end." },
    { id: 4, phrase: "empfangen / Sie (formal)", hint: "Inseparable (emp-)", answer: "Sie empfangen die Gäste.", explanation: "Inseparable: the prefix emp- stays with the verb." },
    { id: 5, phrase: "zurückkommen / ihr", hint: "Separable (zurück-)", answer: "Ihr kommt später zurück.", explanation: "Separable: the prefix zurück- goes to the end." },
    { id: 6, phrase: "ausgehen / er", hint: "Separable (aus-)", answer: "Er geht heute aus.", explanation: "Separable: the prefix aus- goes to the end." },
    { id: 7, phrase: "verkaufen / sie (they)", hint: "Inseparable (ver-)", answer: "Sie verkaufen die Bücher.", explanation: "Inseparable: the prefix ver- stays put." },
    { id: 8, phrase: "einsteigen / du", hint: "Separable (ein-)", answer: "Du steigst in den Bus ein.", explanation: "Separable: the prefix ein- goes to the end." },
    { id: 9, phrase: "gefallen / ich", hint: "Inseparable (ge-)", answer: "Ich gefalle meiner Freundin.", explanation: "Inseparable: the prefix ge- stays put." },
    { id: 10, phrase: "anfangen / wir", hint: "Separable (an-)", answer: "Wir fangen jetzt an.", explanation: "Separable: the prefix an- goes to the end." }
  ];
  var TheoryPage = () => {
    const [openSection, setOpenSection] = (0, import_react4.useState)(1);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fadeIn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-4 py-1 rounded-full bg-blue-100/50 text-blue-800 text-xs font-bold uppercase tracking-widest border border-blue-200 mb-2", children: "Guide" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-slate-900 mb-2 drop-shadow-sm", children: "Verbs with prefixes" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: 'Master the German “magic” of changing meanings' })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-6", children: theoryData.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setOpenSection(openSection === section.id ? null : section.id),
            className: "w-full flex justify-between items-center text-left focus:outline-none",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: section.title }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full bg-white/50 transition-transform duration-300 ${openSection === section.id ? "rotate-180" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20 }) })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `transition-all duration-500 ease-in-out overflow-hidden ${openSection === section.id ? "max-h-[1000px] opacity-100 mt-6" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-700 leading-relaxed", children: section.content }) })
      ] }, section.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "data-cut": "1", className: "mt-8 text-center text-sm text-slate-500", children: "Materials: Stellas, online German courses" })
    ] });
  };
  var ExerciseCard = ({ data, index }) => {
    const [showAnswer, setShowAnswer] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "flex flex-col md:flex-row gap-6 items-start md:items-center justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-md", children: index + 1 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xl font-bold text-slate-800", children: data.phrase })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-slate-500 bg-white/40 inline-block px-2 py-1 rounded-md mb-2", children: [
          "Hint: ",
          data.hint
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-1/2 flex flex-col gap-3", children: !showAnswer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setShowAnswer(true),
          className: "w-full py-3 bg-white/60 hover:bg-white/80 border border-white/50 rounded-xl text-blue-900 font-semibold transition-all shadow-sm flex items-center justify-center gap-2 group",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 18, className: "opacity-50 group-hover:opacity-100 transition-opacity" }),
            "Show answer"
          ]
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-popIn bg-green-50/80 border border-green-200 rounded-xl p-4 shadow-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-green-900 text-lg mb-1", children: data.answer }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-green-700", children: data.explanation }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setShowAnswer(false),
            className: "text-xs text-slate-400 mt-2 hover:text-slate-600 underline",
            children: "Hide"
          }
        )
      ] }) })
    ] });
  };
  var PracticePage = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fadeIn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-4 py-1 rounded-full bg-green-100/50 text-green-800 text-xs font-bold uppercase tracking-widest border border-green-200 mb-2", children: "Practice" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-slate-900 mb-2", children: "Test yourself" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Make sentences in Präsens" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-6", children: exercisesData.map((ex, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExerciseCard, { index, data: ex }, ex.id)) })
    ] });
  };
  var VerbLabPage = () => {
    const [selectedPrefix, setSelectedPrefix] = (0, import_react4.useState)(null);
    const [selectedRoot, setSelectedRoot] = (0, import_react4.useState)(null);
    const [result, setResult] = (0, import_react4.useState)(null);
    const prefixes = [
      { id: "auf", text: "auf", color: "bg-green-500", meaning: "up/opening" },
      { id: "aus", text: "aus", color: "bg-red-500", meaning: "out" },
      { id: "mit", text: "mit", color: "bg-yellow-500", meaning: "along" },
      { id: "ver", text: "ver", color: "bg-purple-500", meaning: "change (insep.)" }
    ];
    const roots = [
      { id: "stehen", text: "stehen", meaning: "to stand" },
      { id: "gehen", text: "gehen", meaning: "to go" },
      { id: "kaufen", text: "kaufen", meaning: "to buy" }
    ];
    const combinations = {
      "auf-stehen": { word: "aufstehen", meaning: "to get up", desc: "Moving up from sitting or lying down." },
      "aus-stehen": { word: "ausstehen", meaning: "to endure", desc: "Usually with a “not”, like “can't stand”: ich kann ihn nicht ausstehen." },
      "mit-stehen": { word: "mitstehen", meaning: "to stand along", desc: "A rare word, not in the dictionary: to stand with someone." },
      "ver-stehen": { word: "verstehen", meaning: "to understand", desc: 'An abstract shift in meaning. English hides a “stand” in “understand” too.' },
      "auf-gehen": { word: "aufgehen", meaning: "to rise", desc: 'The sun “goes up.” Or something opens (a door).' },
      "aus-gehen": { word: "ausgehen", meaning: "to go out", desc: "A night out on the town." },
      "mit-gehen": { word: "mitgehen", meaning: "to go along", desc: "To accompany someone." },
      "ver-gehen": { word: "vergehen", meaning: "to pass", desc: "Time passes (disappears)." },
      "auf-kaufen": { word: "aufkaufen", meaning: "to buy up", desc: "To buy everything there is. English says “up” too." },
      "aus-kaufen": { word: "auskaufen", meaning: "to buy out", desc: "To buy out someone's share." },
      "mit-kaufen": { word: "mitkaufen", meaning: "to buy as well", desc: "To buy together with something else." },
      "ver-kaufen": { word: "verkaufen", meaning: "to sell", desc: "A complete change of owner (you give it away)." }
    };
    (0, import_react4.useEffect)(() => {
      if (selectedPrefix && selectedRoot) {
        const key = `${selectedPrefix.id}-${selectedRoot.id}`;
        setResult(combinations[key]);
      } else {
        setResult(null);
      }
    }, [selectedPrefix, selectedRoot]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-fadeIn h-full", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-4 py-1 rounded-full bg-purple-100/50 text-purple-800 text-xs font-bold uppercase tracking-widest border border-purple-200 mb-2", children: "Interactive" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-slate-900", children: "Verb lab" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Combine the parts and see what you get" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center gap-10 min-h-[500px] relative", children: [
        selectedPrefix && selectedRoot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-2 bg-gradient-to-r from-slate-300 via-blue-400 to-slate-300 rounded-full animate-pulse z-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 w-full z-10", children: prefixes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setSelectedPrefix(p),
            className: `p-6 rounded-3xl border transition-all duration-300 flex flex-col items-center justify-center gap-2
                ${selectedPrefix?.id === p.id ? "bg-slate-800 text-white shadow-2xl scale-110 border-slate-900 ring-4 ring-slate-200" : "bg-white/40 hover:bg-white/70 text-slate-800 border-white/50 hover:shadow-xl"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-2xl font-black", children: [
                p.text,
                "-"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] uppercase opacity-70", children: p.meaning })
            ]
          },
          p.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 w-full flex items-center justify-center z-20", children: result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-popIn backdrop-blur-2xl bg-white/80 border border-white p-8 rounded-[40px] shadow-2xl text-center min-w-[300px] max-w-lg", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2", children: result.word }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xl font-medium text-slate-700 mb-2", children: result.meaning }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-500 bg-slate-100 px-4 py-2 rounded-xl inline-block", children: result.desc })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-400 font-medium animate-pulse", children: "Pick a prefix and a root..." }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-3 gap-4 w-full md:w-2/3 z-10", children: roots.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setSelectedRoot(r),
            className: `p-6 rounded-3xl border transition-all duration-300 flex flex-col items-center justify-center gap-2
                ${selectedRoot?.id === r.id ? "bg-white text-blue-900 shadow-2xl scale-110 border-blue-200 ring-4 ring-blue-100" : "bg-blue-900/10 hover:bg-blue-900/20 text-slate-800 border-white/50 hover:shadow-xl backdrop-blur-md"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl font-bold", children: r.text }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] uppercase opacity-70", children: r.meaning })
            ]
          },
          r.id
        )) })
      ] })
    ] });
  };
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("theory");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed inset-0 -z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-300/20 rounded-full blur-[100px] animate-blob" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-purple-300/20 rounded-full blur-[100px] animate-blob animation-delay-2000" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-pink-300/20 rounded-full blur-[100px] animate-blob animation-delay-4000" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/30 border-b border-white/20 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 py-4 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 16, fill: "white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "font-bold text-xl tracking-tight text-slate-800", children: "Stellas Deutsch 2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:block text-xs font-medium text-slate-500 bg-white/50 px-3 py-1 rounded-full", children: "Topic: prefixes" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-4 pt-28 pb-32", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mb-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-md border border-white/40 p-1.5 rounded-full flex gap-1 shadow-lg", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            NavTab,
            {
              label: "Theory",
              icon: BookOpen,
              isActive: activeTab === "theory",
              onClick: () => setActiveTab("theory")
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            NavTab,
            {
              label: "Lab",
              icon: Zap,
              isActive: activeTab === "lab",
              onClick: () => setActiveTab("lab")
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            NavTab,
            {
              label: "Exercises",
              icon: CircleCheckBig,
              isActive: activeTab === "practice",
              onClick: () => setActiveTab("practice")
            }
          )
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "transition-all duration-500 min-h-[60vh]", children: [
          activeTab === "theory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TheoryPage, {}),
          activeTab === "lab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerbLabPage, {}),
          activeTab === "practice" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PracticePage, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "fixed bottom-0 w-full py-6 text-center text-slate-400 text-xs backdrop-blur-sm bg-white/10 border-t border-white/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Stellas Deutsch. All rights reserved." }) }),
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
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.9); }
          70% { transform: scale(1.02); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-popIn {
          animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      ` })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
