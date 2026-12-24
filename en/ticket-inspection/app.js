/* ticket-inspection */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData2 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData2.node;
  var Check = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData3 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData3.node;
  var ChevronRight = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData4 = {
    name: "coffee",
    size: 24,
    node: [
      ["path", { d: "M10 2v2", key: "7u0qdc" }],
      ["path", { d: "M14 2v2", key: "6buw04" }],
      [
        "path",
        {
          d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
          key: "pwadti"
        }
      ],
      ["path", { d: "M6 2v2", key: "colzsn" }]
    ]
  };
  __iconData4.node;
  var Coffee = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/gamepad-2.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Gamepad2 = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData6 = {
    name: "heart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0"
        }
      ]
    ]
  };
  __iconData6.node;
  var Heart = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData7 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData7.node;
  var RefreshCw = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData8 = {
    name: "sparkles",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr"
        }
      ],
      ["path", { d: "M20 2v4", key: "1rf3ol" }],
      ["path", { d: "M22 4h-4", key: "gwowj6" }],
      ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
    ],
    aliases: ["stars"]
  };
  __iconData8.node;
  var Sparkles = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var Star = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var Volume2 = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData11 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData11.node;
  var X = createLucideIcon(__iconData11);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.length * 2);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.length * 2, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, "data");
    view.setUint32(40, pcmData.length * 2, true);
    const pcmArray = new Int16Array(pcmData.buffer);
    for (let i = 0; i < pcmArray.length; i++) {
      view.setInt16(44 + i * 2, pcmArray[i], true);
    }
    return buffer;
  };
  var Toast = ({ message, type, onClose }) => {
    (0, import_react4.useEffect)(() => {
      const timer = setTimeout(onClose, 3e3);
      return () => clearTimeout(timer);
    }, [onClose]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `fixed bottom-8 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-full shadow-xl backdrop-blur-md flex items-center gap-2 z-50 animate-fade-in-up ${type === "error" ? "bg-red-50/90 text-red-600 border border-red-100" : "bg-emerald-50/90 text-emerald-600 border border-emerald-100"}`, children: [
      type === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-sm", children: message })
    ] });
  };
  var VOCABULARY = [
    { de: "die Fahrkarte", ru: "ticket", tr: "dee FAR-kar-tuh" },
    { de: "der Kontrolleur", ru: "ticket inspector", tr: "dair kon-tro-LÖR" },
    { de: "einsteigen", ru: "to get on (a bus or train)", tr: "EYEN-shteye-gen" },
    { de: "aussteigen", ru: "to get off", tr: "OWS-shteye-gen" },
    { de: "entwerten", ru: "to validate (a ticket)", tr: "ent-VAIR-ten" },
    { de: "gültig", ru: "valid", tr: "GÜL-tikh" },
    { de: "schwarzfahren", ru: "to ride without a ticket", tr: "SHVARTS-fah-ren" },
    { de: "zeigen", ru: "to show", tr: "TSEYE-gen" },
    { de: "der Ausweis", ru: "ID card", tr: "dair OWS-veyes" },
    { de: "die Strafe", ru: "fine", tr: "dee SHTRAH-fuh" },
    { de: "vergessen", ru: "to forget", tr: "fair-GES-en" },
    { de: "die Haltestelle", ru: "stop", tr: "dee HAHL-tuh-shtel-uh" },
    { de: "bitte schön", ru: "here you go", tr: "BIT-uh shön" },
    { de: "kein Problem", ru: "no problem", tr: "keyen proh-BLAYM" },
    { de: "einen Moment", ru: "just a moment", tr: "EYE-nen moh-MENT" },
    { de: "Alles klar", ru: "got it", tr: "AHL-es klar" },
    { de: "Entschuldigung", ru: "excuse me", tr: "ent-SHOOL-di-goong" },
    { de: "suchen", ru: "to look for", tr: "ZOO-khen" },
    { de: "finden", ru: "to find", tr: "FIN-den" },
    { de: "Gute Fahrt", ru: "have a good trip", tr: "GOO-tuh fart" }
  ];
  var PHRASES = [
    { de: "Die Fahrkarten, bitte!", ru: "Tickets, please!", tr: "dee FAR-kar-ten, BIT-uh" },
    { de: "Ich habe meine Karte vergessen.", ru: "I forgot my ticket.", tr: "ikh HAH-buh MEYE-nuh KAR-tuh fair-GES-en" },
    { de: "Ist dieser Platz frei?", ru: "Is this seat free?", tr: "ist DEE-zah plahts freye" },
    { de: "Muss ich hier umsteigen?", ru: "Do I have to change trains here?", tr: "moos ikh heer OOM-shteye-gen" },
    { de: "Das macht 60 Euro.", ru: "That's 60 euros (the fine).", tr: "dahs mahkht ZEKH-tsikh OY-roh" }
  ];
  var STORY_PARAGRAPHS = [
    {
      id: 1,
      text: [
        { type: "text", content: "The morning was incredibly gentle. Sunbeams fell on the seats of " },
        { type: "word", de: "der Straßenbahn", ru: "the streetcar" },
        { type: "text", content: ", making cozy patterns. I sat by the window and watched the city wake up. My favorite music was playing in my headphones, and I felt absolutely " },
        { type: "word", de: "glücklich", ru: "happy" },
        { type: "text", content: "." }
      ]
    },
    {
      id: 2,
      text: [
        { type: "text", content: "Suddenly the doors opened, and in came " },
        { type: "word", de: "der Kontrolleur", ru: "ticket inspector" },
        { type: "text", content: ". He looked very polite in his neat uniform. He smiled at the passengers and said quietly: “" },
        { type: "word", de: "Die Fahrkarten, bitte", ru: "Tickets, please" },
        { type: "text", content: ".” My heart beat a little faster, even though I knew everything was in order." }
      ]
    },
    {
      id: 3,
      text: [
        { type: "text", content: "I started looking for my ticket in my bag. Where was it? Oh, right, I'd bought it on my phone! I took the phone out and opened " },
        { type: "word", de: "die App", ru: "the app" },
        { type: "text", content: ". My ticket was " },
        { type: "word", de: "gültig", ru: "valid" },
        { type: "text", content: ". What an instant relief." }
      ]
    },
    {
      id: 4,
      text: [
        { type: "text", content: "When the inspector came up to me, I held out my phone and said: “" },
        { type: "word", de: "Hier, bitte", ru: "Here you are" },
        { type: "text", content: ".” He nodded, scanned the code, and answered: “" },
        { type: "word", de: "Danke schön", ru: "Thank you very much" },
        { type: "text", content: ".” I smiled back and went on enjoying the ride." }
      ]
    }
  ];
  var DIALOGS = {
    easy: [
      { speaker: "Kontrolleur", de: "Guten Morgen! Die Fahrscheine, bitte.", ru: "Good morning! Tickets, please." },
      { speaker: "Anna", de: "Guten Morgen! Hier ist meine Karte.", ru: "Good morning! Here is my ticket." },
      { speaker: "Kontrolleur", de: "Danke schön. Alles in Ordnung.", ru: "Thank you very much. Everything is in order." },
      { speaker: "Anna", de: "Danke.", ru: "Thank you." }
    ],
    medium: [
      { speaker: "Kontrolleur", de: "Entschuldigung, darf ich Ihren Ausweis sehen?", ru: "Excuse me, may I see your ID?" },
      { speaker: "Lea", de: "Ja, natürlich. Einen Moment, bitte.", ru: "Yes, of course. Just a moment, please." },
      { speaker: "Lea", de: "Ich glaube, er ist in meiner Tasche... Ah, hier!", ru: "I think it's in my bag... Ah, here!" },
      { speaker: "Kontrolleur", de: "Vielen Dank. Das Semesterticket ist gültig.", ru: "Thank you very much. The semester ticket is valid." },
      { speaker: "Lea", de: "Puh, zum Glück!", ru: "Phew, thank goodness!" }
    ],
    hard: [
      { speaker: "Kontrolleur", de: "Ihre Fahrkarte ist leider nicht entwertet.", ru: "I'm afraid your ticket hasn't been validated." },
      { speaker: "Max", de: "Oh nein! Ich habe es total vergessen. Ich war in Gedanken.", ru: "Oh no! I completely forgot. I was lost in thought." },
      { speaker: "Kontrolleur", de: "Das verstehe ich, aber das ist eigentlich Schwarzfahren.", ru: "I understand, but strictly speaking, that's riding without a ticket." },
      { speaker: "Max", de: "Es tut mir wirklich leid. Kann ich es jetzt noch machen?", ru: "I'm really sorry. Can I still do it now?" },
      { speaker: "Kontrolleur", de: "Ausnahmsweise. Aber beim nächsten Mal bitte aufpassen!", ru: "Just this once. But next time, please pay attention!" },
      { speaker: "Max", de: "Vielen Dank! Sie haben meinen Tag gerettet.", ru: "Thank you so much! You've saved my day." }
    ]
  };
  var QUIZ_DATA = [
    {
      question: "How do you politely hand your ticket to the inspector?",
      options: [
        { text: "Nimm das!", correct: false },
        { text: "Hier, bitte schön.", correct: true },
        { text: "Ich habe nichts.", correct: false }
      ],
      explanation: "“Hier, bitte schön” is the classic, gentle, and polite phrase. “Nimm das” sounds rude (Take this)."
    },
    {
      question: "What does “entwerten” mean?",
      options: [
        { text: "To buy a ticket", correct: false },
        { text: "To lose a ticket", correct: false },
        { text: "To validate a ticket (stamp it)", correct: true }
      ],
      explanation: "Entwerten (literally “to take away the value”: once stamped, the ticket can't be used a second time) means validating your ticket at the machine."
    },
    {
      question: "If your ticket is accepted, it is...",
      options: [
        { text: "gültig", correct: true },
        { text: "billig", correct: false },
        { text: "schwarz", correct: false }
      ],
      explanation: "Gültig means “valid” or “in force.”"
    },
    {
      question: "What's the word for “riding without a ticket”?",
      options: [
        { text: "Weißfahren", correct: false },
        { text: "Schwarzfahren", correct: true },
        { text: "Buntfahren", correct: false }
      ],
      explanation: "Schwarzfahren (literally “riding black”) means riding without a ticket. It's an idiom."
    },
    {
      question: "The inspector asks for “den Ausweis.” What do you have to show?",
      options: [
        { text: "Your ticket", correct: false },
        { text: "Your passport or ID card", correct: true },
        { text: "Your wallet", correct: false }
      ],
      explanation: "Der Ausweis is an ID (a student card, a passport) that proves you're entitled to a reduced fare."
    },
    {
      question: "Which phrase fits best if you forgot your ticket but want to be polite?",
      options: [
        { text: "Es tut mir leid, ich habe es vergessen.", correct: true },
        { text: "Das ist nicht mein Problem.", correct: false },
        { text: "Gehen Sie weg.", correct: false }
      ],
      explanation: "Admitting the mistake (“I'm sorry”) and explaining it is the best way to win some sympathy."
    }
  ];
  var GAME_LEVELS = [
    {
      id: 1,
      sentenceDe: "Hier ist meine Fahrkarte",
      sentenceRu: "Here is my ticket"
    },
    {
      id: 2,
      sentenceDe: "Haben Sie einen Ausweis",
      sentenceRu: "Do you have an ID?"
    },
    {
      id: 3,
      sentenceDe: "Ich habe mein Ticket vergessen",
      sentenceRu: "I forgot my ticket"
    },
    {
      id: 4,
      sentenceDe: "Muss ich hier umsteigen",
      sentenceRu: "Do I have to change trains here?"
    },
    {
      id: 5,
      sentenceDe: "Entschuldigung ist dieser Platz frei",
      sentenceRu: "Excuse me, is this seat free?"
    }
  ];
  var SpeakerButton = ({ text, onPlay, isLoading }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      onClick: (e) => {
        e.stopPropagation();
        onPlay(text);
      },
      disabled: isLoading,
      className: "ml-2 p-1.5 rounded-full bg-white/50 hover:bg-rose-200 text-rose-600 transition-all duration-300 transform hover:scale-110 disabled:opacity-50 shadow-sm",
      "aria-label": "Listen",
      children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-spin h-4 w-4 border-2 border-rose-500 border-t-transparent rounded-full" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
    }
  );
  var SectionVocabulary = ({ playAudio, loadingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-fade-in", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold text-rose-800/80 mb-4 px-2", children: "Words (Wortschatz)" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: VOCABULARY.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "group relative bg-white/60 backdrop-blur-md rounded-2xl p-4 shadow-sm hover:shadow-md hover:shadow-rose-100 transition-all duration-300 hover:scale-[1.02] border border-white", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-bold text-slate-700 mb-1", children: word.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500", children: word.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-rose-400 font-medium mt-2 bg-rose-50 inline-block px-2 py-1 rounded-lg", children: word.tr })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakerButton, { text: word.de, onPlay: playAudio, isLoading: loadingAudio === word.de })
      ] }) }, idx)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold text-rose-800/80 mb-4 px-2", children: "Phrases (Sätze)" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 gap-3", children: PHRASES.map((phrase, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "group flex items-center justify-between bg-white/70 backdrop-blur-md rounded-2xl p-4 shadow-sm hover:shadow-md hover:shadow-purple-100 transition-all duration-300 border border-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium text-slate-700", children: phrase.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-1", children: phrase.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-purple-400/80 mt-1", children: phrase.tr })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakerButton, { text: phrase.de, onPlay: playAudio, isLoading: loadingAudio === phrase.de })
      ] }, idx)) })
    ] })
  ] });
  var SectionSprachmix = ({ playAudio, loadingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in bg-white/40 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-lg shadow-rose-100/50 border border-white/60", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { className: "text-rose-400", size: 24 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-serif text-slate-700", children: "A morning ride" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 leading-loose text-slate-600 text-lg", children: STORY_PARAGRAPHS.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "first-letter:text-4xl first-letter:font-serif first-letter:text-rose-400 first-letter:float-left first-letter:mr-2", children: paragraph.text.map((segment, idx) => {
      if (segment.type === "word") {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playAudio(segment.de),
            disabled: loadingAudio === segment.de,
            className: "inline-flex items-center mx-1 px-3 py-0.5 rounded-full bg-white/80 border border-rose-200 text-rose-600 font-medium hover:bg-rose-100 transition-all duration-300 shadow-sm text-base transform hover:-translate-y-0.5",
            children: [
              segment.de,
              loadingAudio === segment.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ml-1.5 w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "ml-1.5 opacity-60" })
            ]
          },
          idx
        );
      }
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: segment.content }, idx);
    }) }, paragraph.id)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-4 text-center text-sm text-slate-400 italic", children: "Tap the highlighted words to hear them." })
  ] });
  var SectionDialogs = ({ playAudio, loadingAudio }) => {
    const [level, setLevel] = (0, import_react4.useState)("easy");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-2 p-1 bg-white/50 backdrop-blur-md rounded-full w-fit mx-auto border border-white/60 shadow-sm", children: ["easy", "medium", "hard"].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setLevel(l),
          className: `px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${level === l ? "bg-rose-400 text-white shadow-md shadow-rose-200" : "text-slate-500 hover:text-rose-400 hover:bg-white/50"}`,
          children: l === "easy" ? "Easy" : l === "medium" ? "Intermediate" : "Advanced"
        },
        l
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 max-w-2xl mx-auto", children: DIALOGS[level].map((line, idx) => {
        const isMe = line.speaker === "Anna" || line.speaker === "Lea" || line.speaker === "Max";
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isMe ? "items-end" : "items-start"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 mb-1 px-2", children: line.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "div",
            {
              className: `max-w-[85%] sm:max-w-[70%] p-4 rounded-2xl shadow-sm border border-white/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md ${isMe ? "bg-rose-100/50 rounded-tr-none text-slate-800" : "bg-white/80 rounded-tl-none text-slate-800"}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3 justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg leading-snug", children: line.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-2 font-light", children: line.ru })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakerButton, { text: line.de, onPlay: playAudio, isLoading: loadingAudio === line.de })
              ] })
            }
          )
        ] }, idx);
      }) })
    ] });
  };
  var SectionQuiz = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      setShowExplanation(true);
    };
    const nextQ = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((prev) => prev + 1);
        setSelected(null);
        setShowExplanation(false);
      }
    };
    const question = QUIZ_DATA[currentQ];
    const isCorrect = selected !== null && question.options[selected].correct;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in max-w-xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-xl rounded-3xl p-8 shadow-lg shadow-rose-100/50 border border-white", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs font-bold tracking-wider text-rose-400 uppercase bg-rose-50 px-3 py-1 rounded-full", children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: QUIZ_DATA.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-2 h-2 rounded-full ${i === currentQ ? "bg-rose-400" : i < currentQ ? "bg-rose-200" : "bg-slate-200"}` }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-6 leading-relaxed", children: question.question }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => {
        let stateClass = "bg-white hover:bg-rose-50 border-transparent hover:border-rose-200";
        if (selected !== null) {
          if (idx === selected) {
            stateClass = opt.correct ? "bg-emerald-100 border-emerald-300 text-emerald-800" : "bg-red-50 border-red-200 text-red-700";
          } else if (opt.correct) {
            stateClass = "bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60";
          } else {
            stateClass = "opacity-40";
          }
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleSelect(idx),
            disabled: selected !== null,
            className: `w-full text-left p-4 rounded-xl border-2 transition-all duration-300 flex justify-between items-center ${stateClass}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }),
              selected === idx && (opt.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }))
            ]
          },
          idx
        );
      }) }),
      showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 animate-fade-in-up", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-xl mb-4 ${isCorrect ? "bg-emerald-50/50 text-emerald-800" : "bg-rose-50/50 text-rose-800"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium mb-1", children: isCorrect ? "Excellent! ✨" : "Not quite..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90 leading-relaxed", children: question.explanation })
        ] }),
        currentQ < QUIZ_DATA.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQ,
            className: "w-full py-3 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 transition-colors flex items-center justify-center gap-2",
            children: [
              "Next ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 18 })
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center py-4 text-slate-600 font-medium bg-rose-50 rounded-xl", children: "Quiz finished! Well done! 🌸" })
      ] })
    ] }) });
  };
  var SectionGame = ({ playAudio, loadingAudio }) => {
    const [level, setLevel] = (0, import_react4.useState)(0);
    const [selectedWords, setSelectedWords] = (0, import_react4.useState)([]);
    const [availableWords, setAvailableWords] = (0, import_react4.useState)([]);
    const [status, setStatus] = (0, import_react4.useState)("playing");
    const [hearts, setHearts] = (0, import_react4.useState)(3);
    const [gameFinished, setGameFinished] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      if (level < GAME_LEVELS.length) {
        const sentence = GAME_LEVELS[level].sentenceDe;
        const words = sentence.split(" ").map((w, id) => ({ id: `${id}-${w}`, text: w }));
        const shuffled = [...words].sort(() => Math.random() - 0.5);
        setAvailableWords(shuffled);
        setSelectedWords([]);
        setStatus("playing");
      } else {
        setGameFinished(true);
      }
    }, [level]);
    const handleWordSelect = (word) => {
      if (status !== "playing") return;
      setAvailableWords((prev) => prev.filter((w) => w.id !== word.id));
      setSelectedWords((prev) => [...prev, word]);
    };
    const handleWordRemove = (word) => {
      if (status !== "playing") return;
      setSelectedWords((prev) => prev.filter((w) => w.id !== word.id));
      setAvailableWords((prev) => [...prev, word]);
    };
    const checkAnswer = () => {
      const currentSentence = selectedWords.map((w) => w.text).join(" ");
      const correctSentence = GAME_LEVELS[level].sentenceDe;
      if (currentSentence === correctSentence) {
        setStatus("success");
        playAudio(correctSentence);
      } else {
        setStatus("error");
        setHearts((h) => h - 1);
        setTimeout(() => setStatus("playing"), 1500);
      }
    };
    const nextLevel = () => {
      setLevel((l) => l + 1);
    };
    const restartGame = () => {
      setLevel(0);
      setHearts(3);
      setGameFinished(false);
    };
    if (gameFinished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-lg mx-auto text-center py-12 px-6 bg-white/60 backdrop-blur-xl rounded-3xl border border-white shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 inline-flex p-4 bg-emerald-100 rounded-full text-emerald-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-serif text-slate-800 mb-4", children: "Victory!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8", children: "You've cleared every level and you're ready for any ticket inspection!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: restartGame,
            className: "px-8 py-3 bg-rose-400 text-white rounded-full font-bold shadow-lg shadow-rose-200 hover:scale-105 transition-transform flex items-center gap-2 mx-auto",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
              " Start over"
            ]
          }
        )
      ] });
    }
    if (hearts === 0) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-lg mx-auto text-center py-12 px-6 bg-white/60 backdrop-blur-xl rounded-3xl border border-white shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 inline-flex p-4 bg-red-100 rounded-full text-red-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 48, fill: "currentColor" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-serif text-slate-800 mb-4", children: "Oops, you're out of lives" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-8", children: "Don't worry, give it another try!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: restartGame,
            className: "px-8 py-3 bg-rose-400 text-white rounded-full font-bold shadow-lg shadow-rose-200 hover:scale-105 transition-transform flex items-center gap-2 mx-auto",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
              " Try again"
            ]
          }
        )
      ] });
    }
    const progress = level / GAME_LEVELS.length * 100;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-2xl mx-auto space-y-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between px-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full mr-6 h-3 bg-slate-200 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full bg-rose-400 transition-all duration-500", style: { width: `${progress}%` } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1 text-rose-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { fill: "currentColor", size: 24 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg", children: hearts })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-lg shadow-rose-100/50 border border-white relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl sm:text-2xl font-serif text-slate-700 mb-6 text-center", children: "Translate this sentence:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-10 p-4 bg-white/50 rounded-2xl border border-rose-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-rose-100 rounded-full text-rose-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg sm:text-xl font-medium text-slate-600", children: [
            '"',
            GAME_LEVELS[level]?.sentenceRu,
            '"'
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[80px] border-b-2 border-slate-200 mb-8 flex flex-wrap gap-2 pb-4", children: [
          selectedWords.map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleWordRemove(word),
              className: "px-4 py-2 bg-white border border-rose-200 rounded-xl shadow-sm text-slate-700 font-medium text-lg hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all animate-fade-in-up",
              children: word.text
            },
            word.id
          )),
          selectedWords.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-300 italic text-lg select-none", children: "Tap the words below..." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-8", children: availableWords.map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleWordSelect(word),
            className: "px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-slate-700 font-medium text-lg hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 hover:-translate-y-1 transition-all",
            children: word.text
          },
          word.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-4 border-t border-slate-100 flex justify-between items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm font-medium transition-opacity ${status === "error" ? "opacity-100 text-red-500" : "opacity-0"}`, children: "Not right, try again!" }),
          status === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: nextLevel,
              className: "px-8 py-3 bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all flex items-center gap-2 animate-bounce",
              children: [
                "Next ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
              ]
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: checkAnswer,
              disabled: selectedWords.length === 0,
              className: "px-8 py-3 bg-slate-800 text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-all",
              children: "Check"
            }
          )
        ] })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [imageLoading, setImageLoading] = (0, import_react4.useState)(false);
    const [audioLoading, setAudioLoading] = (0, import_react4.useState)(null);
    const [toast, setToast] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        if (!API_KEY) return;
        setImageLoading(true);
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "A cozy, pastel-toned study corner with a notebook, a cup of coffee, soft sunlight, and floating German words in Pixar surrealism style, feminine and dreamy" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions && data.predictions[0]) {
            setHeroImage(data.predictions[0].bytesBase64Encoded);
          }
        } catch (error) {
          console.error("Image gen error:", error);
        } finally {
          setImageLoading(false);
        }
      };
      generateHero();
    }, []);
    const playAudio = async (text) => {
      if (!API_KEY) {
        setToast({ message: "The API key isn't set", type: "error" });
        return;
      }
      if (audioLoading) return;
      setAudioLoading(text);
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: "Kore" }
                  }
                }
              }
            })
          }
        );
        const data = await response.json();
        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.inlineData) {
          const base64Audio = data.candidates[0].content.parts[0].inlineData.data;
          const binaryString = window.atob(base64Audio);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBuffer = pcmToWav(bytes);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          await audio.play();
        } else {
          throw new Error("No audio data");
        }
      } catch (error) {
        console.error("TTS Error:", error);
        setToast({ message: "Audio error", type: "error" });
      } finally {
        setAudioLoading(null);
      }
    };
    const navItems = [
      { id: "vocab", label: "Vocabulary", icon: BookOpen },
      { id: "story", label: "Story", icon: Coffee },
      { id: "dialogs", label: "Dialogs", icon: Star },
      { id: "quiz", label: "Quiz", icon: Check },
      { id: "game", label: "Practice", icon: Gamepad2 }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-rose-50 font-sans text-slate-700 selection:bg-rose-200 selection:text-rose-900 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[320px] overflow-hidden bg-rose-200", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "img",
          {
            src: `data:image/png;base64,${heroImage}`,
            alt: "Cozy German Study",
            className: "w-full h-full object-cover animate-fade-in"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-200 to-purple-200", children: imageLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-3 text-rose-500/50 animate-pulse", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 48 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-serif tracking-widest text-sm uppercase", children: "Making some magic..." })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-rose-400/30 font-serif text-6xl", children: "Deutsch" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-rose-50 via-rose-50/20 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-8 left-0 right-0 text-center px-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1 rounded-full bg-white/30 backdrop-blur-md border border-white/40 text-rose-800 text-xs font-bold tracking-[0.2em] uppercase mb-2 shadow-sm", children: "Ticket inspection" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-serif text-slate-800 drop-shadow-sm", children: "Fahrscheinkontrolle" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2 font-light", children: "Cozy German practice for getting around the city" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-4 z-40 max-w-2xl mx-auto px-4 mb-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex justify-between items-center bg-white/70 backdrop-blur-xl p-1.5 rounded-full shadow-lg shadow-rose-100/50 border border-white/60 overflow-x-auto no-scrollbar", children: navItems.map((item) => {
        const Icon2 = item.icon;
        const isActive = activeTab === item.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(item.id),
            className: `flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${isActive ? "bg-rose-400 text-white shadow-md shadow-rose-200" : "text-slate-500 hover:bg-white/50 hover:text-rose-400"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: isActive ? "block" : "hidden sm:block", children: item.label })
            ]
          },
          item.id
        );
      }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-3xl mx-auto px-4 sm:px-6", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionVocabulary, { playAudio, loadingAudio: audioLoading }),
        activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionSprachmix, { playAudio, loadingAudio: audioLoading }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionDialogs, { playAudio, loadingAudio: audioLoading }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionQuiz, {}),
        activeTab === "game" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionGame, { playAudio, loadingAudio: audioLoading })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-24 pb-8 text-center text-slate-400", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/30 backdrop-blur-sm border border-white/20 text-xs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Made with love" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 10, className: "text-rose-400 fill-rose-400" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2025 Stellas Deutsch" })
      ] }) }),
      toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toast, { message: toast.message, type: toast.type, onClose: () => setToast(null) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { jsx: true, global: true, children: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
