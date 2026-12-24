/* opening-an-account */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right-left.mjs
  var __iconData = {
    name: "arrow-right-left",
    size: 24,
    node: [
      ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
      ["path", { d: "M20 7H4", key: "zbl0bi" }],
      ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
      ["path", { d: "M4 17h16", key: "g4d7ey" }]
    ]
  };
  __iconData.node;
  var ArrowRightLeft = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData2 = {
    name: "award",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
          key: "1yiouv"
        }
      ],
      ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
    ]
  };
  __iconData2.node;
  var Award = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/banknote.mjs
  var __iconData3 = {
    name: "banknote",
    size: 24,
    node: [
      ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
      ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
    ]
  };
  __iconData3.node;
  var Banknote = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var BookOpen = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData5 = {
    name: "brain-circuit",
    size: 24,
    node: [
      ["path", { d: "M12 13h4", key: "1ku699" }],
      ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1", key: "105ag5" }],
      ["path", { d: "M12 8h8", key: "1lhi5i" }],
      ["path", { d: "M12 9a4.17 4.17 0 0 1-3 4", key: "yn8q3b" }],
      ["path", { d: "M16 8V5a2 2 0 0 1 2-2", key: "u6izg6" }],
      ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
      ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }],
      ["path", { d: "M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518", key: "153aqy" }],
      ["circle", { cx: "16", cy: "13", r: ".5", fill: "currentColor", key: "171pis" }],
      ["circle", { cx: "18", cy: "3", r: ".5", fill: "currentColor", key: "18rz9o" }],
      ["circle", { cx: "20", cy: "21", r: ".5", fill: "currentColor", key: "bowvmt" }],
      ["circle", { cx: "20", cy: "8", r: ".5", fill: "currentColor", key: "1hyp5r" }]
    ]
  };
  __iconData5.node;
  var BrainCircuit = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData6 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData6.node;
  var CircleCheck = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData7 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData7.node;
  var CircleX = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData8 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData8.node;
  var Coins = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData9 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData9.node;
  var CreditCard = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData10 = {
    name: "file-text",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
          key: "1oefj6"
        }
      ],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
      ["path", { d: "M10 9H8", key: "b1mrlr" }],
      ["path", { d: "M16 13H8", key: "t4e002" }],
      ["path", { d: "M16 17H8", key: "z1uh3a" }]
    ]
  };
  __iconData10.node;
  var FileText = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData11 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData11.node;
  var Globe = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lock.mjs
  var __iconData13 = {
    name: "lock",
    size: 24,
    node: [
      ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
      ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
    ]
  };
  __iconData13.node;
  var Lock = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var MessageCircle = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-ccw.mjs
  var __iconData15 = {
    name: "refresh-ccw",
    size: 24,
    node: [
      ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
      ["path", { d: "M16 16h5v5", key: "ccwih5" }]
    ]
  };
  __iconData15.node;
  var RefreshCcw = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData16 = {
    name: "shield-check",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ],
      ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
    ]
  };
  __iconData16.node;
  var ShieldCheck = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Sparkles = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-check.mjs
  var __iconData18 = {
    name: "user-check",
    size: 24,
    node: [
      ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData18.node;
  var UserCheck = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var Volume2 = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wallet.mjs
  var __iconData20 = {
    name: "wallet",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
          key: "18etb6"
        }
      ],
      ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
    ]
  };
  __iconData20.node;
  var Wallet = createLucideIcon(__iconData20);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.byteLength);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.byteLength, true);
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
    view.setUint32(40, pcmData.byteLength, true);
    const pcmView = new Uint8Array(pcmData);
    const wavView = new Uint8Array(buffer, 44);
    wavView.set(pcmView);
    return buffer;
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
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
  var VOCABULARY_GROUPS = [
    {
      title: "At the bank",
      icon: Landmark,
      items: [
        { de: "das Konto", tr: "dahs KOHN-toh", ru: "account", icon: FileText },
        { de: "die Bank", tr: "dee BAHNK", ru: "bank", icon: Landmark },
        { de: "der Bankangestellte", tr: "dair BAHNK-ahn-guh-shtel-tuh", ru: "bank clerk", icon: UserCheck },
        { de: "der Geldautomat", tr: "dair GELT-ow-toh-maht", ru: "ATM", icon: CreditCard },
        { de: "der Schalter", tr: "dair SHAHL-tah", ru: "counter / teller window", icon: Landmark },
        { de: "die Warteschlange", tr: "dee VAR-tuh-shlahng-uh", ru: "line", icon: UserCheck },
        { de: "das Online-Banking", tr: "dahs ON-line-bang-king", ru: "online banking", icon: Globe }
      ]
    },
    {
      title: "Actions",
      icon: ArrowRightLeft,
      items: [
        { de: "eröffnen", tr: "air-ÖF-nen", ru: "to open (an account)", icon: CircleCheck },
        { de: "unterschreiben", tr: "oon-tah-SHRY-ben", ru: "to sign", icon: FileText },
        { de: "überweisen", tr: "ü-bah-VY-zen", ru: "to transfer (money)", icon: ArrowRightLeft },
        { de: "abheben", tr: "AHP-hay-ben", ru: "to withdraw (money)", icon: Banknote },
        { de: "einzahlen", tr: "INE-tsah-len", ru: "to deposit (money)", icon: Wallet },
        { de: "sperren", tr: "SHPAIR-en", ru: "to block", icon: Lock },
        { de: "wechseln", tr: "VEK-seln", ru: "to exchange (currency)", icon: RefreshCcw }
      ]
    },
    {
      title: "Money and documents",
      icon: Coins,
      items: [
        { de: "die Gebühr", tr: "dee guh-BÜR", ru: "fee", icon: Coins },
        { de: "der Ausweis", tr: "dair OWSS-vice", ru: "ID", icon: ShieldCheck },
        { de: "das Bargeld", tr: "dahs BAR-gelt", ru: "cash", icon: Banknote },
        { de: "die Zinsen", tr: "dee TSIN-zen", ru: "interest", icon: Sparkles },
        { de: "der Kontostand", tr: "dair KOHN-toh-shtahnt", ru: "account balance", icon: Wallet },
        { de: "die Geheimzahl", tr: "dee guh-HIME-tsahl", ru: "PIN", icon: Lock },
        { de: "der Antrag", tr: "dair AHN-trahk", ru: "application", icon: FileText },
        { de: "die Währung", tr: "dee VAIR-oong", ru: "currency", icon: Globe }
      ]
    }
  ];
  var PHRASES = [
    { de: "Ich möchte ein Konto eröffnen.", tr: "ikh MÖKH-tuh ine KOHN-toh air-ÖF-nen", ru: "I'd like to open an account." },
    { de: "Wie hoch sind die Gebühren?", tr: "vee HOHKH zint dee guh-BÜR-en?", ru: "How much are the fees?" },
    { de: "Bitte unterschreiben Sie hier.", tr: "BIT-uh oon-tah-SHRY-ben zee HEE-ah", ru: "Please sign here." },
    { de: "Ich habe meine Karte verloren.", tr: "ikh HAH-buh MY-nuh KAR-tuh fair-LOR-en", ru: "I've lost my card." },
    { de: "Kann ich Geld abheben?", tr: "kahn ikh GELT AHP-hay-ben?", ru: "Can I withdraw money?" },
    { de: "Haben Sie einen Ausweis dabei?", tr: "HAH-ben zee INE-en OWSS-vice dah-BY?", ru: "Do you have an ID with you?" },
    { de: "Das Konto ist kostenlos.", tr: "dahs KOHN-toh ist KOS-ten-lohs", ru: "The account is free." },
    { de: "Füllen Sie dieses Formular aus.", tr: "FÜL-en zee DEE-zes for-moo-LAR OWSS", ru: "Fill out this form." },
    { de: "Geben Sie Ihre PIN ein.", tr: "GAY-ben zee EE-ruh PIN INE", ru: "Enter your PIN." },
    { de: "Ich möchte Euro in Dollar wechseln.", tr: "ikh MÖKH-tuh OY-roh in DOL-ah VEK-seln", ru: "I'd like to exchange euros for dollars." },
    { de: "Wie lange dauert die Überweisung?", tr: "vee LAHNG-uh DOW-ert dee ü-bah-VY-zoong?", ru: "How long does the transfer take?" },
    { de: "Ich brauche einen Kontoauszug.", tr: "ikh BROW-khuh INE-en KOHN-toh-owss-tsook", ru: "I need a bank statement." },
    { de: "Kann ich kontaktlos bezahlen?", tr: "kahn ikh kohn-TAHKT-lohs buh-TSAH-len?", ru: "Can I pay contactless?" }
  ];
  var SPRACHMIX_TEXT = [
    {
      id: 1,
      text: "Yesterday I decided it was time to start my new financial life in Germany. I grabbed my backpack, checked that ",
      chunks: [
        { text: "der Reisepass", de: true },
        // passport
        { text: " (my passport) was in there, and headed for ", de: false },
        { text: "die Sparkasse", de: true },
        // savings bank
        { text: ". At the door I was met by a polite ", de: false },
        { text: "Bankangestellte", de: true },
        // bank employee
        { text: " who asked how he could help.", de: false }
      ]
    },
    {
      id: 2,
      text: "I was a little nervous, but I said it with confidence: “",
      chunks: [
        { text: "Ich möchte ein Girokonto eröffnen", de: true },
        // I want to open a checking account
        { text: ".” He smiled and showed me to his desk. He gave me ", de: false },
        { text: "ein Formular", de: true },
        // a form
        { text: " and asked me to fill in my personal details. The hardest part was figuring out which box was for ", de: false },
        { text: "die Anschrift", de: true },
        // address
        { text: ", and which was for my place of birth.", de: false }
      ]
    },
    {
      id: 3,
      text: "Once the paperwork was done, he walked me through the terms. It turns out that because I'm under 27, ",
      chunks: [
        { text: "die Kontoführung", de: true },
        // account management
        { text: " is completely ", de: false },
        { text: "kostenlos", de: true },
        // free
        { text: ". That was great news! I also got a temporary slip of paper with my ", de: false },
        { text: "IBAN", de: true },
        { text: ", so I could make transfers right away.", de: false }
      ]
    },
    {
      id: 4,
      text: "At the end he said: “Your ",
      chunks: [
        { text: "EC-Karte", de: true },
        // debit card
        { text: " will come in the mail in 3 days.” I thanked him, said “", de: false },
        { text: "Vielen Dank", de: true },
        { text: "” and walked out happy. Now I'm a real customer of a German bank!", de: false }
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "The first visit",
      lines: [
        { speaker: "Kunde", de: "Guten Tag. Ich möchte ein Konto eröffnen.", ru: "Hello. I'd like to open an account." },
        { speaker: "Bank", de: "Gerne. Haben Sie Ihren Ausweis dabei?", ru: "Of course. Do you have your ID with you?" },
        { speaker: "Kunde", de: "Ja, hier ist mein Reisepass.", ru: "Yes, here's my passport." },
        { speaker: "Bank", de: "Danke. Bitte nehmen Sie Platz.", ru: "Thank you. Please have a seat." }
      ]
    },
    {
      level: "Intermediate",
      title: "Questions about the card",
      lines: [
        { speaker: "Kunde", de: "Wie lange dauert es, bis die Karte kommt?", ru: "How long does it take for the card to come?" },
        { speaker: "Bank", de: "Die Girocard kommt in 3 bis 5 Werktagen per Post.", ru: "The Girocard comes by mail in 3 to 5 business days." },
        { speaker: "Kunde", de: "Und die PIN? Kommt sie auch?", ru: "And the PIN? Does that come too?" },
        { speaker: "Bank", de: "Ja, aber in einem separaten Brief. Aus Sicherheitsgründen.", ru: "Yes, but in a separate letter. For security reasons." }
      ]
    },
    {
      level: "Advanced",
      title: "A problem with a transfer",
      lines: [
        { speaker: "Kunde", de: "Entschuldigung, ich habe ein Problem mit einer Überweisung. Das Geld ist nicht angekommen.", ru: "Excuse me, I have a problem with a transfer. The money hasn't arrived." },
        { speaker: "Bank", de: "Wann haben Sie die Überweisung getätigt?", ru: "When did you make the transfer?" },
        { speaker: "Kunde", de: "Vorgestern. Ist das normal?", ru: "The day before yesterday. Is that normal?" },
        { speaker: "Bank", de: "Normalerweise dauert es einen Werktag. Lassen Sie uns Ihre Kontonummer überprüfen.", ru: "It normally takes one business day. Let's check your account number." },
        { speaker: "Kunde", de: "Hoffentlich habe ich keinen Fehler gemacht.", ru: "I hope I didn't make a mistake." }
      ]
    }
  ];
  var QUIZ = [
    {
      q: "How do you say “withdraw money”?",
      options: ["Geld einzahlen", "Geld abheben", "Geld essen", "Geld sparen"],
      correct: 1,
      explanation: "The verb “abheben” (to withdraw) is what you do at an ATM. “Einzahlen” is to deposit."
    },
    {
      q: "You want to open an account. What do you say?",
      options: ["Ich möchte ein Konto schließen.", "Ich möchte ein Konto öffnen.", "Ich möchte ein Konto eröffnen.", "Ich will Geld."],
      correct: 2,
      explanation: "The official verb for opening an account is “eröffnen”, not plain “öffnen” (that one is for doors)."
    },
    {
      q: "What does “die Zinsen” mean?",
      options: ["A fee", "Interest", "A fine", "Taxes"],
      correct: 1,
      explanation: "Zinsen means interest, both on a loan and on savings."
    },
    {
      q: "Where on a document do you sign?",
      options: ["oben", "unten", "links", "rechts"],
      correct: 1,
      explanation: "The signature usually goes at the bottom (unten). The verb “unterschreiben” gives you a hint: unter means under."
    },
    {
      q: "You need to show your ID. What does the bank clerk say?",
      options: ["Ihren Ausweis, bitte.", "Ihre Katze, bitte.", "Ihr Haus, bitte.", "Ihre Rechnung, bitte."],
      correct: 0,
      explanation: "Der Ausweis is the general word for an ID."
    },
    {
      q: "The account is free. Which word will the bank use?",
      options: ["teuer", "billig", "kostenlos", "umsonst"],
      correct: 2,
      explanation: "“Kostenlos” is the official word for free of charge. “Umsonst” can mean free too, but it often carries a hint of “in vain.”"
    }
  ];
  var FORM_EXERCISE = {
    title: "Das Anmeldeformular",
    description: "Put the right German words into the fields of the bank form.",
    fields: [
      { label: "First name", answer: "Vorname" },
      { label: "Last name", answer: "Nachname" },
      { label: "Place of residence", answer: "Wohnort" },
      { label: "Signature", answer: "Unterschrift" },
      { label: "Date of birth", answer: "Geburtsdatum" }
    ],
    options: ["Wohnort", "Geburtsdatum", "Vorname", "Unterschrift", "Nachname", "Bier", "Katze", "Autobahn"]
    // Distractors included
  };
  var useAudio = () => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const cacheRef = (0, import_react4.useRef)({});
    const playText = async (text, speed = 1) => {
      if (isPlaying) return;
      setIsPlaying(true);
      try {
        let audioSrc;
        if (cacheRef.current[text]) {
          audioSrc = cacheRef.current[text];
        } else {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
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
          });
          if (!response.ok) {
            console.warn("TTS API returned status:", response.status);
            setIsPlaying(false);
            return;
          }
          const data = await response.json();
          const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
          if (inlineData) {
            const pcmData = base64ToArrayBuffer(inlineData.data);
            const wavBuffer = pcmToWav(pcmData);
            const blob = new Blob([wavBuffer], { type: "audio/wav" });
            audioSrc = URL.createObjectURL(blob);
            cacheRef.current[text] = audioSrc;
          }
        }
        if (audioSrc) {
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
          }
          const audio = new Audio(audioSrc);
          audio.playbackRate = speed;
          audioRef.current = audio;
          audio.onended = () => setIsPlaying(false);
          audio.play().catch((e) => {
            console.error("Play error", e);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(false);
        }
      } catch (error) {
        console.error("TTS Error:", error);
        setIsPlaying(false);
      }
    };
    return { playText, isPlaying };
  };
  var useHeroImage = () => {
    const [imageUrl, setImageUrl] = (0, import_react4.useState)(null);
    const [loading, setLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const generate = async () => {
        try {
          const cached = localStorage.getItem("bank_app_hero_img_ru");
          if (cached) {
            setImageUrl(cached);
            setLoading(false);
            return;
          }
          let attempt = 0;
          let success = false;
          let data = null;
          while (attempt < 3 && !success) {
            try {
              const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  instances: [{ prompt: "Pixar style surrealism, a friendly german bank building made of clean glass and soft gold coins, blue sky, high quality, 3d render, cute aesthetic" }],
                  parameters: { sampleCount: 1 }
                })
              });
              if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
              }
              const text = await response.text();
              if (!text) throw new Error("Empty response body");
              try {
                data = JSON.parse(text);
                success = true;
              } catch (e) {
                console.warn("JSON parse failed", e);
                throw new Error("Invalid JSON response");
              }
            } catch (e) {
              attempt++;
              console.log(`Attempt ${attempt} failed:`, e);
              if (attempt < 3) await new Promise((r) => setTimeout(r, 1e3 * Math.pow(2, attempt)));
            }
          }
          if (success && data && data.predictions && data.predictions[0]) {
            const base64 = data.predictions[0].bytesBase64Encoded;
            const url = `data:image/png;base64,${base64}`;
            setImageUrl(url);
            localStorage.setItem("bank_app_hero_img_ru", url);
          } else {
            console.log("Image generation failed after retries or data missing.");
          }
        } catch (e) {
          console.error("Image Gen Critical Error", e);
        } finally {
          setLoading(false);
        }
      };
      generate();
    }, []);
    return { imageUrl, loading };
  };
  var Vocabulary = ({ playText }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-fade-in pb-12", children: [
      VOCABULARY_GROUPS.map((group, groupIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/60 backdrop-blur-md rounded-[24px] p-6 shadow-sm border border-white/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-indigo-100 text-indigo-600 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(group.icon, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: group.title })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: group.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => playText(item.de),
            className: "bg-white p-4 rounded-2xl hover:shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center gap-4 group border border-slate-100",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 18 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-800", children: item.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-indigo-500 font-mono tracking-wide mb-0.5", children: item.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-500", children: item.ru })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" })
            ]
          },
          idx
        )) })
      ] }, groupIdx)),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-indigo-50 to-white p-6 rounded-[24px] shadow-sm border border-indigo-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-700 mb-6 px-2 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-indigo-500" }),
          "Useful phrases"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: PHRASES.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => playText(item.de),
            className: "bg-white p-4 rounded-2xl hover:shadow-md cursor-pointer transition-all border border-slate-100 group",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-semibold text-slate-800 pr-2", children: item.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-indigo-400 font-mono mb-1", children: item.tr }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-slate-500 italic", children: item.ru })
            ]
          },
          idx
        )) })
      ] })
    ] });
  };
  var Sprachmix = ({ playText }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 max-w-3xl mx-auto animate-fade-in pb-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl p-8 rounded-[32px] shadow-lg border border-white/50", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-amber-500" }),
        "Story: a day at the bank"
      ] }),
      SPRACHMIX_TEXT.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mb-6 text-lg leading-relaxed text-slate-700", children: [
        paragraph.text,
        paragraph.chunks.map((chunk, idx) => chunk.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playText(chunk.text),
            className: "mx-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-full font-medium hover:bg-amber-200 hover:scale-105 transition-all inline-flex items-center gap-1 shadow-sm",
            children: [
              chunk.text,
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "opacity-50" })
            ]
          },
          idx
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chunk.text }, idx))
      ] }, paragraph.id))
    ] }) });
  };
  var Dialogs = ({ playText }) => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-6 overflow-x-auto pb-2 justify-center", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveTab(idx),
          className: `px-6 py-2 rounded-full whitespace-nowrap transition-all ${activeTab === idx ? "bg-slate-800 text-white shadow-lg scale-105" : "bg-white/50 text-slate-600 hover:bg-white"}`,
          children: d.level
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl p-6 rounded-[32px] shadow-lg min-h-[400px] border border-white/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-700 mb-6 border-b border-slate-200 pb-4 text-center", children: DIALOGS[activeTab].title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: DIALOGS[activeTab].lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${line.speaker === "Kunde" ? "items-end" : "items-start"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-400 mb-1 px-2", children: line.speaker === "Kunde" ? "Customer" : "Bank" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              onClick: () => playText(line.de),
              className: `p-4 rounded-2xl max-w-[85%] cursor-pointer transition-transform hover:scale-[1.02] shadow-sm ${line.speaker === "Kunde" ? "bg-blue-600 text-white rounded-tr-sm" : "bg-white text-slate-800 rounded-tl-sm"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-medium text-lg mb-1", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm ${line.speaker === "Kunde" ? "text-blue-100" : "text-slate-400"}`, children: line.ru })
              ]
            }
          )
        ] }, i)) })
      ] })
    ] });
  };
  var Quiz = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)({});
    const handleAnswer = (qIndex, optIndex) => {
      setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
      setShowExplanation((prev) => ({ ...prev, [qIndex]: true }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl mx-auto space-y-8 animate-fade-in pb-10", children: QUIZ.map((q, idx) => {
      const isAnswered = answers[idx] !== void 0;
      const isCorrect = answers[idx] === q.correct;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md rounded-[24px] p-6 shadow-md border border-white/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-semibold text-slate-800 mb-4 flex gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-slate-100 w-8 h-8 rounded-full flex items-center justify-center text-slate-500 text-sm", children: idx + 1 }),
          q.q
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4", children: q.options.map((opt, optIdx) => {
          let btnClass = "p-3 rounded-xl text-left transition-all border-2 ";
          if (!isAnswered) {
            btnClass += "bg-slate-50 border-transparent hover:bg-slate-100 text-slate-600";
          } else {
            if (optIdx === q.correct) {
              btnClass += "bg-green-100 border-green-500 text-green-800 font-medium";
            } else if (optIdx === answers[idx]) {
              btnClass += "bg-red-50 border-red-300 text-red-800";
            } else {
              btnClass += "bg-slate-50 border-transparent text-slate-400 opacity-50";
            }
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              disabled: isAnswered,
              onClick: () => handleAnswer(idx, optIdx),
              className: btnClass,
              children: opt
            },
            optIdx
          );
        }) }),
        showExplanation[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-xl flex items-start gap-3 ${isCorrect ? "bg-green-50/50" : "bg-orange-50/50"}`, children: [
          isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-500 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-orange-500 shrink-0" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm text-slate-700", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold block mb-1", children: isCorrect ? "Correct!" : "Not quite." }),
            q.explanation
          ] })
        ] })
      ] }, idx);
    }) });
  };
  var BankFormExercise = () => {
    const [matches, setMatches] = (0, import_react4.useState)({});
    const [score, setScore] = (0, import_react4.useState)(0);
    const [isComplete, setIsComplete] = (0, import_react4.useState)(false);
    const [availableOptions, setAvailableOptions] = (0, import_react4.useState)([...FORM_EXERCISE.options]);
    const handleSlotClick = (fieldIdx) => {
      if (matches[fieldIdx]) {
        const itemToRemove = matches[fieldIdx];
        setMatches((prev) => {
          const next = { ...prev };
          delete next[fieldIdx];
          return next;
        });
        setAvailableOptions((prev) => [...prev, itemToRemove]);
        return;
      }
    };
    const handleOptionClick = (opt) => {
      if (isComplete) return;
      const emptySlotIdx = FORM_EXERCISE.fields.findIndex((_, idx) => !matches[idx]);
      if (emptySlotIdx !== -1) {
        setMatches((prev) => ({ ...prev, [emptySlotIdx]: opt }));
        setAvailableOptions((prev) => prev.filter((o) => o !== opt));
      }
    };
    const handleReset = () => {
      setMatches({});
      setAvailableOptions([...FORM_EXERCISE.options]);
      setIsComplete(false);
      setScore(0);
    };
    const checkAnswers = () => {
      let newScore = 0;
      FORM_EXERCISE.fields.forEach((field, idx) => {
        if (matches[idx] === field.answer) newScore++;
      });
      setScore(newScore);
      setIsComplete(true);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto animate-fade-in pb-12", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid md:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-[4px] shadow-2xl relative border-t-8 border-yellow-400 font-mono text-sm text-slate-800", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 opacity-10 font-sans font-black text-6xl rotate-12", children: "BANK" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold mb-6 border-b-2 border-slate-800 pb-2 uppercase tracking-widest", children: "Anmeldeformular" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: FORM_EXERCISE.fields.map((field, idx) => {
          const isCorrect = isComplete && matches[idx] === field.answer;
          const isWrong = isComplete && matches[idx] !== field.answer;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "text-slate-500 text-xs uppercase mb-1", children: field.label }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                onClick: () => handleSlotClick(idx),
                className: `h-10 border-b-2 bg-slate-50 flex items-center px-2 cursor-pointer transition-colors relative
                                            ${matches[idx] ? "border-blue-500 text-blue-900 font-bold" : "border-slate-300"}
                                            ${isCorrect ? "bg-green-100 border-green-500" : ""}
                                            ${isWrong ? "bg-red-100 border-red-500" : ""}
                                        `,
                children: [
                  matches[idx] || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-300 italic", children: "empty" }),
                  isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "absolute right-2 text-green-600", size: 16 })
                ]
              }
            )
          ] }, idx);
        }) }),
        isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-white/90 flex flex-col items-center justify-center z-10 backdrop-blur-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-5xl font-black mb-2 text-slate-800", children: [
            score,
            " / 5"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-500 mb-6 uppercase tracking-widest", children: "Result" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: handleReset, className: "px-6 py-2 bg-slate-800 text-white rounded-full flex items-center gap-2 hover:bg-slate-700", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { size: 16 }),
            " Try again"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-xl p-6 rounded-[32px] border border-white/50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-slate-700 mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-yellow-500" }),
          "Words"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-600 mb-6", children: "Tap a word to fill the next empty field in the form." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: availableOptions.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleOptionClick(opt),
            disabled: isComplete,
            className: "bg-white shadow-sm px-4 py-2 rounded-xl text-indigo-900 font-medium hover:scale-105 hover:bg-indigo-50 transition-all active:scale-95 border border-indigo-100",
            children: opt
          },
          i
        )) }),
        !isComplete && Object.keys(matches).length === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: checkAnswers,
            className: "w-full mt-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all flex justify-center items-center gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}),
              " Check"
            ]
          }
        )
      ] }) })
    ] }) });
  };
  function App() {
    const [currentTab, setCurrentTab] = (0, import_react4.useState)("vocabulary");
    const { playText, isPlaying } = useAudio();
    const { imageUrl, loading: imgLoading } = useHeroImage();
    const renderContent = () => {
      switch (currentTab) {
        case "vocabulary":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vocabulary, { playText });
        case "sprachmix":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprachmix, { playText });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialogs, { playText });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiz, {});
        case "exercise":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BankFormExercise, {});
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vocabulary, { playText });
      }
    };
    const tabs = [
      { id: "vocabulary", label: "Vocabulary", icon: BookOpen },
      { id: "sprachmix", label: "Story", icon: MessageCircle },
      { id: "dialogs", label: "Dialogues", icon: Volume2 },
      { id: "quiz", label: "Quiz", icon: BrainCircuit },
      { id: "exercise", label: "Practice", icon: CreditCard }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-100 font-sans selection:bg-indigo-200 selection:text-indigo-900 pb-24", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-200/30 rounded-full blur-[120px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-200/30 rounded-full blur-[120px]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 max-w-5xl mx-auto px-4 py-6 md:py-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "mb-10 animate-fade-in-down", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl rounded-[40px] p-6 md:p-10 shadow-2xl border border-white/60 flex flex-col md:flex-row items-center gap-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full md:w-1/3 aspect-square rounded-[30px] overflow-hidden shadow-inner bg-slate-200 relative group cursor-pointer", children: imgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center text-slate-400 animate-pulse text-center p-4", children: "Loading…" }) : imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: imageUrl, alt: "Bank Surrealism", className: "w-full h-full object-cover hover:scale-110 transition-transform duration-700" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center text-slate-400 text-center p-4", children: "Picture unavailable" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-2/3 text-center md:text-left", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-bold tracking-wider mb-4 uppercase", children: "Topic of the week" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-black text-slate-800 mb-2 tracking-tight", children: "In der Bank" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl text-slate-500 mb-6", children: "Opening an account, cards and money." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap justify-center md:justify-start gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-slate-600 text-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 16, className: "text-amber-500" }),
                " Level A2-B1"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-slate-600 text-sm", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "text-green-500" }),
                " Audio"
              ] })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-[500px]", children: renderContent() }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "mt-20 mb-20 text-center text-slate-400 text-sm font-medium", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2025 by Stellas Deutsch" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs opacity-60 mt-1", children: "German for life in Germany" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in w-[90%] md:w-auto", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex items-center justify-between md:justify-center p-2 rounded-full bg-white/80 backdrop-blur-2xl shadow-2xl border border-white/50 ring-1 ring-black/5 gap-1 md:gap-3", children: tabs.map((tab) => {
        const Icon2 = tab.icon;
        const isActive = currentTab === tab.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setCurrentTab(tab.id),
            className: `
                           relative group flex flex-col items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full transition-all duration-300
                           ${isActive ? "bg-indigo-600 text-white shadow-lg -translate-y-2 scale-110" : "text-slate-500 hover:bg-slate-100 hover:scale-105"}
                        `,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: isActive ? 22 : 20, className: "transition-all" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute -top-10 bg-slate-800 text-white text-xs py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none ${isActive ? "hidden" : "block"}`, children: tab.label }),
              isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-2 w-1 h-1 bg-indigo-600 rounded-full hidden md:block" })
            ]
          },
          tab.id
        );
      }) }) }),
      isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-6 right-6 bg-slate-800/90 backdrop-blur-md text-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-3 animate-bounce z-50 border border-white/10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "animate-pulse text-green-400" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: "Playing audio..." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; opacity: 0; }
        .animate-fade-in-down { animation: fadeInDown 0.7s ease-out forwards; opacity: 0; }
        
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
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
