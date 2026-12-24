/* supermarket-product-questions */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData.node;
  var CircleCheck = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData2 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData2.node;
  var CircleExclamationPoint = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData3 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData3.node;
  var CircleX = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData4 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData4.node;
  var Clock = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData5 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData5.node;
  var Coins = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData6 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData6.node;
  var CreditCard = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData7 = {
    name: "map-pin",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
          key: "1r0f0z"
        }
      ],
      ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
    ]
  };
  __iconData7.node;
  var MapPin = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var MessageCircle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/package.mjs
  var __iconData9 = {
    name: "package",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
          key: "1a0edw"
        }
      ],
      ["path", { d: "M12 22V12", key: "d0xqtd" }],
      ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
      ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
    ]
  };
  __iconData9.node;
  var Package = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-ccw.mjs
  var __iconData10 = {
    name: "refresh-ccw",
    size: 24,
    node: [
      ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
      ["path", { d: "M16 16h5v5", key: "ccwih5" }]
    ]
  };
  __iconData10.node;
  var RefreshCcw = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData11 = {
    name: "scale",
    size: 24,
    node: [
      ["path", { d: "M12 3v18", key: "108xh3" }],
      ["path", { d: "m19 8 3 8a5 5 0 0 1-6 0zV7", key: "zcdpyk" }],
      ["path", { d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1", key: "1yorad" }],
      ["path", { d: "m5 8 3 8a5 5 0 0 1-6 0zV7", key: "eua70x" }],
      ["path", { d: "M7 21h10", key: "1b0cd5" }]
    ]
  };
  __iconData11.node;
  var Scale = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scan.mjs
  var __iconData12 = {
    name: "scan",
    size: 24,
    node: [
      ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
      ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
      ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
      ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
    ]
  };
  __iconData12.node;
  var Scan = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData13 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData13.node;
  var Search = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
  var __iconData14 = {
    name: "shopping-bag",
    size: 24,
    node: [
      ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
      ["path", { d: "M3.103 6.034h17.794", key: "awc11p" }],
      [
        "path",
        {
          d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
          key: "o988cm"
        }
      ]
    ]
  };
  __iconData14.node;
  var ShoppingBag = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs
  var __iconData15 = {
    name: "shopping-cart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",
          key: "uebgi3"
        }
      ],
      [
        "path",
        {
          d: "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",
          key: "1j7c9p"
        }
      ],
      ["circle", { cx: "18", cy: "20", r: "2", key: "t9985n" }],
      ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
    ]
  };
  __iconData15.node;
  var ShoppingCart = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData16 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData16.node;
  var Smartphone = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Volume2 = createLucideIcon(__iconData17);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var VOCABULARY_DATA = {
    "Finding your way around the store": [
      { de: "der Einkaufswagen", ru: "shopping cart", tr: "dair INE-kowfs-vah-gen", icon: ShoppingCart },
      { de: "der Korb", ru: "basket", tr: "dair korp", icon: ShoppingBag },
      { de: "der Gang", ru: "aisle / row", tr: "dair gahng", icon: MapPin },
      { de: "das Regal", ru: "shelf", tr: "dahs ray-GAHL", icon: Package },
      { de: "Wo finde ich...?", ru: "Where do I find...?", tr: "voh FIN-duh ikh...?", icon: Search },
      { de: "die Abteilung", ru: "section", tr: "dee ahp-TY-loong", icon: MapPin },
      { de: "oben / unten", ru: "at the top / at the bottom", tr: "OH-ben / OON-ten", icon: MapPin },
      { de: "Entschuldigung, ich suche...", ru: "Excuse me, I'm looking for...", tr: "ent-SHOOL-di-goong, ikh ZOO-khuh...", icon: Search }
    ],
    "Fruit and vegetables": [
      { de: "das Gemüse", ru: "vegetables", tr: "dahs guh-MÜ-zuh", icon: Package },
      { de: "das Obst", ru: "fruit", tr: "dahs ohpst", icon: Package },
      { de: "wiegen", ru: "to weigh", tr: "VEE-gen", icon: Scale },
      { de: "die Waage", ru: "scale", tr: "dee VAH-guh", icon: Scale },
      { de: "biologisch (Bio)", ru: "organic", tr: "bee-oh-LOH-gish", icon: CircleCheck },
      { de: "frisch", ru: "fresh", tr: "frish", icon: Clock },
      { de: "das Stück", ru: "piece", tr: "dahs shtük", icon: Package },
      { de: "reif", ru: "ripe", tr: "ryf", icon: CircleCheck }
    ],
    "Dairy and refrigerated foods": [
      { de: "das Kühlregal", ru: "refrigerated shelf", tr: "dahs KÜL-ray-gahl", icon: Package },
      { de: "die Milch", ru: "milk", tr: "dee milkh", icon: Package },
      { de: "der Quark", ru: "quark (fresh cheese)", tr: "dair kvark", icon: Package },
      { de: "laktosefrei", ru: "lactose-free", tr: "lahk-TOH-zuh-fry", icon: CircleCheck },
      { de: "das Haltbarkeitsdatum", ru: "best-before date", tr: "dahs HAHLT-bar-kyts-dah-toom", icon: Clock },
      { de: "haltbar bis...", ru: "keeps until...", tr: "HAHLT-bar bis...", icon: Clock },
      { de: "die Sahne", ru: "cream", tr: "dee ZAH-nuh", icon: Package }
    ],
    "Bread and pastries": [
      { de: "die Bäckerei", ru: "bakery / bread section", tr: "dee bek-uh-RY", icon: ShoppingBag },
      { de: "das Vollkornbrot", ru: "whole-grain bread", tr: "dahs FOL-korn-broht", icon: Package },
      { de: "das Brötchen", ru: "bread roll", tr: "dahs BRÖT-khyen", icon: Package },
      { de: "schneiden", ru: "to slice (in the machine)", tr: "SHNY-den", icon: CircleExclamationPoint },
      { de: "frisch gebacken", ru: "freshly baked", tr: "frish guh-BAHK-en", icon: Clock },
      { de: "die Zange benutzen", ru: "to use the tongs", tr: "dee TSAHNG-uh buh-NOOTS-en", icon: CircleExclamationPoint }
    ],
    "Checkout and payment": [
      { de: "die Kasse", ru: "checkout", tr: "dee KAHS-uh", icon: Scan },
      { de: "der Kassenbon", ru: "receipt", tr: "dair KAHS-en-bong", icon: MessageCircle },
      { de: "die Tüte", ru: "bag", tr: "dee TÜ-tuh", icon: ShoppingBag },
      { de: "mit Karte zahlen", ru: "to pay by card", tr: "mit KAR-tuh TSAH-len", icon: CreditCard },
      { de: "bar zahlen", ru: "to pay cash", tr: "bar TSAH-len", icon: Coins },
      { de: "das Pfand", ru: "bottle deposit", tr: "dahs pfahnt", icon: RefreshCcw },
      { de: "Sammeln Sie Punkte?", ru: "Do you collect points?", tr: "ZAHM-eln zee POONK-tuh?", icon: CreditCard }
    ]
  };
  var STORY_DATA = [
    {
      ru: "On Saturday morning I decided to go to a big supermarket. At the entrance I realized I didn't have a coin to unlock ",
      mix: [
        { text: "den Einkaufswagen", de: "the shopping cart" }
      ],
      ru_end: ". Luckily, I had a special token. I walked in and headed straight for the vegetables."
    },
    {
      ru: "The vegetable section was crowded. I wanted to buy tomatoes, but were they something you had to ",
      mix: [
        { text: "wiegen", de: "to weigh" }
      ],
      ru_end: "? I looked at the price and saw a sign that said “Preis pro Stück” (price per piece). So no scale needed."
    },
    {
      ru: "Then I spent a long time looking for lactose-free milk. I walked through three aisles and finally decided to ask an employee: ",
      mix: [
        { text: "Entschuldigung, wo finde ich Milch?", de: "Excuse me, where do I find milk?" }
      ],
      ru_end: "He politely pointed me to the fridges at the end of the store (das Kühlregal)."
    },
    {
      ru: "There was a line at the checkout. When it was my turn, the cashier asked: ",
      mix: [
        { text: "Haben Sie eine Kundenkarte?", de: "Do you have a loyalty card?" }
      ],
      ru_end: "I said no, paid by card and quickly started packing my groceries into my bag, because the next customer was already waiting."
    }
  ];
  var DIALOGS_DATA = {
    basic: {
      title: "Basic: at the checkout",
      lines: [
        { speaker: "Kassierer", de: "Hallo. Haben Sie eine Payback-Karte?", ru: "Hello. Do you have a Payback card?" },
        { speaker: "Anna", de: "Nein, habe ich nicht.", ru: "No, I don't." },
        { speaker: "Kassierer", de: "Brauchen Sie den Kassenbon?", ru: "Do you need the receipt?" },
        { speaker: "Anna", de: "Nein, danke. Das ist alles.", ru: "No, thank you. That's all." },
        { speaker: "Kassierer", de: "Das macht 12 Euro 50.", ru: "That's 12 euros 50." },
        { speaker: "Anna", de: "Ich zahle mit Karte, bitte.", ru: "I'll pay by card, please." }
      ]
    },
    standard: {
      title: "Standard: finding a product",
      lines: [
        { speaker: "Anna", de: "Entschuldigung, können Sie mir helfen?", ru: "Excuse me, can you help me?" },
        { speaker: "Mitarbeiter", de: "Ja, natürlich. Was suchen Sie?", ru: "Yes, of course. What are you looking for?" },
        { speaker: "Anna", de: "Wo finde ich Hefe? Ich möchte backen.", ru: "Where do I find yeast? I want to bake." },
        { speaker: "Mitarbeiter", de: "Frische Hefe ist im Kühlregal.", ru: "Fresh yeast is in the refrigerated section." },
        { speaker: "Anna", de: "Und Trockenhefe?", ru: "And dry yeast?" },
        { speaker: "Mitarbeiter", de: "Die ist im Gang 3, bei den Backzutaten.", ru: "That's in aisle 3, with the baking ingredients." },
        { speaker: "Anna", de: "Vielen Dank!", ru: "Thank you very much!" },
        { speaker: "Mitarbeiter", de: "Gerne.", ru: "You're welcome." }
      ]
    },
    advanced: {
      title: "Advanced: asking about quality",
      lines: [
        { speaker: "Anna", de: "Entschuldigung, sind diese Avocados essreif?", ru: "Excuse me, are these avocados ripe (ready to eat)?" },
        { speaker: "Mitarbeiter", de: "Moment, ich schaue mal. Ja, die sind weich.", ru: "One moment, let me check. Yes, they're soft." },
        { speaker: "Anna", de: "Super. Und woher kommen die Erdbeeren?", ru: "Great. And where are the strawberries from?" },
        { speaker: "Mitarbeiter", de: "Die sind regional, aus Deutschland.", ru: "They're regional, from Germany." },
        { speaker: "Anna", de: "Sind sie im Angebot heute?", ru: "Are they on sale today?" },
        { speaker: "Mitarbeiter", de: "Ja, 2 Euro pro Schale. Aber nur heute.", ru: "Yes, 2 euros a box. But only today." },
        { speaker: "Anna", de: "Gut, dann nehme ich zwei. Danke für die Info!", ru: "Good, then I'll take two. Thanks for the info!" },
        { speaker: "Mitarbeiter", de: "Kein Problem. Schönen Einkauf noch!", ru: "No problem. Enjoy your shopping!" }
      ]
    }
  };
  var QUIZ_DATA = [
    {
      question: "You want to take a cart, but it's chained up. What do you do?",
      options: ["Pull it hard.", "Insert a coin (1€ or 50ct) or a token.", "Ask a security guard.", "Use a card."],
      correct: 1,
      explanation: "Almost everywhere in Germany you pay a deposit (Pfand) for the cart. You insert a coin to release the chain."
    },
    {
      question: "The cashier asks: “Sammeln Sie Punkte?” What is this about?",
      options: ["Soccer.", "Loyalty points (Payback, DeutschlandCard).", "Stickers for kids.", "Trash."],
      correct: 1,
      explanation: "It's the standard question about a loyalty program. If you don't have a card, just say “Nein”."
    },
    {
      question: "What is a “Pfandautomat”?",
      options: ["An ATM.", "A machine that takes empty bottles.", "A snack machine.", "A coffee machine."],
      correct: 1,
      explanation: "In Germany you return plastic and glass bottles to special machines at the store entrance. You get a slip (Pfandbon) that you can cash in at the checkout."
    },
    {
      question: "You're at the checkout, and the cashier is scanning your items very fast. What should you do?",
      options: ["Stand there and watch.", "Put the items back in your cart as fast as you can.", "Pay slowly.", "Complain."],
      correct: 1,
      explanation: "German cashiers are famous for their speed. People quickly put the scanned items back in the cart and then pack them into bags at a separate counter behind the checkout."
    },
    {
      question: "What does “MHD” on a package mean?",
      options: ["The manufacturer's brand.", "Mindesthaltbarkeitsdatum (the best-before date).", "A dairy product.", "Made in Germany."],
      correct: 1,
      explanation: "MHD is the best-before date. Food is often still fine to eat after it, but the quality is no longer guaranteed."
    },
    {
      question: "How do you ask for a bag at the checkout?",
      options: ["Eine Tüte, bitte.", "Ein Paket, bitte.", "Tasche geben.", "Papier."],
      correct: 0,
      explanation: "A plastic or paper shopping bag is called “die Tüte”. A “Tasche” is more of a handbag or tote."
    }
  ];
  var SIM_SCENARIOS = [
    {
      id: 1,
      courierText: "Hallo. Haben Sie eine Payback-Karte?",
      options: [
        { text: "Nein, habe ich nicht.", correct: true },
        { text: "Ich möchte Payback.", correct: false },
        { text: "Was kostet das?", correct: false }
      ],
      successMsg: "Great! A clear answer, and the cashier moves right along.",
      failMsg: "The cashier got confused, or you started an unnecessary conversation at rush hour."
    },
    {
      id: 2,
      courierText: "Das macht 15,90 Euro. Bar oder mit Karte?",
      options: [
        { text: "Mit Karte, bitte.", correct: true },
        { text: "Ich habe kein Geld.", correct: false },
        { text: "Ja, bitte.", correct: false }
      ],
      successMsg: "Super! You've chosen how to pay.",
      failMsg: "An unclear answer. The cashier is waiting for you to explain."
    },
    {
      id: 3,
      courierText: "Brauchen Sie den Kassenbon?",
      options: [
        { text: "Nein, danke. Schönen Tag noch!", correct: true },
        { text: "Ja, Bonbon.", correct: false },
        { text: "Ich will Papier.", correct: false }
      ],
      successMsg: "Hooray! You ended the conversation politely.",
      failMsg: "A strange answer about candy (Bonbon) or paper."
    },
    {
      id: 4,
      courierText: "Entschuldigung, wir schließen gleich. Bitte zur Kasse kommen.",
      options: [
        { text: "Okay, ich komme sofort.", correct: true },
        { text: "Nein, ich kaufe noch.", correct: false },
        { text: "Warum?", correct: false }
      ],
      successMsg: "Correct. You don't argue right before closing time.",
      failMsg: "The staff is annoyed, the store is closing."
    }
  ];
  var pcmToWav = (value, sampleRate) => {
    const recordData = value;
    const sampleBits = 16;
    const dataLength = recordData.length * (sampleBits / 8);
    const buffer = new ArrayBuffer(44 + dataLength);
    const data = new DataView(buffer);
    const writeString = (view, offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset2 + i, string.charCodeAt(i));
      }
    };
    writeString(data, 0, "RIFF");
    data.setUint32(4, 36 + dataLength, true);
    writeString(data, 8, "WAVE");
    writeString(data, 12, "fmt ");
    data.setUint32(16, 16, true);
    data.setUint16(20, 1, true);
    data.setUint16(22, 1, true);
    data.setUint32(24, sampleRate, true);
    data.setUint32(28, sampleRate * (sampleBits / 8), true);
    data.setUint16(32, sampleBits / 8, true);
    data.setUint16(34, sampleBits, true);
    writeString(data, 36, "data");
    data.setUint32(40, dataLength, true);
    let offset = 44;
    for (let i = 0; i < recordData.length; i++, offset += 2) {
      const s = Math.max(-1, Math.min(1, recordData[i]));
      data.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
    }
    return new Blob([data], { type: "audio/wav" });
  };
  var base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var SpeakButton = ({ text, context = "", iconOnly = false }) => {
    const [loading, setLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const handleSpeak = async (e) => {
      e.stopPropagation();
      if (loading) return;
      setLoading(true);
      try {
        const prompt = `Say in German: ${text}`;
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: "Kore" }
                }
              }
            }
          })
        });
        if (!response.ok) throw new Error("API Error");
        const result = await response.json();
        const audioContent = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (audioContent) {
          const audioBuffer = base64ToArrayBuffer(audioContent);
          const pcmData = new Int16Array(audioBuffer);
          const floatData = new Float32Array(pcmData.length);
          for (let i = 0; i < pcmData.length; i++) {
            floatData[i] = pcmData[i] / 32768;
          }
          const wavBlob = pcmToWav(floatData, 24e3);
          const audioUrl = URL.createObjectURL(wavBlob);
          if (audioRef.current) {
            audioRef.current.src = audioUrl;
            audioRef.current.play();
          }
        }
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { ref: audioRef, className: "hidden" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: handleSpeak,
          disabled: loading,
          className: `transition-all active:scale-95 ${iconOnly ? "p-2 rounded-full hover:bg-purple-100" : "flex items-center gap-2"}`,
          children: [
            loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: `${iconOnly ? "w-5 h-5 text-purple-600" : "w-4 h-4 text-purple-500"}` }),
            !iconOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-purple-600", children: "Listen" })
          ]
        }
      )
    ] });
  };
  var VocabCard = ({ item }) => {
    const Icon2 = item.icon;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[24px] p-5 shadow-sm border border-purple-50/50 hover:shadow-md hover:scale-[1.02] transition-all duration-300 group cursor-pointer", onClick: (e) => {
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between mb-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-purple-50 rounded-2xl text-purple-600 group-hover:bg-purple-100 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: item.de, iconOnly: true })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-1 leading-tight", children: item.de }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-purple-400 font-mono mb-2 bg-purple-50/50 inline-block px-2 py-0.5 rounded-lg", children: item.tr }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm leading-snug", children: item.ru })
    ] });
  };
  var DialogLine = ({ line }) => {
    const isMe = line.speaker === "Anna";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col mb-6 ${isMe ? "items-end" : "items-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex items-end gap-2 max-w-[85%] ${isMe ? "flex-row-reverse" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${isMe ? "bg-purple-200 text-purple-700" : "bg-slate-200 text-slate-700"}`, children: line.speaker[0] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `p-4 rounded-2xl shadow-sm relative group transition-all ${isMe ? "bg-purple-600 text-white rounded-br-none" : "bg-white text-slate-800 rounded-bl-none border border-slate-100"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-3 mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-semibold text-lg leading-snug", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `${isMe ? "text-purple-200" : "text-slate-400"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: line.de, iconOnly: true }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${isMe ? "text-purple-200" : "text-slate-400"}`, children: line.ru })
          ]
        }
      )
    ] }) });
  };
  var VocabularySection = () => {
    const [activeGroup, setActiveGroup] = (0, import_react4.useState)(Object.keys(VOCABULARY_DATA)[0]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex overflow-x-auto pb-4 gap-2 no-scrollbar", children: Object.keys(VOCABULARY_DATA).map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveGroup(group),
          className: `px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-medium transition-all ${activeGroup === group ? "bg-slate-800 text-white shadow-lg shadow-slate-200" : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"}`,
          children: group
        },
        group
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY_DATA[activeGroup].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) })
    ] });
  };
  var SprachmixSection = () => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-2xl mx-auto bg-white/60 backdrop-blur-xl rounded-[32px] p-6 md:p-10 shadow-sm border border-white", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenIcon, {}) }),
        "At the supermarket"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-600", children: STORY_DATA.map((paragraph, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
        paragraph.ru,
        paragraph.mix.map((m, mIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex items-baseline mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative group cursor-pointer inline-block", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-purple-100 text-purple-700 font-semibold px-2 py-0.5 rounded-lg border-b-2 border-purple-200 hover:bg-purple-200 transition-colors flex items-center gap-1", children: [
            m.text,
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: m.text, iconOnly: true })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none", children: m.de })
        ] }) }, mIdx)),
        paragraph.ru_end
      ] }, idx)) })
    ] });
  };
  var DialogsSection = () => {
    const [level, setLevel] = (0, import_react4.useState)("basic");
    const currentDialog = DIALOGS_DATA[level];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-3xl mx-auto h-[600px] flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-2 mb-6", children: ["basic", "standard", "advanced"].map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setLevel(lvl),
          className: `flex-1 py-3 rounded-2xl text-sm font-bold transition-all ${level === lvl ? "bg-purple-600 text-white shadow-lg shadow-purple-200" : "bg-white text-slate-500 hover:bg-purple-50"}`,
          children: lvl === "basic" ? "Checkout" : lvl === "standard" ? "Finding things" : "Quality"
        },
        lvl
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 rounded-[32px] p-6 flex-1 overflow-y-auto border border-slate-100 custom-scrollbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-center text-slate-400 text-sm mb-6 font-medium uppercase tracking-wider", children: currentDialog.title }),
        currentDialog.lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogLine, { line }, idx))
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const handleSelect = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      setIsCorrect(idx === QUIZ_DATA[currentQ].correct);
    };
    const nextQ = () => {
      setSelected(null);
      setIsCorrect(null);
      setCurrentQ((prev) => (prev + 1) % QUIZ_DATA.length);
    };
    const question = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-fade-in max-w-xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-lg shadow-purple-500/5 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-2 bg-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "h-full bg-purple-500 transition-all duration-500 ease-out",
          style: { width: `${(currentQ + 1) / QUIZ_DATA.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-purple-500 font-bold text-sm tracking-wider", children: [
          "Question ",
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mt-2", children: question.question })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => handleSelect(idx),
          disabled: selected !== null,
          className: `w-full p-4 rounded-xl text-left font-medium transition-all duration-200 flex items-center justify-between ${selected === null ? "bg-slate-50 hover:bg-purple-50 text-slate-700" : selected === idx ? isCorrect ? "bg-green-100 text-green-800 border-2 border-green-200" : "bg-red-100 text-red-800 border-2 border-red-200" : idx === question.correct ? "bg-green-50 text-green-700" : "bg-slate-50 text-slate-400 opacity-50"}`,
          children: [
            opt,
            selected === idx && (isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 20, className: "text-green-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 20, className: "text-red-600" }))
          ]
        },
        idx
      )) }),
      selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-5 rounded-2xl animate-fade-in-up ${isCorrect ? "bg-green-50" : "bg-red-50"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: `font-bold mb-1 ${isCorrect ? "text-green-800" : "text-red-800"}`, children: isCorrect ? "Super!" : "Nicht ganz..." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 text-sm leading-relaxed", children: question.explanation }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: nextQ,
            className: "mt-4 bg-slate-900 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-slate-800 transition-colors w-full sm:w-auto",
            children: "Next"
          }
        )
      ] })
    ] }) });
  };
  var CallSimulator = () => {
    const [gameState, setGameState] = (0, import_react4.useState)("start");
    const [timer, setTimer] = (0, import_react4.useState)(10);
    const [activeScenario, setActiveScenario] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      let interval;
      if (gameState === "ringing" || gameState === "call") {
        interval = setInterval(() => {
          setTimer((t) => {
            if (t <= 0) {
              setGameState("fail");
              return 0;
            }
            return t - 1;
          });
        }, 1e3);
      }
      return () => clearInterval(interval);
    }, [gameState]);
    const startCall = () => {
      const randomIdx = Math.floor(Math.random() * SIM_SCENARIOS.length);
      setActiveScenario(SIM_SCENARIOS[randomIdx]);
      setGameState("call");
      setTimer(15);
    };
    const handleChoice = (isCorrect) => {
      if (isCorrect) setGameState("success");
      else setGameState("fail");
    };
    const reset = () => {
      setGameState("start");
      setTimer(10);
      setActiveScenario(null);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-xs mx-auto bg-slate-900 h-[600px] rounded-[40px] border-8 border-slate-800 shadow-2xl overflow-hidden relative text-white font-sans", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-20" }),
      gameState === "start" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-blue-600 to-indigo-900", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scan, { size: 64, className: "mb-6 text-white animate-bounce" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: "Checkout simulator" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 mb-8 text-sm", children: "You're standing in line. It's almost your turn to pay." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: startCall, className: "bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform", children: "Go to the checkout" })
      ] }),
      gameState === "call" && activeScenario && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-full flex flex-col p-6 bg-slate-800", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6 mt-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-2xl text-slate-900 font-bold", children: "€" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold", children: "Cashier" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-blue-400", children: [
              "Stress timer: 00:",
              timer < 10 ? `0${timer}` : timer
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-700/50 p-4 rounded-xl mb-6 border-l-4 border-yellow-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-lg italic", children: [
            '"',
            activeScenario.courierText,
            '"'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakButton, { text: activeScenario.courierText, iconOnly: true }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 mt-auto mb-8", children: activeScenario.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleChoice(opt.correct),
            className: "w-full bg-slate-700 hover:bg-slate-600 p-4 rounded-xl text-left text-sm transition-colors border border-slate-600 flex items-center gap-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-slate-400 shrink-0" }),
              opt.text
            ]
          },
          idx
        )) })
      ] }),
      (gameState === "success" || gameState === "fail") && activeScenario && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `h-full flex flex-col items-center justify-center p-6 text-center ${gameState === "success" ? "bg-green-600" : "bg-red-600"}`, children: [
        gameState === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 64, className: "mb-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 64, className: "mb-4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: gameState === "success" ? "Success!" : "Stress..." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/90 mb-8", children: gameState === "success" ? activeScenario.successMsg : activeScenario.failMsg }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: reset, className: "bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-full font-bold backdrop-blur", children: "Again" })
      ] })
    ] });
  };
  var BookOpenIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" })
  ] });
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [imgLoading, setImgLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{ prompt: "A cozy, bright Pixar-style illustration of a modern european supermarket interior, aisles with colorful fruits and vegetables, cute character shopping, soft lighting, 3d render, high quality" }],
              parameters: { sampleCount: 1 }
            })
          });
          if (!response.ok) throw new Error("Img Gen Failed");
          const result = await response.json();
          const base64Img = result.predictions?.[0]?.bytesBase64Encoded;
          if (base64Img) {
            setHeroImage(`data:image/png;base64,${base64Img}`);
          }
        } catch (e) {
          console.log("Image generation skipped/failed, using fallback");
        } finally {
          setImgLoading(false);
        }
      };
      generateHero();
    }, []);
    const TabButton = ({ id, label, icon: Icon2 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => setActiveTab(id),
        className: `flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${activeTab === id ? "bg-slate-900 text-white shadow-lg scale-105" : "text-slate-500 hover:bg-white/50 hover:text-slate-900"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden md:inline", children: label })
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#FDFCFD] text-slate-800 font-sans selection:bg-purple-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[280px] overflow-hidden rounded-b-[40px] shadow-sm mb-8 bg-slate-100", children: [
        imgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-r from-green-100 to-yellow-100 animate-pulse", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-green-600 font-medium", children: "Loading…" }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Supermarket Hero", className: "w-full h-full object-cover animate-fade-in" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-gradient-to-r from-green-200 to-emerald-200 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { size: 64, className: "text-white opacity-50" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-6 left-0 w-full text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-1 drop-shadow-sm", children: "Stellas Deutsch" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-green-600 font-medium tracking-wide uppercase text-sm", children: "Supermarket Edition" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "flex justify-center gap-2 mb-10 px-4 overflow-x-auto pb-2 no-scrollbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "vocab", label: "Vocabulary", icon: BookOpenIcon }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "story", label: "Story", icon: RefreshCcw }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "dialogs", label: "Dialogues", icon: MessageCircle }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "quiz", label: "Quiz", icon: CircleCheck }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { id: "sim", label: "Simulator", icon: Smartphone })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 pb-20 min-h-[500px]", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
        activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "sim" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallSimulator, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-8 text-slate-400 text-sm font-medium border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2025 - Stellas Deutsch" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in 0.3s ease-out forwards; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #e2e8f0; border-radius: 20px; }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
