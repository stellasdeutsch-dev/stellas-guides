/* mini-g-010 */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData.node;
  var Check = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/gamepad-2.mjs
  var __iconData2 = {
    name: "gamepad-2",
    size: 24,
    node: [
      ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
      ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
      ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
      ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
      [
        "path",
        {
          d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5",
          key: "lku51s"
        }
      ]
    ]
  };
  __iconData2.node;
  var Gamepad2 = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData3 = {
    name: "message-circle",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
          key: "1sd12s"
        }
      ]
    ]
  };
  __iconData3.node;
  var MessageCircle = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pen-tool.mjs
  var __iconData4 = {
    name: "pen-tool",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18",
          key: "xomle8"
        }
      ],
      [
        "path",
        {
          d: "M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z",
          key: "1l2y8y"
        }
      ],
      ["path", { d: "m3 3 6.586 6.586", key: "1igwcn" }],
      ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }]
    ]
  };
  __iconData4.node;
  var PenTool = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-ccw.mjs
  var __iconData5 = {
    name: "refresh-ccw",
    size: 24,
    node: [
      ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
      ["path", { d: "M16 16h5v5", key: "ccwih5" }]
    ]
  };
  __iconData5.node;
  var RefreshCcw = createLucideIcon(__iconData5);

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

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var useSpeech = () => {
    const speak = (text) => {
      if (!window.speechSynthesis) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    };
    return speak;
  };
  var CharacterDer = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-24 h-24 group cursor-pointer transition-transform hover:scale-110 duration-300", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-blue-500 rounded-2xl shadow-blue-400/50 shadow-lg transform rotate-3 group-hover:rotate-6 transition-transform" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-blue-50 rounded-2xl border-4 border-blue-600 flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-full relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 w-full h-4 bg-blue-800" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-8 left-5 w-2 h-2 bg-blue-900 rounded-full" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-8 right-5 w-2 h-2 bg-blue-900 rounded-full" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-9 left-4 w-14 h-1 bg-blue-900 opacity-40" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-7 left-4 w-4 h-4 border-2 border-blue-900 rounded-full" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-7 right-4 w-4 h-4 border-2 border-blue-900 rounded-full" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-8 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-blue-900" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[24px] border-b-blue-600" }),
      " "
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm", children: "Herr Der" })
  ] });
  var CharacterDie = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-24 h-24 group cursor-pointer transition-transform hover:scale-110 duration-300", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-pink-500 rounded-full shadow-pink-400/50 shadow-lg transform -rotate-2 group-hover:-rotate-6 transition-transform" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-pink-50 rounded-full border-4 border-pink-500 flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-full relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 w-full h-6 bg-pink-200 rounded-b-xl" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute top-2 right-2 w-6 h-6 bg-red-400 rounded-full flex items-center justify-center", children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-white rounded-full" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-9 left-6 w-2 h-2 bg-pink-900 rounded-full animate-blink" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-9 right-6 w-2 h-2 bg-pink-900 rounded-full animate-blink" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-6 left-1/2 transform -translate-x-1/2 w-3 h-1.5 bg-red-400 rounded-full opacity-50" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-5 left-1/2 transform -translate-x-1/2 w-6 h-3 border-b-2 border-pink-800 rounded-full" }),
      " "
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm", children: "Frau Die" })
  ] });
  var CharacterDas = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-24 h-24 group cursor-pointer transition-transform hover:scale-110 duration-300", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-green-500 rounded-3xl shadow-green-400/50 shadow-lg transform rotate-1" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-green-50 rounded-3xl border-4 border-green-500 flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-full relative flex items-center justify-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-4 left-1/2 transform -translate-x-1/2 w-1 h-6 bg-gray-400" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-6 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-red-500 rounded-full animate-pulse" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-16 h-12 bg-green-200 rounded-xl border-2 border-green-400 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 left-3 w-3 h-3 bg-green-800 rounded-full" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 right-3 w-3 h-3 bg-green-800 rounded-full" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-3 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-yellow-400 rounded-full" }),
        " "
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm", children: "Baby Das" })
  ] });
  var Background = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-200 overflow-x-hidden relative", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden -z-10", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] right-[-10%] w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" })
    ] }),
    children
  ] });
  var GlassCard = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `backdrop-blur-xl bg-white/60 border border-white/40 shadow-xl rounded-3xl p-6 transition-all duration-300 hover:shadow-2xl hover:bg-white/70 ${className}`, children });
  var HansMascot = ({ mood = "neutral", message }) => {
    const eyes = mood === "happy" ? "^ ^" : mood === "sad" ? "T T" : "• •";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed bottom-6 right-6 z-50 flex items-end gap-4 animate-bounce-slight pointer-events-none", children: [
      message && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-12 mr-2 bg-white/90 backdrop-blur-md p-4 rounded-2xl rounded-br-none shadow-lg border border-gray-100 max-w-xs text-sm font-medium animate-fade-in text-gray-800 relative pointer-events-auto", children: [
        message,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-2 right-0 w-4 h-4 bg-white transform rotate-45 border-b border-r border-gray-100" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full shadow-2xl flex items-center justify-center relative border-4 border-white/50 transform hover:scale-110 transition-transform pointer-events-auto cursor-help", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-white font-bold text-xl tracking-widest", children: eyes }),
        mood === "speaking" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-5 w-4 h-2 bg-pink-300 rounded-full animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-6 left-3 w-5 h-5 border-2 border-white/80 rounded-full" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-6 right-3 w-5 h-5 border-2 border-white/80 rounded-full" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-8 left-[1.9rem] w-4 h-1 bg-white/80" })
      ] })
    ] });
  };
  var AudioBtn = ({ text }) => {
    const speak = useSpeech();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          speak(text);
        },
        className: "ml-2 p-1.5 rounded-full bg-blue-100/50 hover:bg-blue-200/80 text-blue-600 transition-colors",
        title: "Listen",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
      }
    );
  };
  var ArticleGame = ({ onScoreUpdate, setMascotMood }) => {
    const words = [
      { de: "Tisch", art: "der", ru: "Table" },
      { de: "Sonne", art: "die", ru: "Sun" },
      { de: "Buch", art: "das", ru: "Book" },
      { de: "Auto", art: "das", ru: "Car" },
      { de: "Katze", art: "die", ru: "Cat" },
      { de: "Mann", art: "der", ru: "Man" },
      { de: "Kind", art: "das", ru: "Child" },
      { de: "Frau", art: "die", ru: "Woman" }
    ];
    const [currentWord, setCurrentWord] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [gameState, setGameState] = (0, import_react4.useState)("start");
    const [feedback, setFeedback] = (0, import_react4.useState)(null);
    const startGame = () => {
      setScore(0);
      setGameState("playing");
      nextWord();
    };
    const nextWord = () => {
      setFeedback(null);
      setMascotMood("neutral");
      const random = words[Math.floor(Math.random() * words.length)];
      setCurrentWord(random);
    };
    const checkAnswer = (article) => {
      if (article === currentWord.art) {
        setScore((s) => s + 1);
        setFeedback("correct");
        setMascotMood("happy");
        onScoreUpdate("Super! Correct!");
        setTimeout(nextWord, 1e3);
      } else {
        setFeedback("wrong");
        setMascotMood("sad");
        onScoreUpdate(`Nein... It's ${currentWord.art} ${currentWord.de}`);
        setTimeout(nextWord, 1500);
      }
    };
    if (gameState === "start") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "flex flex-col items-center justify-center py-12 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { size: 48, className: "text-indigo-500 mb-4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: "Der, Die or Das?" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-6", children: "Test your gut feeling in a quick game!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: startGame, className: "px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105", children: "Start the game" })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "flex flex-col items-center py-10 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute top-4 right-4 bg-white/50 px-3 py-1 rounded-full text-sm font-bold text-indigo-600", children: [
        "Score: ",
        score
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2 text-gray-400 text-sm uppercase tracking-wider", children: "Which one is right?" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-4xl font-bold mb-2 transition-transform ${feedback === "correct" ? "scale-110 text-green-600" : feedback === "wrong" ? "shake text-red-500" : "text-gray-800"}`, children: currentWord?.de }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-gray-500 mb-8 text-sm", children: [
        "(",
        currentWord?.ru,
        ")"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-3 gap-4 w-full max-w-md", children: ["der", "die", "das"].map((art) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => checkAnswer(art),
          disabled: feedback !== null,
          className: `py-4 rounded-2xl text-xl font-bold capitalize transition-all transform hover:scale-105 relative overflow-hidden
              ${feedback === null ? "bg-white/50 hover:bg-white/80 text-gray-700 shadow-sm" : ""}
              ${feedback === "correct" && art === currentWord.art ? "bg-green-500 text-white shadow-green-500/50" : ""}
              ${feedback === "wrong" && art === currentWord.art ? "bg-green-500 text-white opacity-50" : ""}
              ${feedback === "wrong" && art !== currentWord.art ? "bg-red-100 text-red-400" : ""}
            `,
          children: [
            art === "der" && feedback === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1 right-2 w-2 h-2 rounded-full bg-blue-400 opacity-50" }),
            art === "die" && feedback === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1 right-2 w-2 h-2 rounded-full bg-pink-400 opacity-50" }),
            art === "das" && feedback === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1 right-2 w-2 h-2 rounded-full bg-green-400 opacity-50" }),
            art
          ]
        },
        art
      )) })
    ] });
  };
  var QuizSection = ({ setMascotMood, setMascotMsg }) => {
    const questions = [
      { q: "Ich sehe ___ Hund im Garten.", a: "einen", expl: "Masculine (der Hund), Akkusativ (whom? what?).", type: "text" },
      { q: "___ Sonne scheint heute sehr stark.", a: "Die", expl: "Feminine, one of a kind, Nominativ.", type: "text" },
      { q: "Er hat ___ Idee.", a: "eine", expl: "Feminine (die Idee), indefinite (first mention).", type: "text" },
      { q: "Wir trinken gern ___ Kaffee.", a: "-", expl: "Zero article (an uncountable substance).", type: "select", options: ["der", "einen", "-"] },
      { q: "Sie arbeitet als ___ Ärztin.", a: "-", expl: "A profession: no article, even though English says “a doctor”.", type: "select", options: ["eine", "die", "-"] },
      { q: "Ich fliege nach ___ Schweiz.", a: "die", expl: "An exception! A country with feminine gender.", type: "text" }
    ];
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [results, setResults] = (0, import_react4.useState)({});
    const checkQuiz = (index, val) => {
      const isCorrect = val.toLowerCase().trim() === questions[index].a.toLowerCase();
      setResults((prev) => ({ ...prev, [index]: isCorrect }));
      if (isCorrect) {
        setMascotMood("happy");
        setMascotMsg("Richtig! Great!");
      } else {
        setMascotMood("thinking");
        setMascotMsg("Think again...");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: questions.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 p-4 rounded-xl border border-white/30 flex flex-col md:flex-row md:items-center gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 font-medium text-lg leading-relaxed", children: [
        item.q.split("___")[0],
        item.type === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "select",
          {
            className: "mx-2 bg-white/70 border-none rounded-lg py-1 px-3 text-indigo-700 font-bold focus:ring-2 focus:ring-indigo-400 cursor-pointer",
            onChange: (e) => checkQuiz(idx, e.target.value),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "", children: "?" }),
              item.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: o, children: o }, o))
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            className: `mx-2 w-20 bg-white/70 border-none rounded-lg py-1 px-2 text-center font-bold focus:ring-2 focus:ring-indigo-400 outline-none
                  ${results[idx] === true ? "text-green-600 bg-green-50" : results[idx] === false ? "text-red-500 bg-red-50" : "text-gray-800"}
                `,
            placeholder: "...",
            onBlur: (e) => checkQuiz(idx, e.target.value)
          }
        ),
        item.q.split("___")[1]
      ] }),
      results[idx] !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm px-3 py-1 rounded-lg animate-fade-in ${results[idx] ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`, children: results[idx] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }) : item.expl })
    ] }, idx)) });
  };
  var DeclensionTables = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("def");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 mb-4 bg-gray-200/50 p-1 rounded-xl w-max", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveTab("def"),
            className: `px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === "def" ? "bg-white shadow text-indigo-600" : "text-gray-500 hover:text-gray-700"}`,
            children: "Definite (Der/Die/Das)"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveTab("indef"),
            className: `px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === "indef" ? "bg-white shadow text-indigo-600" : "text-gray-500 hover:text-gray-700"}`,
            children: "Indefinite (Ein/Eine)"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "w-full text-left border-collapse", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "text-gray-400 text-sm border-b border-gray-200", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-3 px-2 font-medium", children: "Gender" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-3 px-2 font-medium", children: "Nominativ" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-3 px-2 font-medium", children: "Akkusativ" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-3 px-2 font-medium", children: "Dativ" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-3 px-2 font-medium", children: "Genitiv" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { className: "text-gray-700", children: activeTab === "def" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-gray-100/50 hover:bg-blue-50/30 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-3 px-2 font-semibold text-blue-600 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-blue-500 rounded-full" }),
              "Masculine (m)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "der" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "den" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "dem" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "des" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-gray-100/50 hover:bg-blue-50/30 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-3 px-2 font-semibold text-green-600 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-green-500 rounded-full" }),
              "Neuter (n)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "das" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "das" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "dem" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "des" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-gray-100/50 hover:bg-blue-50/30 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-3 px-2 font-semibold text-pink-500 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-pink-500 rounded-full" }),
              "Feminine (f)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "die" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "die" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "der" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "der" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-blue-50/30 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-3 px-2 font-semibold text-yellow-600 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-yellow-500 rounded-full" }),
              "Plural (pl)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "die" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "die" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "den" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "der" })
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-gray-100/50 hover:bg-blue-50/30 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-3 px-2 font-semibold text-blue-600 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-blue-500 rounded-full" }),
              "Masculine (m)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "ein" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "einen" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "einem" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "eines" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "border-b border-gray-100/50 hover:bg-blue-50/30 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-3 px-2 font-semibold text-green-600 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-green-500 rounded-full" }),
              "Neuter (n)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "ein" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "ein" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "einem" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "eines" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { className: "hover:bg-blue-50/30 transition-colors", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { className: "py-3 px-2 font-semibold text-pink-500 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-pink-500 rounded-full" }),
              "Feminine (f)"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "eine" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "eine" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "einer" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "einer" })
          ] })
        ] }) })
      ] }) })
    ] });
  };
  function App() {
    const [mascotMood, setMascotMood] = (0, import_react4.useState)("happy");
    const [mascotMessage, setMascotMessage] = (0, import_react4.useState)("Hallo! I'm Hans. Let me introduce the Article Family!");
    (0, import_react4.useEffect)(() => {
      if (mascotMessage) {
        setMascotMood("speaking");
        const timer = setTimeout(() => {
          setMascotMood("neutral");
          setMascotMessage(null);
        }, 5e3);
        return () => clearTimeout(timer);
      }
    }, [mascotMessage]);
    const handleSectionEnter = (text) => {
      setMascotMessage(text);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Background, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 w-full z-40 backdrop-blur-lg bg-white/70 border-b border-white/20 px-6 py-4 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-indigo-600 text-white p-1.5 rounded-lg", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 20, fill: "white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-xl tracking-tight text-gray-800", children: "Stellas" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hidden md:flex gap-6 text-sm font-medium text-gray-600", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#family", className: "hover:text-indigo-600 transition-colors", children: "Article Family" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#tables", className: "hover:text-indigo-600 transition-colors", children: "Tables" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#game", className: "hover:text-indigo-600 transition-colors", children: "Game" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { "data-cut": "1", className: "bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-transform active:scale-95", children: "Online course" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "container mx-auto px-4 pt-28 pb-32 max-w-4xl space-y-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "text-center space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold tracking-wide uppercase mb-2", children: "Grammar from scratch" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 pb-2", children: [
            "Articles in ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            " German"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed", children: [
            "Remembering the gender of German nouns is hard, but our ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-600 font-bold", children: "Article Family" }),
            " is here to help!"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "family", onMouseEnter: () => handleSectionEnter("Say hello! This is Herr Der, Frau Die and Baby Das."), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 mb-6 justify-center md:justify-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-indigo-500" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-800", children: "Our team" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-3 gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "relative overflow-hidden group hover:bg-blue-50/50 border-t-4 border-t-blue-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-9xl font-black text-blue-900 leading-none", children: "m" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 scale-110", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterDer, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-blue-900 mb-1", children: "Herr Der" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-bold text-blue-400 uppercase tracking-widest mb-4", children: "Masculine (Maskulinum)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 p-3 rounded-xl text-sm text-gray-600 italic mb-4 w-full", children: [
                  '"I like things clear and in order. I\'m the man himself. ',
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Der" }),
                  " Mann, ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Der" }),
                  ' Tisch."'
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full space-y-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-sm bg-blue-100/50 p-2 rounded-lg", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Der Tisch" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Der Tisch" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-sm bg-blue-100/50 p-2 rounded-lg", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Der Vater" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Der Vater" })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "relative overflow-hidden group hover:bg-pink-50/50 border-t-4 border-t-pink-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-9xl font-black text-pink-900 leading-none", children: "f" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 scale-110", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterDie, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-pink-900 mb-1", children: "Frau Die" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-bold text-pink-400 uppercase tracking-widest mb-4", children: "Feminine (Femininum)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 p-3 rounded-xl text-sm text-gray-600 italic mb-4 w-full", children: [
                  '"I\'m one of a kind, like the sun. ',
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Die" }),
                  " Sonne, ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Die" }),
                  ' Frau."'
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full space-y-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-sm bg-pink-100/50 p-2 rounded-lg", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Die Sonne" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Die Sonne" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-sm bg-pink-100/50 p-2 rounded-lg", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Die Mutter" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Die Mutter" })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "relative overflow-hidden group hover:bg-green-50/50 border-t-4 border-t-green-500", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-9xl font-black text-green-900 leading-none", children: "n" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 scale-110", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterDas, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-green-900 mb-1", children: "Baby Das" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs font-bold text-green-400 uppercase tracking-widest mb-4", children: "Neuter (Neutrum)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 p-3 rounded-xl text-sm text-gray-600 italic mb-4 w-full", children: [
                  '"I\'m still little. I love toys and cars. ',
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Das" }),
                  " Kind, ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Das" }),
                  ' Auto."'
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full space-y-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-sm bg-green-100/50 p-2 rounded-lg", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Das Kind" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Das Kind" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between text-sm bg-green-100/50 p-2 rounded-lg", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Das Buch" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Das Buch" })
                  ] })
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { id: "tables", onMouseEnter: () => handleSectionEnter("Don't fear the tables! Articles change like our characters' moods."), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-indigo-100 rounded-lg text-indigo-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { size: 20 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold", children: "The magic of cases" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-6", children: "How our characters change from case to case:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeclensionTables, {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "game", onMouseEnter: () => handleSectionEnter("Want to play? Guess whose thing this is!"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold", children: "Practice" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-full text-xs font-bold uppercase tracking-wider", children: "Interactive" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-600 mb-6 leading-relaxed", children: "Understanding comes with practice. Try to work out which of our characters the word belongs to." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 p-6 rounded-2xl border border-white/40 space-y-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-gray-800", children: "Tips from Hans:" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-100 p-2 rounded-lg text-blue-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-600", children: [
                    "Words ending in ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "-er, -en, -ismus" }),
                    " are often masculine (Herr Der)."
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-pink-100 p-2 rounded-lg text-pink-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-600", children: [
                    "Words ending in ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "-ung, -heit, -keit, -ei" }),
                    " are almost always feminine (Frau Die)."
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-green-100 p-2 rounded-lg text-green-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-600", children: [
                    "Words ending in ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "-chen, -lein" }),
                    " are always neuter (Baby Das)."
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleGame, { onScoreUpdate: setMascotMessage, setMascotMood })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { onMouseEnter: () => handleSectionEnter("Watch out for exceptions. German has plenty of them!"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold mb-6 text-center", children: "When don't you need an article?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "bg-red-50/50 hover:bg-red-50/80", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-red-800 mb-2", children: "Names and professions" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "list-disc pl-5 text-sm text-gray-700 space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                  "Ich bin Lehrer. (I'm a teacher) ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Ich bin Lehrer" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Auf Klaus ist Verlass. (You can rely on Klaus)" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "bg-orange-50/50 hover:bg-orange-50/80", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-orange-800 mb-2", children: "Abstract nouns and substances" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "list-disc pl-5 text-sm text-gray-700 space-y-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                  "Ich habe Hunger. (I'm hungry) ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioBtn, { text: "Ich habe Hunger" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Die Tasche ist aus Leder. (The bag is made of leather)" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "bg-green-50/50 hover:bg-green-50/80", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-green-800 mb-2", children: "Cities and countries" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm text-gray-700 mb-2", children: [
                "Usually no article: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Ich fliege nach Österreich." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold uppercase text-gray-400 mt-2", children: "Exceptions (with an article):" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 flex-wrap mt-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-2 py-1 bg-white rounded text-sm", children: "die Schweiz" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-2 py-1 bg-white rounded text-sm", children: "die Ukraine" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-2 py-1 bg-white rounded text-sm", children: "der Iran" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "pb-20", onMouseEnter: () => handleSectionEnter("Final quiz. Show what you can do!"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, { className: "border-t-4 border-t-indigo-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900", children: "Quiz" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Fill in the right article" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { className: "text-indigo-400", size: 32 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, { setMascotMood, setMascotMsg: setMascotMessage })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-10 text-gray-400 text-sm bg-white/30 backdrop-blur-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Stellas" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HansMascot, { mood: mascotMood, message: mascotMessage })
    ] });
  }
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
