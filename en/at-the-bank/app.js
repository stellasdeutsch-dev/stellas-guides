/* at-the-bank */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/banknote.mjs
  var __iconData2 = {
    name: "banknote",
    size: 24,
    node: [
      ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
      ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
    ]
  };
  __iconData2.node;
  var Banknote = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var BookOpen = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain.mjs
  var __iconData4 = {
    name: "brain",
    size: 24,
    node: [
      ["path", { d: "M12 18V5", key: "adv99a" }],
      ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
      ["path", { d: "M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294", key: "8yzyd4" }],
      ["path", { d: "M17.996 5.125a4 4 0 0 1 2.526 5.77", key: "s06k2q" }],
      ["path", { d: "M18 18a4 4 0 0 0 2-7.465", key: "152b8r" }],
      ["path", { d: "M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517", key: "1nnhda" }],
      ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
      ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }]
    ]
  };
  __iconData4.node;
  var Brain = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
  var __iconData5 = {
    name: "chevron-left",
    size: 24,
    node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
  };
  __iconData5.node;
  var ChevronLeft = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData6 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData6.node;
  var ChevronRight = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData7 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData7.node;
  var CircleCheckBig = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData8 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData8.node;
  var CircleX = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData9 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData9.node;
  var Coins = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData10 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData10.node;
  var CreditCard = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var Headphones = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/landmark.mjs
  var __iconData12 = {
    name: "landmark",
    size: 24,
    node: [
      ["path", { d: "M10 18v-7", key: "wt116b" }],
      [
        "path",
        {
          d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
          key: "yxxwt6"
        }
      ],
      ["path", { d: "M14 18v-7", key: "vav6t3" }],
      ["path", { d: "M18 18v-7", key: "aexdmj" }],
      ["path", { d: "M3 22h18", key: "8prr45" }],
      ["path", { d: "M6 18v-7", key: "1ivflk" }]
    ]
  };
  __iconData12.node;
  var Landmark = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var MessageCircle = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData14 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData14.node;
  var RefreshCw = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Volume2 = createLucideIcon(__iconData15);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var VOCABULARY = {
    words: [
      { de: "das Konto", ru: "account", tr: "dahs KON-toh" },
      { de: "die Bank", ru: "bank", tr: "dee BAHNK" },
      { de: "der Geldautomat", ru: "ATM", tr: "dair GELT-ow-toh-maht" },
      { de: "abheben", ru: "to withdraw (money)", tr: "AHP-hay-ben" },
      { de: "einzahlen", ru: "to deposit (money)", tr: "EYEN-tsah-len" },
      { de: "überweisen", ru: "to transfer", tr: "ü-bah-VY-zen" },
      { de: "die Währung", ru: "currency", tr: "dee VEH-roong" },
      { de: "der Wechselkurs", ru: "exchange rate", tr: "dair VEK-sel-koors" },
      { de: "die Zinsen", ru: "interest", tr: "dee TSIN-zen" },
      { de: "der Kredit", ru: "loan", tr: "dair kray-DEET" },
      { de: "die Gebühr", ru: "fee", tr: "dee guh-BÜ-ah" },
      { de: "die Schulden", ru: "debts", tr: "dee SHOOL-den" },
      { de: "der Angestellte", ru: "employee", tr: "dair AHN-guh-shtel-tuh" },
      { de: "unterschreiben", ru: "to sign", tr: "oon-tah-SHRY-ben" },
      { de: "der Ausweis", ru: "ID card", tr: "dair OWS-vice" },
      { de: "sparen", ru: "to save (money)", tr: "SHPAH-ren" },
      { de: "die Karte sperren", ru: "to block the card", tr: "dee KAR-tuh SHPAIR-en" },
      { de: "das Bargeld", ru: "cash", tr: "dahs BAR-gelt" },
      { de: "der Betrag", ru: "amount", tr: "dair buh-TRAHK" },
      { de: "gültig", ru: "valid", tr: "GÜL-tikh" }
    ],
    phrases: [
      { de: "Ich möchte ein Konto eröffnen.", ru: "I'd like to open an account.", tr: "ikh MÖKH-tuh eyen KON-toh air-ÖF-nen" },
      { de: "Wie hoch sind die Gebühren?", ru: "How high are the fees?", tr: "vee HOHKH zint dee guh-BÜ-ren?" },
      { de: "Ich habe meine Karte verloren.", ru: "I've lost my card.", tr: "ikh HAH-buh MY-nuh KAR-tuh fair-LOR-en" },
      { de: "Bitte geben Sie Ihre PIN ein.", ru: "Please enter your PIN.", tr: "BI-tuh GAY-ben zee EE-ruh PIN eyen" },
      { de: "Ich möchte Geld wechseln.", ru: "I'd like to exchange some money.", tr: "ikh MÖKH-tuh GELT VEK-seln" },
      { de: "Kann ich mit Karte zahlen?", ru: "Can I pay by card?", tr: "kahn ikh mit KAR-tuh TSAH-len?" },
      { de: "Der Automat hat meine Karte geschluckt.", ru: "The machine swallowed my card.", tr: "dair ow-toh-MAHT haht MY-nuh KAR-tuh guh-SHLOOKT" },
      { de: "Ich brauche einen Kontoauszug.", ru: "I need a bank statement.", tr: "ikh BROW-khuh EYE-nen KON-toh-ows-tsook" },
      { de: "Das Konto ist überzogen.", ru: "The account is overdrawn.", tr: "dahs KON-toh ist ü-bah-TSOH-ghen" },
      { de: "Haben Sie Ihren Ausweis dabei?", ru: "Do you have your ID with you?", tr: "HAH-ben zee EE-ren OWS-vice dah-BY?" },
      { de: "Ich möchte 100 Euro abheben.", ru: "I'd like to withdraw 100 euros.", tr: "ikh MÖKH-tuh HOON-daht OY-roh AHP-hay-ben" },
      { de: "Überweisen Sie bitte den Betrag.", ru: "Please transfer the amount.", tr: "ü-bah-VY-zen zee BI-tuh dayn buh-TRAHK" },
      { de: "Wie ist der aktuelle Wechselkurs?", ru: "What's the current exchange rate?", tr: "vee ist dair ahk-too-EL-uh VEK-sel-koors?" },
      { de: "Können Sie mir helfen?", ru: "Can you help me?", tr: "KÖ-nen zee meer HEL-fen?" },
      { de: "Unterschreiben Sie hier, bitte.", ru: "Sign here, please.", tr: "oon-tah-SHRY-ben zee heer, BI-tuh." }
    ]
  };
  var SPRACHMIX_STORY = [
    {
      text: [
        "Yesterday morning I urgently needed to ",
        { de: "Geld abheben", ru: "withdraw money" },
        ". I went up to ",
        { de: "dem Geldautomaten", ru: "the ATM" },
        ", the one on the corner. I put in my ",
        { de: "Bankkarte", ru: "bank card" },
        " and entered ",
        { de: "die Geheimzahl", ru: "the PIN code" },
        "."
      ]
    },
    {
      text: [
        "Unfortunately, a message popped up on the screen: '",
        { de: "Ihre Karte ist gesperrt", ru: "Your card is blocked" },
        "'. I was in shock! I went straight to ",
        { de: "die Bankfiliale", ru: "the bank branch" },
        ". It was crowded, and I had to wait a little until ",
        { de: "ein Angestellter", ru: "employee" },
        " was free."
      ]
    },
    {
      text: [
        "When it was my turn, I said: '",
        { de: "Entschuldigung, es gibt ein Problem", ru: "Excuse me, there's a problem" },
        "'. He asked for my ",
        { de: "Personalausweis", ru: "ID card" },
        " and checked my details on the computer. It turned out I'd entered the code wrong three times."
      ]
    },
    {
      text: [
        "He smiled and said: 'Don't worry, we can ",
        { de: "die Karte entsperren", ru: "unblock the card" },
        "'. Five minutes later everything worked. I was so happy that I decided to ",
        { de: "Geld einzahlen", ru: "deposit money" },
        " right away into my ",
        { de: "Sparkonto", ru: "savings account" },
        ", so I'd never have to worry again."
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Basic (Einfach)",
      title: "At the ATM",
      lines: [
        { speaker: "Tourist", de: "Entschuldigung, wo ist hier ein Geldautomat?", ru: "Excuse me, where is there an ATM here?" },
        { speaker: "Passant", de: "Da vorne, neben der Post.", ru: "Over there, next to the post office." },
        { speaker: "Tourist", de: "Nimmt der Automat auch ausländische Karten?", ru: "Does the machine take foreign cards too?" },
        { speaker: "Passant", de: "Ja, Visa und Mastercard funktionieren.", ru: "Yes, Visa and Mastercard work." },
        { speaker: "Tourist", de: "Vielen Dank!", ru: "Thank you very much!" }
      ]
    },
    {
      level: "Medium (Mittel)",
      title: "Opening an account",
      lines: [
        { speaker: "Kunde", de: "Guten Tag. Ich möchte ein Girokonto eröffnen.", ru: "Hello. I'd like to open a checking account." },
        { speaker: "Bankangestellter", de: "Gerne. Haben Sie Ihren Ausweis und eine Meldebescheinigung dabei?", ru: "Of course. Do you have your ID and your proof of address registration with you?" },
        { speaker: "Kunde", de: "Ja, hier sind meine Unterlagen.", ru: "Yes, here are my documents." },
        { speaker: "Bankangestellter", de: "Möchten Sie auch Online-Banking nutzen?", ru: "Would you like to use online banking too?" },
        { speaker: "Kunde", de: "Ja, unbedingt. Ist das kostenlos?", ru: "Yes, definitely. Is it free?" },
        { speaker: "Bankangestellter", de: "Ja, wenn monatlich Gehalt eingeht.", ru: "Yes, if a salary comes in every month." }
      ]
    },
    {
      level: "Hard (Schwer)",
      title: "A problem with a transfer",
      lines: [
        { speaker: "Kunde", de: "Guten Tag. Ich habe gestern eine Überweisung getätigt, aber das Geld ist zurückgekommen.", ru: "Hello. I made a transfer yesterday, but the money came back." },
        { speaker: "Berater", de: "Lassen Sie mich das im System prüfen. Wie ist Ihre Kontonummer?", ru: "Let me check that in the system. What's your account number?" },
        { speaker: "Kunde", de: "Meine IBAN ist DE45...", ru: "My IBAN is DE45..." },
        { speaker: "Berater", de: "Ich sehe das Problem. Die IBAN des Empfängers war falsch. Es fehlte eine Ziffer.", ru: "I see the problem. The recipient's IBAN was wrong. One digit was missing." },
        { speaker: "Kunde", de: "Ach so! Muss ich die Gebühr für die Rücküberweisung bezahlen?", ru: "Oh, I see! Do I have to pay the fee for the returned transfer?" },
        { speaker: "Berater", de: "Ausnahmsweise erstatten wir Ihnen die Gebühr. Bitte füllen Sie das Formular neu aus.", ru: "As an exception, we'll refund you the fee. Please fill out the form again." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you say 'I'd like to open an account'?",
      options: [
        "Ich möchte ein Konto schließen.",
        "Ich möchte ein Konto eröffnen.",
        "Ich möchte einen Geldautomaten kaufen."
      ],
      correct: 1,
      explanation: "'Eröffnen' is used for opening accounts, exhibitions or stores. 'Schließen' means to close."
    },
    {
      question: "Which verb do you use for 'withdrawing money'?",
      options: [
        "abheben",
        "aufheben",
        "überweisen"
      ],
      correct: 0,
      explanation: "'Abheben' (separable prefix ab-) means to withdraw money from an account. 'Überweisen' means to transfer."
    },
    {
      question: "Pick the right article: ___ Kredit (masc.)",
      options: [
        "die",
        "das",
        "der"
      ],
      correct: 2,
      explanation: "The word Kredit is masculine in German (der Kredit)."
    },
    {
      question: "What are 'Zinsen'?",
      options: [
        "Debts",
        "Interest",
        "Coins"
      ],
      correct: 1,
      explanation: "'Die Zinsen' (pl.) is bank interest (on a loan or on savings)."
    },
    {
      question: "Where are we if we're talking to a 'Bankangestellter'?",
      options: [
        "Im Supermarkt",
        "In der Bank",
        "In der Apotheke"
      ],
      correct: 1,
      explanation: "Der Bankangestellte is a bank employee. So we're In der Bank (at the bank)."
    },
    {
      question: "Which preposition do you need: Ich gehe ___ Bank.",
      options: [
        "zur",
        "nach",
        "in"
      ],
      correct: 0,
      explanation: "The set phrase is 'zur Bank gehen' (to go to the bank). 'In die Bank' is possible too."
    }
  ];
  function pcmToWav(pcmData, sampleRate = 24e3) {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.byteLength;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(view, 36, "data");
    view.setUint32(40, dataSize, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return buffer;
  }
  function writeString(view, offset, string) {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  }
  var Spinner = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600" });
  var TabButton = ({ active, onClick, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `flex items-center space-x-2 px-5 py-3 rounded-full transition-all duration-300 transform active:scale-95 ${active ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" : "bg-white/50 text-slate-600 hover:bg-white/80 hover:text-blue-600"}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-sm md:text-base", children: label })
      ]
    }
  );
  var WordCard = ({ item, playAudio, isLoadingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      onClick: () => playAudio(item.de),
      className: "group bg-white/70 backdrop-blur-md rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer border border-white/50 relative overflow-hidden",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 right-2 text-blue-400 transition-opacity", children: isLoadingAudio === item.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20, className: "opacity-0 group-hover:opacity-100" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-800 text-lg", children: item.de }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-blue-600 font-mono text-sm mt-1 bg-blue-50/50 inline-block px-2 py-0.5 rounded-md", children: [
          "[",
          item.tr,
          "]"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-500 mt-2 text-sm border-t border-slate-100 pt-2", children: item.ru })
      ]
    }
  );
  var AtmSimulator = ({ playAudio }) => {
    const [screen, setScreen] = (0, import_react4.useState)("WELCOME");
    const [pin, setPin] = (0, import_react4.useState)("");
    const [message, setMessage] = (0, import_react4.useState)("");
    const [cashTaken, setCashTaken] = (0, import_react4.useState)(false);
    const [cardInserted, setCardInserted] = (0, import_react4.useState)(false);
    const handlePinClick = (num) => {
      if (screen === "PIN" && pin.length < 4) {
        setPin((prev) => prev + num);
        playAudio(num.toString());
      }
    };
    const handleClear = () => {
      if (screen === "PIN") setPin("");
    };
    const handleEnter = () => {
      if (screen === "PIN") {
        if (pin === "1234") {
          setScreen("MENU");
          playAudio("Willkommen. Bitte wählen Sie eine Funktion.");
        } else {
          setMessage("Falsche PIN");
          setPin("");
        }
      }
    };
    const handleCancel = () => {
      setScreen("WELCOME");
      setCardInserted(false);
      setPin("");
    };
    const insertCard = () => {
      setCardInserted(true);
      playAudio("Bitte geben Sie Ihre Geheimzahl ein");
      setTimeout(() => setScreen("PIN"), 1e3);
    };
    const takeCash = () => {
      setCashTaken(true);
      playAudio("Auf Wiedersehen");
      setTimeout(() => {
        setScreen("WELCOME");
        setCardInserted(false);
        setCashTaken(false);
      }, 2e3);
    };
    const ScreenContent = () => {
      switch (screen) {
        case "WELCOME":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-full animate-fade-in bg-gradient-to-b from-blue-900 to-blue-800 text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 border border-white/20", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { size: 32 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold tracking-widest mb-1", children: "STELLAS BANK" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-200 text-sm font-mono mb-8", children: "24-Stunden-Service" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-950/50 px-6 py-2 rounded-lg border border-blue-500/30 animate-pulse", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-mono uppercase", children: "Bitte Karte einführen" }) })
          ] });
        case "PIN":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-full animate-fade-in bg-blue-900 text-white font-mono", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 text-lg", children: "BITTE GEHEIMZAHL EINGEBEN" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-4 mb-4", children: [...Array(4)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-8 h-8 flex items-center justify-center border-2 border-white/30 rounded ${i < pin.length ? "bg-white text-blue-900 font-bold" : "bg-transparent"}`, children: i < pin.length ? "*" : "" }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-red-400 h-6 text-sm", children: message }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-300 text-xs mt-4", children: "Bestätigen Sie mit [O]" })
          ] });
        case "MENU":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col h-full bg-blue-900 text-white font-mono relative p-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center border-b border-blue-700 pb-2 mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold", children: "HAUPTMENÜ" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute left-0 top-16 w-1/2 pl-2 space-y-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 20, className: "text-white" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-800 px-2 py-1 rounded text-sm w-full", children: "Geld abheben" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 opacity-50", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 20, className: "text-white" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-800 px-2 py-1 rounded text-sm w-full", children: "Kontostand" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute right-0 top-16 w-1/2 pr-2 space-y-8 flex flex-col items-end", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 justify-end opacity-50", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-800 px-2 py-1 rounded text-sm w-full text-right", children: "Handy laden" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20, className: "text-white" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 justify-end", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-blue-800 px-2 py-1 rounded text-sm w-full text-right", children: "Abbrechen" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20, className: "text-white" })
              ] })
            ] })
          ] });
        case "AMOUNT":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col h-full bg-blue-900 text-white font-mono relative p-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center border-b border-blue-700 pb-2 mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold", children: "BETRAG WÄHLEN" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-2 gap-x-12 gap-y-6 mt-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 16 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: "20 €" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1 justify-end", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: "50 €" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 16 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: "100 €" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-1 justify-end", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: "200 €" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-4 right-2 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm", children: "Abbrechen" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
            ] })
          ] });
        case "PROCESSING":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-full bg-blue-900 text-white font-mono gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 48, className: "animate-spin text-yellow-400" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg animate-pulse", children: "BITTE WARTEN..." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-blue-300", children: "Vorgang wird bearbeitet" })
          ] });
        case "FINISH":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-full bg-blue-900 text-white font-mono gap-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-green-400 mb-2", children: "FERTIG!" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Bitte entnehmen Sie Ihr Geld." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 32, className: "rotate-90 text-yellow-400 animate-bounce" })
          ] });
        default:
          return null;
      }
    };
    const SideBtn = ({ onClick, disabled }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick,
        disabled,
        className: `w-10 h-8 md:w-12 md:h-10 bg-gradient-to-b from-gray-300 to-gray-400 border-b-4 border-gray-500 rounded-md active:border-b-0 active:translate-y-1 transition-all shadow-md flex items-center justify-center ${disabled ? "cursor-default opacity-50" : "hover:bg-gray-200 cursor-pointer"}`,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-4 h-1 bg-gray-600 rounded-full" })
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center p-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-200 p-4 md:p-8 rounded-[40px] shadow-2xl border-4 border-gray-300 max-w-2xl w-full relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6 border-b-2 border-gray-300 pb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 text-blue-900 font-black tracking-tighter text-2xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "fill-blue-900" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
            "STELLAS",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-light", children: "BANK" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3 h-3 rounded-full bg-red-900/20" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 md:gap-4 mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col justify-center gap-6 md:gap-8 py-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { onClick: () => {
            if (screen === "MENU") {
              setScreen("AMOUNT");
              playAudio("Betrag wählen");
            } else if (screen === "AMOUNT") {
              setScreen("PROCESSING");
              playAudio("20 Euro");
              setTimeout(() => setScreen("FINISH"), 2500);
            }
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { disabled: screen !== "AMOUNT", onClick: () => {
            if (screen === "AMOUNT") {
              setScreen("PROCESSING");
              playAudio("100 Euro");
              setTimeout(() => setScreen("FINISH"), 2500);
            }
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { disabled: true }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { disabled: true })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 bg-gray-800 rounded-xl p-3 md:p-4 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] border-b-2 border-white/10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-900 w-full h-64 md:h-80 rounded shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] overflow-hidden relative border border-gray-700", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 pointer-events-none bg-[length:100%_2px,3px_100%]" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenContent, {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col justify-center gap-6 md:gap-8 py-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { onClick: () => {
            if (screen === "AMOUNT") {
              setScreen("PROCESSING");
              playAudio("50 Euro");
              setTimeout(() => setScreen("FINISH"), 2500);
            }
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { onClick: () => {
            if (screen === "MENU") handleCancel();
            else if (screen === "AMOUNT") {
              setScreen("PROCESSING");
              playAudio("200 Euro");
              setTimeout(() => setScreen("FINISH"), 2500);
            }
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { disabled: true }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideBtn, { onClick: handleCancel })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8 items-start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-gray-300 p-4 rounded-xl shadow-[inset_0_2px_5px_rgba(0,0,0,0.1)] border border-gray-400", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-4 gap-2", children: [
          [1, 2, 3].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handlePinClick(n), className: "col-span-1 aspect-square bg-gray-100 rounded shadow-sm border-b-2 border-gray-300 hover:bg-white font-mono font-bold text-gray-700 active:border-b-0 active:mt-0.5", children: n }, n)),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: handleClear, className: "col-span-1 bg-yellow-500 rounded shadow-sm border-b-4 border-yellow-700 hover:bg-yellow-400 font-bold text-white text-xs uppercase active:border-b-0 active:mt-1", children: "Korr" }),
          [4, 5, 6].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handlePinClick(n), className: "col-span-1 aspect-square bg-gray-100 rounded shadow-sm border-b-2 border-gray-300 hover:bg-white font-mono font-bold text-gray-700 active:border-b-0 active:mt-0.5", children: n }, n)),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: handleCancel, className: "col-span-1 bg-red-600 rounded shadow-sm border-b-4 border-red-800 hover:bg-red-500 font-bold text-white text-xs uppercase active:border-b-0 active:mt-1", children: "Abb" }),
          [7, 8, 9].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handlePinClick(n), className: "col-span-1 aspect-square bg-gray-100 rounded shadow-sm border-b-2 border-gray-300 hover:bg-white font-mono font-bold text-gray-700 active:border-b-0 active:mt-0.5", children: n }, n)),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: handleEnter, className: "col-span-1 row-span-2 bg-green-600 rounded shadow-sm border-b-4 border-green-800 hover:bg-green-500 font-bold text-white text-xs uppercase flex items-center justify-center active:border-b-0 active:mt-1", children: "Best" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "col-span-1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handlePinClick(0), className: "col-span-1 aspect-square bg-gray-100 rounded shadow-sm border-b-2 border-gray-300 hover:bg-white font-mono font-bold text-gray-700 active:border-b-0 active:mt-0.5", children: "0" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "col-span-1" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-6 justify-center h-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-32 bg-black rounded-full mx-auto relative z-10 shadow-[0_1px_2px_rgba(255,255,255,0.5)] border-b border-gray-700" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-8 bg-green-500/20 rounded blur-md animate-pulse" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-xs font-bold text-gray-500 mt-2 uppercase tracking-widest", children: "Karte" }),
            !cardInserted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: insertCard,
                className: "absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white p-2 rounded shadow-lg hover:translate-y-2 transition-transform z-20 flex items-center gap-2 text-sm",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { size: 16 }),
                  " Insert card"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative mt-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-48 bg-gray-800 rounded mx-auto relative z-10 shadow-inner flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-1 bg-black opacity-50" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-48 h-6 bg-gray-900 rounded opacity-20 transform translate-y-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-xs font-bold text-gray-500 mt-2 uppercase tracking-widest", children: "Ausgabe" }),
            screen === "FINISH" && !cashTaken && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: takeCash,
                className: "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 bg-green-100 border border-green-300 text-green-800 px-4 py-2 shadow-lg z-20 animate-bounce cursor-pointer",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 font-bold font-mono", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { size: 20 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GELD NEHMEN" })
                ] })
              }
            )
          ] })
        ] })
      ] })
    ] }) });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingImage, setLoadingImage] = (0, import_react4.useState)(false);
    const [loadingAudio, setLoadingAudio] = (0, import_react4.useState)(null);
    const [quizAnswers, setQuizAnswers] = (0, import_react4.useState)({});
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)({});
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setLoadingImage(true);
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "Pixar style surrealism, a cute friendly robot working as a bank teller in a futuristic clean white and blue bank, soft lighting, 3d render, high quality" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions && data.predictions[0]) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setLoadingImage(false);
        }
      };
      generateHero();
    }, []);
    const playTTS = async (text) => {
      if (loadingAudio) return;
      setLoadingAudio(text);
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `Say in German: ${text}` }] }],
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
        const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inlineData) {
          const binaryString = atob(inlineData.data);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBuffer = pcmToWav(bytes.buffer);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          audio.play();
        }
      } catch (e) {
        console.error("TTS failed", e);
      } finally {
        setLoadingAudio(null);
      }
    };
    const handleQuizAnswer = (qIndex, optionIndex) => {
      setQuizAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
      setShowExplanation((prev) => ({ ...prev, [qIndex]: true }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans text-slate-800 pb-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto pt-6 px-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "flex flex-col md:flex-row items-center justify-between mb-8 bg-white/70 backdrop-blur-xl p-6 rounded-[32px] shadow-lg border border-white/50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-4 md:mb-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-500/30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { size: 32 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-2xl font-bold tracking-tight text-slate-900", children: "Auf der Bank" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: "Interactive course A0-A2" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full border border-blue-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { size: 14, className: "mt-0.5" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "STELLAS DEUTSCH" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative w-full h-64 md:h-80 bg-slate-200 rounded-[32px] overflow-hidden shadow-xl mb-8 group", children: loadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex items-center justify-center text-slate-400 gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "animate-spin" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading…" })
        ] }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Bank Scene", className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white font-medium text-lg md:text-xl drop-shadow-md", children: "Learn vocabulary in context" }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-blue-100 flex items-center justify-center text-blue-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { size: 64 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-2 mb-8 sticky top-4 z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-2 rounded-full shadow-lg border border-white/50 flex flex-wrap justify-center gap-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "vocab", onClick: () => setActiveTab("vocab"), icon: BookOpen, label: "Vocabulary" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "mix", onClick: () => setActiveTab("mix"), icon: MessageCircle, label: "Story" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "dialogs", onClick: () => setActiveTab("dialogs"), icon: Headphones, label: "Dialogues" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "quiz", onClick: () => setActiveTab("quiz"), icon: Brain, label: "Quiz" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "game", onClick: () => setActiveTab("game"), icon: CreditCard, label: "Trainer" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "animate-fade-in-up", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold mb-4 pl-4 text-slate-700 border-l-4 border-blue-500", children: "Wortschatz (Words)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4", children: VOCABULARY.words.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordCard, { item: w, playAudio: playTTS, isLoadingAudio: loadingAudio }, i)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold mb-4 pl-4 text-slate-700 border-l-4 border-purple-500", children: "Nützliche Sätze (Phrases)" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.phrases.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  onClick: () => playTTS(p.de),
                  className: "bg-white/70 backdrop-blur-md rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer border border-white/50 group",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold text-slate-800 text-lg group-hover:text-blue-600 transition-colors", children: p.de }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-slate-300 group-hover:text-blue-500" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-purple-600 text-sm font-mono mt-1 mb-2", children: [
                      "[",
                      p.tr,
                      "]"
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: p.ru })
                  ]
                },
                i
              )) })
            ] })
          ] }),
          activeTab === "mix" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-2xl rounded-[32px] p-8 shadow-xl border border-white/60", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-blue-500" }),
              "Story: Der Bankbesuch"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-600", children: SPRACHMIX_STORY.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.text.map((part, tIdx) => {
              if (typeof part === "string") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, tIdx);
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: () => playTTS(part.de),
                  className: "inline-flex items-center mx-1 px-2 py-0.5 rounded-lg bg-blue-100 text-blue-700 font-semibold hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-sm border border-blue-200",
                  children: [
                    part.de,
                    loadingAudio === part.de && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-1 animate-spin text-[10px]", children: "⌛" })
                  ]
                },
                tIdx
              );
            }) }, pIdx)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-8 text-sm text-slate-400 text-center italic", children: "Tap the blue words to hear the German pronunciation." })
          ] }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md rounded-[32px] overflow-hidden shadow-lg border border-white/60", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 ${idx === 0 ? "bg-green-100" : idx === 1 ? "bg-blue-100" : "bg-orange-100"} flex justify-between items-center`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800 text-lg", children: dialog.title }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold uppercase tracking-wider px-2 py-1 bg-white/50 rounded-lg", children: dialog.level })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-4", children: dialog.lines.map((line, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-[40px] h-[40px] rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-xs", children: line.speaker.substring(0, 2).toUpperCase() }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "div",
                {
                  className: `p-3 rounded-2xl rounded-tl-none w-full transition-all border cursor-pointer select-none
                               ${loadingAudio === line.de ? "bg-blue-50 border-blue-300 shadow-md" : "bg-slate-50 border-slate-100 hover:bg-white hover:border-blue-200 hover:shadow-sm"}
                             `,
                  onClick: () => playTTS(line.de),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `font-medium transition-colors ${loadingAudio === line.de ? "text-blue-700" : "text-slate-800"}`, children: line.de }),
                      loadingAudio === line.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-slate-400" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 text-sm mt-1 border-t border-slate-200/50 pt-1", children: line.ru })
                  ]
                }
              )
            ] }) }, lIdx)) })
          ] }, idx)) }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-6 md:grid-cols-2", children: QUIZ_DATA.map((q, idx) => {
            const isAnswered = quizAnswers[idx] !== void 0;
            const isCorrect = quizAnswers[idx] === q.correct;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-white/60 flex flex-col h-full", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "font-bold text-lg mb-4 text-slate-800", children: [
                idx + 1,
                ". ",
                q.question
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2 flex-grow", children: q.options.map((opt, oIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  disabled: isAnswered,
                  onClick: () => handleQuizAnswer(idx, oIdx),
                  className: `w-full text-left px-4 py-3 rounded-xl border transition-all ${isAnswered ? oIdx === q.correct ? "bg-green-100 border-green-300 text-green-800" : oIdx === quizAnswers[idx] ? "bg-red-100 border-red-300 text-red-800" : "bg-slate-50 border-slate-100 opacity-50" : "bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50"}`,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                    isAnswered && oIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 18, className: "text-green-600" }),
                    isAnswered && oIdx === quizAnswers[idx] && oIdx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 18, className: "text-red-600" })
                  ] })
                },
                oIdx
              )) }),
              showExplanation[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-4 p-3 rounded-xl text-sm ${isCorrect ? "bg-green-50 text-green-800" : "bg-blue-50 text-blue-800"} animate-fade-in`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold", children: "Explanation:" }),
                " ",
                q.explanation
              ] })
            ] }, idx);
          }) }),
          activeTab === "game" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-fade-in-up", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 flex items-center justify-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "text-blue-500" }),
                "Geldautomat-Simulator"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-500", children: [
                "Feel like you're in Germany. Your PIN: ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono font-bold text-slate-800 bg-slate-200 px-2 rounded", children: "1234" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtmSimulator, { playAudio: playTTS })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-16 text-center pb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/40 text-slate-400 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2025 Stellas Deutsch" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeIn 0.7s ease-out forwards;
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .animate-bounce-in {
          animation: bounceIn 0.8s cubic-bezier(0.215, 0.610, 0.355, 1.000);
        }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
