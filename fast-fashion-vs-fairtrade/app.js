/* fast-fashion-vs-fairtrade */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData2 = {
    name: "bot",
    size: 24,
    node: [
      ["path", { d: "M12 8V4H8", key: "hb8ula" }],
      ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
      ["path", { d: "M2 14h2", key: "vft8re" }],
      ["path", { d: "M20 14h2", key: "4cs60a" }],
      ["path", { d: "M15 13v2", key: "1xurst" }],
      ["path", { d: "M9 13v2", key: "rq6x2g" }]
    ]
  };
  __iconData2.node;
  var Bot = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData3 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData3.node;
  var Check = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData4 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData4.node;
  var CircleExclamationPoint = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData5 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData5.node;
  var CircleQuestionMark = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/factory.mjs
  var __iconData6 = {
    name: "factory",
    size: 24,
    node: [
      ["path", { d: "M12 16h.01", key: "1drbdi" }],
      ["path", { d: "M16 16h.01", key: "1f9h7w" }],
      [
        "path",
        {
          d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
          key: "1iv0i2"
        }
      ],
      ["path", { d: "M8 16h.01", key: "18s6g9" }]
    ]
  };
  __iconData6.node;
  var Factory = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData7 = {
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
  __iconData7.node;
  var FileText = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData8 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData8.node;
  var Globe = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs
  var __iconData9 = {
    name: "leaf",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20",
          key: "fqyjic"
        }
      ],
      ["path", { d: "M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13", key: "ccekbv" }]
    ]
  };
  __iconData9.node;
  var Leaf = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData10 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData10.node;
  var LoaderCircle = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var MessageCircle = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pause.mjs
  var __iconData12 = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  __iconData12.node;
  var Pause = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Play = createLucideIcon(__iconData13);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData15 = {
    name: "send",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",
          key: "16rpl6"
        }
      ],
      ["path", { d: "M20.7 3.3 9.34 14.66", key: "zlf921" }]
    ]
  };
  __iconData15.node;
  var Send = createLucideIcon(__iconData15);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData18 = {
    name: "triangle-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
          key: "wmoenq"
        }
      ],
      ["path", { d: "M12 9v4", key: "juzpu7" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["alert-triangle", "triangle-alert"]
  };
  __iconData18.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData19 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData19.node;
  var User = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Volume2 = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData21 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData21.node;
  var X = createLucideIcon(__iconData21);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var apiKey = "local";
  var vocabularyData = [
    {
      id: 1,
      word: "die Wegwerfgesellschaft",
      tr: "[diː ˈvɛkvɛʁfɡəˌzɛlʃaft]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
      examples: [
        { de: "Wir leben in einer Wegwerfgesellschaft, in der Kleidung oft nach nur einmaligem Tragen entsorgt wird.", ru: "Мы живем в обществе потребления (букв. “выбрасывания”), где одежду часто утилизируют после одного использования." }
      ]
    },
    {
      id: 2,
      word: "die Ausbeutung",
      tr: "[diː ˈaʊ̯sˌbɔɪ̯tʊŋ]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 }),
      examples: [
        { de: "Die Ausbeutung von Näherinnen im globalen Süden ist ein offenes Geheimnis der Fast-Fashion-Industrie.", ru: "Эксплуатация швей на Глобальном Юге – секрет Полишинеля в индустрии быстрой моды." }
      ]
    },
    {
      id: 3,
      word: "der Konsumrausch",
      tr: "[deːɐ̯ kɔnˈzuːmˌʁaʊ̯ʃ]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20 }),
      examples: [
        { de: "Rabattaktionen wie Black Friday treiben den Konsumrausch auf die Spitze.", ru: "Скидочные акции, такие как Черная пятница, доводят потребительскую лихорадку до предела." }
      ]
    },
    {
      id: 4,
      word: "nachhaltig",
      tr: "[ˈnaːxˌhaltɪç]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { size: 20 }),
      examples: [
        { de: "Eine nachhaltige Produktion berücksichtigt sowohl ökologische als auch soziale Standards.", ru: "Устойчивое производство учитывает как экологические, так и социальные стандарты." }
      ]
    },
    {
      id: 5,
      word: "die Lieferkette",
      tr: "[diː ˈliːfɐˌkɛtə]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { size: 20 }),
      examples: [
        { de: "Es ist für Verbraucher oft unmöglich, die komplexe Lieferkette eines T-Shirts nachzuvollziehen.", ru: "Потребителям часто невозможно проследить сложную цепочку поставок футболки." }
      ]
    },
    {
      id: 6,
      word: "der Mindestlohn",
      tr: "[deːɐ̯ ˈmɪndəstˌloːn]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 20 }),
      examples: [
        { de: "Selbst wenn der gesetzliche Mindestlohn gezahlt wird, reicht dieser oft nicht zum Überleben (Existenzlohn).", ru: "Даже если выплачивается установленный законом минимальный размер оплаты труда, его часто не хватает для выживания (прожиточного минимума)." }
      ]
    },
    {
      id: 7,
      word: "die Umweltbelastung",
      tr: "[diː ˈʊmvɛltbəˌlastʊŋ]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { size: 20 }),
      examples: [
        { de: "Die Textilindustrie ist für eine immense Umweltbelastung, insbesondere durch Mikroplastik und Wasserverbrauch, verantwortlich.", ru: "Текстильная промышленность ответственна за колоссальную нагрузку на окружающую среду, особенно из-за микропластика и потребления воды." }
      ]
    },
    {
      id: 8,
      word: "das Siegel",
      tr: "[das ˈziːɡl̩]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 20 }),
      examples: [
        { de: "Fairtrade-Siegel sollen dem Kunden garantieren, dass bei der Herstellung gewisse ethische Richtlinien eingehalten wurden.", ru: "Сертификаты (знаки качества) Fairtrade призваны гарантировать покупателю, что при производстве соблюдались определенные этические нормы." }
      ]
    },
    {
      id: 9,
      word: "boykottieren",
      tr: "[ˌbɔɪ̯kɔˈtiːʁən]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }),
      examples: [
        { de: "Viele Aktivisten rufen dazu auf, Modemarken zu boykottieren, die keine Transparenz zeigen.", ru: "Многие активисты призывают бойкотировать модные бренды, которые не демонстрируют прозрачность." }
      ]
    },
    {
      id: 10,
      word: "der Ressourcenverschleiß",
      tr: "[deːɐ̯ ʁɛˈsʊʁsn̩fɛɐ̯ˌʃlaɪ̯s]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 20 }),
      examples: [
        { de: "Der enorme Ressourcenverschleiß für kurzlebige Trends ist ökologisch nicht vertretbar.", ru: "Огромное истощение ресурсов ради недолговечных трендов экологически неоправданно." }
      ]
    },
    // Phrases
    {
      id: 11,
      word: "auf Kosten von",
      tr: "[aʊ̯f ˈkɔstn̩ fɔn]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20 }),
      examples: [
        { de: "Billige Kleidung geht fast immer auf Kosten der Arbeiter in den Produktionsländern.", ru: "Дешевая одежда почти всегда создается за счет рабочих в странах-производителях." }
      ]
    },
    {
      id: 12,
      word: "ein Auge zudrücken",
      tr: "[aɪ̯n ˈaʊ̯ɡə ˈt͡suːˌdʁʏkn̩]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 }),
      examples: [
        { de: "Die Behörden in einigen Produktionsländern drücken bei Arbeitsrechtsverletzungen oft ein Auge zu.", ru: "Власти в некоторых странах-производителях часто закрывают глаза на нарушения трудового законодательства." }
      ]
    },
    {
      id: 13,
      word: "unter die Lupe nehmen",
      tr: "[ˈʊntɐ diː ˈluːpə ˈneːmən]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }),
      examples: [
        { de: "NGOs nehmen die Arbeitsbedingungen der großen Textilkonzerne kritisch unter die Lupe.", ru: "НПО критически (под лупой) изучают условия труда крупных текстильных корпораций." }
      ]
    },
    {
      id: 14,
      word: "die Zeche zahlen",
      tr: "[diː ˈt͡sɛçə ˈt͡saːlən]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 20 }),
      examples: [
        { de: "Letztendlich zahlt die Umwelt die Zeche für unsere Gier nach immer neuen Outfits.", ru: "В конечном итоге окружающая среда расплачивается за нашу жадность до все новых нарядов." }
      ]
    },
    {
      id: 15,
      word: "Gewinne maximieren",
      tr: "[ɡəˈvɪnə maksiˈmiːʁən]",
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
      examples: [
        { de: "Das primäre Ziel der Fast-Fashion-Giganten ist es, die Gewinne um jeden Preis zu maximieren.", ru: "Главная цель гигантов быстрой моды – максимизировать прибыль любой ценой." }
      ]
    }
  ];
  var readingData = [
    {
      id: "p1",
      sentences: [
        { de: "Die Fast-Fashion-Industrie hat unseren Umgang mit Kleidung in den letzten zwei Jahrzehnten grundlegend revolutioniert.", ru: "Индустрия быстрой моды за последние два десятилетия фундаментально изменила наше обращение с одеждой." },
        { de: "Noch nie war es so günstig und einfach, den neuesten Laufsteg-Trends nachzueifern.", ru: "Еще никогда не было так дешево и легко подражать новейшим подиумным трендам." },
        { de: "Modekollektionen wechseln heute nicht mehr saisonal, sondern wöchentlich, was die Konsumenten in einen permanenten Kaufrausch versetzt.", ru: "Коллекции моды сегодня сменяются не по сезонам, а еженедельно, что ввергает потребителей в перманентную покупательскую лихорадку." }
      ]
    },
    {
      id: "p2",
      sentences: [
        { de: "Doch dieser Überfluss hat einen verheerenden Preis, der jedoch selten auf dem Preisschild steht.", ru: "Но у этого изобилия есть разрушительная цена, которая, однако, редко указана на ценнике." },
        { de: "Die Produktion wird in Entwicklungs- und Schwellenländer ausgelagert, wo Arbeitsrechte oft systematisch missachtet werden.", ru: "Производство переносится в развивающиеся страны и страны с формирующейся экономикой, где трудовые права часто систематически игнорируются." },
        { de: "Näherinnen arbeiten unter menschenunwürdigen Bedingungen, ohne existenzsichernde Löhne oder ausreichenden Arbeitsschutz.", ru: "Швеи работают в бесчеловечных условиях, без заработной платы, обеспечивающей прожиточный минимум, и достаточной охраны труда." }
      ]
    },
    {
      id: "p3",
      sentences: [
        { de: "Darüber hinaus ist der ökologische Fußabdruck der Textilbranche katastrophal.", ru: "Кроме того, экологический след текстильной отрасли катастрофичен." },
        { de: "Vom immensen Wasserverbrauch beim Baumwollanbau bis hin zum Mikroplastik, das sich beim Waschen von Polyesterkleidung löst – die Umwelt zahlt die Zeche.", ru: "От огромного потребления воды при выращивании хлопка до микропластика, который высвобождается при стирке одежды из полиэстера – за все расплачивается окружающая среда." },
        { de: "Ein Großteil dieser billig produzierten Kleidung landet nach kurzer Zeit auf Mülldeponien im globalen Süden, da das Recycling der minderwertigen Fasern unwirtschaftlich ist.", ru: "Большая часть этой дешево произведенной одежды вскоре оказывается на свалках на Глобальном Юге, так как переработка некачественных волокон экономически невыгодна." }
      ]
    },
    {
      id: "p4",
      sentences: [
        { de: "Als Gegenbewegung gewinnt das Konzept des Fairtrade zunehmend an Bedeutung.", ru: "В качестве ответного движения все большее значение приобретает концепция справедливой торговли (Fairtrade)." },
        { de: "Hierbei stehen Transparenz in der Lieferkette, faire Entlohnung und umweltschonende Herstellungsverfahren im Fokus.", ru: "Здесь в центре внимания находятся прозрачность цепочки поставок, справедливая оплата и экологически безопасные методы производства." },
        { de: "Konsumenten sind zunehmend gefordert, Siegel kritisch zu hinterfragen und ihr Kaufverhalten zugunsten von Langlebigkeit und Qualität zu überdenken.", ru: "От потребителей все чаще требуется критически оценивать сертификаты качества и пересматривать свое покупательское поведение в пользу долговечности и качества." }
      ]
    }
  ];
  var dialogsData = [
    {
      id: "basic",
      title: "Базовый: Шоппинг с другом",
      level: "B1-B2",
      lines: [
        { speaker: "Anna", de: "Schau mal, das T-Shirt kostet nur fünf Euro! Das nehme ich in drei Farben.", ru: "Смотри, эта футболка стоит всего пять евро! Возьму ее в трех цветах." },
        { speaker: "Max", de: "Bist du sicher? Die Qualität fühlt sich ziemlich billig an. Nach dreimal Waschen ist das hinüber.", ru: "Ты уверена? Качество на ощупь довольно дешевое. После трех стирок ей придет конец." },
        { speaker: "Anna", de: "Ach, für den Sommer reicht es. Und wenn es kaputtgeht, kaufe ich mir eben ein neues.", ru: "Ой, для лета хватит. А если порвется, просто куплю новую." },
        { speaker: "Max", de: "Genau das ist das Problem der Wegwerfgesellschaft. Lass uns doch lieber im Secondhand-Laden nebenan schauen.", ru: "Именно в этом и заключается проблема общества потребления. Давай лучше посмотрим в секонд-хенде по соседству." }
      ]
    },
    {
      id: "medium",
      title: "Средний: Вопросы консультанту",
      level: "B2",
      lines: [
        { speaker: "Kunde", de: "Guten Tag. Ich interessiere mich für diese Jeans, aber ich versuche, nachhaltiger einzukaufen. Haben Sie Informationen zur Herkunft?", ru: "Добрый день. Меня интересуют эти джинсы, но я стараюсь делать покупки более осознанно (устойчиво). У вас есть информация о происхождении?" },
        { speaker: "Verkäufer", de: "Guten Tag! Diese Kollektion besteht zu 50% aus recycelter Baumwolle und trägt ein Nachhaltigkeitssiegel unseres Hauses.", ru: "Добрый день! Эта коллекция на 50% состоит из переработанного хлопка и имеет знак экологичности нашей компании." },
        { speaker: "Kunde", de: "Ist das ein unabhängiges Siegel oder ein firmeneigenes? Oft betreiben große Ketten ja nur Greenwashing.", ru: "Это независимый сертификат или собственный знак компании? Часто крупные сети занимаются лишь гринвотчингом (эко-мошенничеством)." },
        { speaker: "Verkäufer", de: "Es ist unser eigenes Label, aber wir legen die Lieferkette auf unserer Website transparent dar. Die Produktion findet unter Einhaltung gesetzlicher Mindeststandards statt.", ru: "Это наш собственный лейбл, но мы прозрачно публикуем цепочку поставок на нашем сайте. Производство осуществляется с соблюдением минимальных законодательных стандартов." }
      ]
    },
    {
      id: "hard",
      title: "Сложный: Подиумная дискуссия",
      level: "C1",
      lines: [
        { speaker: "Aktivistin", de: "Ihre sogenannten 'Conscious Collections' sind ein reiner PR-Gag. Sie maximieren weiterhin Gewinne auf Kosten der Näherinnen in Bangladesch.", ru: "Ваши так называемые 'Осознанные коллекции' – это чистый пиар-ход. Вы продолжаете максимизировать прибыль за счет швей в Бангладеш." },
        { speaker: "Konzernsprecher", de: "Ich weise diesen Vorwurf entschieden zurück. Wir unterziehen unsere Zulieferer regelmäßigen, strengen Audits. Wir können den Markt nicht über Nacht transformieren.", ru: "Я решительно отвергаю это обвинение. Мы подвергаем наших поставщиков регулярным, строгим аудитам. Мы не можем трансформировать рынок в одночасье." },
        { speaker: "Aktivistin", de: "Audits, bei denen oft im Vorfeld ein Auge zugedrückt wird! Solange Sie keine existenzsichernden Löhne zahlen, entziehen Sie sich Ihrer unternehmerischen Verantwortung.", ru: "Аудиты, на которых часто заранее закрывают глаза! Пока вы не платите прожиточный минимум, вы уклоняетесь от своей корпоративной ответственности." },
        { speaker: "Konzernsprecher", de: "Letztendlich bestimmt der Konsument den Preis. Wenn die Bereitschaft fehlt, mehr zu zahlen, sind uns als Unternehmen die Hände gebunden.", ru: "В конечном счете потребитель определяет цену. Если нет готовности платить больше, у нас как у компании связаны руки." }
      ]
    }
  ];
  var quizData = [
    {
      question: "Was beschreibt der Begriff 'Wegwerfgesellschaft' im Kontext der Fast Fashion?",
      options: [
        "Eine Gesellschaft, die Abfall effizient recycelt.",
        "Ein Wirtschaftssystem, das auf langlebige Produkte setzt.",
        "Eine Konsumkultur, in der Güter nach kurzer Nutzung entsorgt werden.",
        "Die Entsorgung von Textilien in Schwellenländern."
      ],
      correct: 2,
      explanation: "Правильный ответ: Eine Konsumkultur, in der Güter nach kurzer Nutzung entsorgt werden. Слово 'Wegwerfen' означает 'выбрасывать'. Это концепция общества, ориентированного на краткосрочное потребление и быстрое избавление от вещей."
    },
    {
      question: "Ergänzen Sie das passende Idiom: 'Die Arbeiter im globalen Süden zahlen die _______ für unsere billigen T-Shirts.'",
      options: [
        "Rechnung",
        "Zeche",
        "Schuld",
        "Kosten"
      ],
      correct: 1,
      explanation: "Правильный ответ: Zeche. Идиома 'die Zeche zahlen' означает 'расплачиваться за что-то', 'нести издержки чужих ошибок или действий'. Хотя 'Rechnung' или 'Kosten' логичны, именно 'die Zeche zahlen' является устойчивым выражением уровня C1."
    },
    {
      question: "Welche Umweltbelastung wird im Lesetext NICHT explizit genannt?",
      options: [
        "Freisetzung von Mikroplastik",
        "Hoher Wasserverbrauch",
        "Emissionen durch Flugtransporte",
        "Mangelnde Rentabilität beim Recycling"
      ],
      correct: 2,
      explanation: "Правильный ответ: Emissionen durch Flugtransporte. В тексте (Абзац 3) упоминаются вода (Wasserverbrauch), микропластик (Mikroplastik) и проблемы с переработкой (Recycling), но выбросы от авиатранспорта не упоминались."
    },
    {
      question: "Welches Wort ist ein Synonym für 'menschenunwürdig' (in Bezug auf Arbeitsbedingungen)?",
      options: [
        "lukrativ",
        "ausbeuterisch",
        "anspruchsvoll",
        "profitabel"
      ],
      correct: 1,
      explanation: "Правильный ответ: ausbeuterisch (эксплуататорский). 'Menschenunwürdig' означает 'недостойный человека/бесчеловечный'. 'Lukrativ' и 'profitabel' – это прибыльный, а 'anspruchsvoll' – требовательный/сложный."
    },
    {
      question: "Grammatik: Verwandeln Sie den Satz ins Passiv. 'Konzerne lagern die Produktion oft in Schwellenländer aus.'",
      options: [
        "Die Produktion wird in Schwellenländer ausgelagert werden.",
        "Die Produktion ist in Schwellenländer ausgelagert worden.",
        "Die Produktion wird oft in Schwellenländer ausgelagert.",
        "Die Produktion wurde in Schwellenländer oft ausgelagert."
      ],
      correct: 2,
      explanation: "Правильный ответ: Die Produktion wird oft in Schwellenländer ausgelagert. Исходное предложение стоит в Präsens Aktiv. Следовательно, пассив тоже должен быть в Präsens (werden + Partizip II). Вариант 1 - это Futur I, вариант 2 - Perfekt, вариант 4 - Präteritum."
    },
    {
      question: "Was ist gemeint, wenn ein Unternehmen 'Transparenz in der Lieferkette' beweist?",
      options: [
        "Es nutzt durchsichtige Verpackungen für Kleidung.",
        "Es legt offen, wo, wie und von wem die Kleidung produziert wird.",
        "Es zahlt keine Steuern in den Produktionsländern.",
        "Es transportiert Waren ausschließlich über den Seeweg."
      ],
      correct: 1,
      explanation: "Правильный ответ: Es legt offen, wo, wie und von wem die Kleidung produziert wird. 'Transparenz in der Lieferkette' означает открытость и прослеживаемость всех этапов производства от сырья до готового продукта."
    }
  ];
  var personas = [
    { id: "lukas", name: "Lukas (Эко-активист)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "text-green-500" }), prompt: "Du bist Lukas, ein leidenschaftlicher Umweltaktivist (Mitte 20). Du sprichst den User mit 'du' an. Du bist wütend auf die Fast-Fashion-Industrie. Du verwendest fortgeschrittenes Vokabular (B2-C1) wie 'Ressourcenverschleiß', 'Greenwashing', 'Ausbeutung'. Du appellierst an das Gewissen des Users und forderst Boykott oder Second-Hand. Halte deine Antworten prägnant (max 2-3 Sätze).", voice: "Charon" },
    { id: "weber", name: "Frau Weber (Менеджер бренда)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { className: "text-blue-500" }), prompt: "Du bist Frau Weber, Filialleiterin einer großen Fast-Fashion-Kette. Du bist höflich, professionell und sprichst den User mit 'Sie' an. Du verteidigst die Industrie. Du argumentierst, dass ihr Mode 'demokratisiert' habt (für jeden bezahlbar) und dass die Konsumenten billige Preise fordern. Du nutzt Business-Vokabular (C1) wie 'Lieferkettenoptimierung', 'Kaufkraft', 'Wettbewerbsfähigkeit'. Halte deine Antworten prägnant (max 2-3 Sätze).", voice: "Kore" },
    { id: "emma", name: "Emma (Fairtrade Эксперт)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "text-teal-500" }), prompt: "Du bist Emma, eine Beraterin für nachhaltige Textilien und Fairtrade. Du bist freundlich, informativ und sprichst den User mit 'du' an. Du erklärst sachlich die Unterschiede zwischen Fast Fashion und Slow Fashion. Du gibst Tipps, auf welche Siegel man achten sollte (GOTS, Fair Wear Foundation). Dein Ton ist ermutigend und aufklärend. Niveau B2-C1. Halte deine Antworten prägnant (max 2-3 Sätze).", voice: "Aoede" }
  ];
  var fetchWithRetry = async (url, options, maxRetries = 5) => {
    let delay = 1e3;
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await new Promise((res) => setTimeout(res, delay));
        delay *= 2;
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.byteLength ?? pcmData.length;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);
    const pcmView = new Uint8Array(pcmData);
    for (let i = 0; i < dataSize; i++) {
      view.setUint8(44 + i, pcmView[i]);
    }
    return new Blob([buffer], { type: "audio/wav" });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImageUrl, setHeroImageUrl] = (0, import_react4.useState)(null);
    const [isAudioPlaying, setIsAudioPlaying] = (0, import_react4.useState)(false);
    const audioContextRef = (0, import_react4.useRef)(null);
    const currentAudioSourceRef = (0, import_react4.useRef)(null);
    const playTTS = async (text, voiceName = "Kore") => {
      if (isAudioPlaying) {
        currentAudioSourceRef.current?.stop();
        setIsAudioPlaying(false);
        return;
      }
      setIsAudioPlaying(true);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const data = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const audioBase64 = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!audioBase64) throw new Error("No audio data");
        const binaryString = atob(audioBase64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const sampleRate = 24e3;
        const wavBlob = pcmToWav(bytes.buffer, sampleRate);
        const audioUrl = URL.createObjectURL(wavBlob);
        const audio = new Audio(audioUrl);
        currentAudioSourceRef.current = audio;
        audio.onended = () => setIsAudioPlaying(false);
        audio.onerror = () => setIsAudioPlaying(false);
        await audio.play();
      } catch (error) {
        console.error("TTS Error:", error);
        setIsAudioPlaying(false);
      }
    };
    (0, import_react4.useEffect)(() => {
      const fetchHeroImage = async () => {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`;
          const prompt = "Pixar Surrealism style illustration of a giant mountain of colorful discarded clothes contrasting with a beautiful green sustainable farm, bright lighting, highly detailed, soft rendering, depth of field";
          const data = await fetchWithRetry(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1 } })
          });
          const base64 = data?.predictions?.[0]?.bytesBase64Encoded;
          if (base64) setHeroImageUrl(`data:image/png;base64,${base64}`);
        } catch (e) {
          console.error("Image generation failed", e);
        }
      };
      fetchHeroImage();
    }, []);
    const tabs = [
      { id: "vocabulary", label: "Словарь", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 18 }) },
      { id: "reading", label: "Чтение", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 }) },
      { id: "dialogs", label: "Диалоги", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }) },
      { id: "quiz", label: "Тест", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 18 }) },
      { id: "chat", label: "Практика диалога", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 18 }) }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-teal-200 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-300/30 rounded-full blur-[100px] pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-300/20 rounded-full blur-[120px] pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "mb-8 rounded-[2rem] overflow-hidden shadow-2xl shadow-teal-900/10 relative", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-48 sm:h-64 w-full bg-slate-200 relative flex items-center justify-center", children: [
          heroImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImageUrl, alt: "Fast Fashion Concept", className: "w-full h-full object-cover animate-in fade-in duration-1000" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-slate-400", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin mb-2", size: 32 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm", children: "Создаем атмосферу..." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-6 left-6 right-6 text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl sm:text-4xl font-bold mb-2 drop-shadow-md", children: "Fast Fashion vs. Fairtrade" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 font-medium tracking-wide", children: "Немецкий язык • Уровень B2-C1 • Общество потребления" })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex flex-wrap gap-2 mb-8 bg-white/50 backdrop-blur-xl p-2 rounded-2xl shadow-sm border border-white/40", children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex-1 min-w-[120px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all duration-300 ${activeTab === tab.id ? "bg-teal-500 text-white shadow-md shadow-teal-500/20 scale-[1.02]" : "text-slate-600 hover:bg-white/60 hover:text-teal-600"}`,
            children: [
              tab.icon,
              " ",
              tab.label
            ]
          },
          tab.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "bg-white/60 backdrop-blur-2xl rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white/60 p-6 sm:p-10 min-h-[500px]", children: [
          activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS, isAudioPlaying }),
          activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playTTS, isAudioPlaying }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS, isAudioPlaying }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playTTS })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-12 text-center text-slate-400 text-sm font-medium", children: "Сделано 2026 Stellas Language" })
      ] })
    ] });
  }
  function VocabularySection({ playTTS, isAudioPlaying }) {
    const [expandedId, setExpandedId] = (0, import_react4.useState)(null);
    const toggleExpand = (id) => setExpandedId((prev) => prev === id ? null : id);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-teal-500" }),
        " Профильная лексика"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 mb-8", children: "Нажмите на карточку, чтобы увидеть примеры использования в контексте (B2-C1) и перевод." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: vocabularyData.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `border border-teal-100 rounded-2xl overflow-hidden transition-all duration-300 ${expandedId === item.id ? "bg-white shadow-lg shadow-teal-900/5 scale-[1.01]" : "bg-white/40 hover:bg-white/80 cursor-pointer hover:border-teal-200"}`,
          onClick: () => toggleExpand(item.id),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-xl ${expandedId === item.id ? "bg-teal-100 text-teal-600" : "bg-slate-100 text-slate-500"}`, children: item.icon }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-800", children: item.word }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-teal-600 font-mono mt-0.5", children: item.tr })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    playTTS(item.word);
                  },
                  className: "p-2 text-slate-400 hover:text-teal-500 hover:bg-teal-50 rounded-full transition-colors",
                  title: "Озвучить",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `grid transition-all duration-300 ease-in-out ${expandedId === item.id ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 pt-0 border-t border-slate-100 bg-slate-50/50", children: item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 first:mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 items-start", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    playTTS(ex.de);
                  },
                  className: "mt-1 flex-shrink-0 text-teal-500 hover:text-teal-700",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, fill: "currentColor" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium", children: ex.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-1", children: ex.ru })
              ] })
            ] }) }, i)) }) }) })
          ]
        },
        item.id
      )) })
    ] });
  }
  function ReadingSection({ playTTS, isAudioPlaying }) {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const fullText = readingData.map((p) => p.sentences.map((s) => s.de).join(" ")).join("\n\n");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-end mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "text-teal-500" }),
            " Der Preis der billigen Mode"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-1", children: "Аутентичная статья. Кликните на предложение для перевода." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playTTS(fullText),
            className: "flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-xl font-bold hover:bg-teal-200 transition-colors",
            children: [
              isAudioPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 18, fill: "currentColor" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18, fill: "currentColor" }),
              isAudioPlaying ? "Stop" : "Play Article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-800", children: readingData.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "indent-4", children: paragraph.sentences.map((sentence, sIdx) => {
        const id = `${paragraph.id}-${sIdx}`;
        const isActive = activeSentence === id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setActiveSentence(isActive ? null : id),
              className: `cursor-pointer transition-colors duration-200 rounded px-1 -mx-1 ${isActive ? "bg-teal-100 text-teal-900" : "hover:bg-slate-100"}`,
              children: [
                sentence.de,
                " "
              ]
            }
          ),
          isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "block mt-2 mb-3 p-3 bg-white border border-teal-100 rounded-xl text-base text-slate-600 shadow-sm animate-in fade-in zoom-in-95 duration-200", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-teal-600 mr-2", children: "RU:" }),
            sentence.ru
          ] })
        ] }, id);
      }) }, paragraph.id)) })
    ] });
  }
  function DialogsSection({ playTTS }) {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(dialogsData[0].id);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-teal-500" }),
        " Ситуативные диалоги"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-6 overflow-x-auto pb-2", children: dialogsData.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveDialog(d.id),
          className: `whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${activeDialog === d.id ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`,
          children: [
            d.title,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-2 text-xs opacity-70 border border-current rounded px-1", children: d.level })
          ]
        },
        d.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-100", children: dialogsData.find((d) => d.id === activeDialog).lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-6 last:mb-0 group", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold flex-shrink-0 border border-teal-200", children: line.speaker.charAt(0) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 relative group-hover:border-teal-200 transition-colors", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-sm text-slate-500", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playTTS(line.de),
                className: "text-slate-400 hover:text-teal-500 opacity-0 group-hover:opacity-100 transition-opacity",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium mb-2", children: line.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-slate-100 mb-2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: line.ru })
        ] })
      ] }) }, idx)) })
    ] });
  }
  function QuizSection() {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qIdx, aIdx) => {
      if (showResults) return;
      setAnswers({ ...answers, [qIdx]: aIdx });
    };
    const calculateScore = () => {
      let score = 0;
      quizData.forEach((q, i) => {
        if (answers[i] === q.correct) score++;
      });
      return score;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "text-teal-500" }),
          " Проверка знаний"
        ] }),
        showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full font-bold", children: [
          calculateScore(),
          " / ",
          quizData.length,
          " Верно"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: quizData.map((q, qIdx) => {
        const isAnswered = answers[qIdx] !== void 0;
        const isCorrect = answers[qIdx] === q.correct;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-2xl p-6 border border-slate-100 shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-bold text-slate-800 mb-4", children: [
            qIdx + 1,
            ". ",
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: q.options.map((opt, oIdx) => {
            let btnClass = "w-full text-left p-4 rounded-xl border transition-all duration-200 ";
            if (!showResults) {
              btnClass += answers[qIdx] === oIdx ? "bg-teal-50 border-teal-500 text-teal-900 ring-1 ring-teal-500" : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700";
            } else {
              if (oIdx === q.correct) {
                btnClass += "bg-green-100 border-green-500 text-green-900 font-medium";
              } else if (answers[qIdx] === oIdx) {
                btnClass += "bg-red-50 border-red-300 text-red-900";
              } else {
                btnClass += "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
              }
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => handleSelect(qIdx, oIdx),
                className: btnClass,
                disabled: showResults,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                  showResults && oIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18, className: "text-green-600" }),
                  showResults && answers[qIdx] === oIdx && oIdx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18, className: "text-red-500" })
                ] })
              },
              oIdx
            );
          }) }),
          showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-4 p-4 rounded-xl border ${isCorrect ? "bg-green-50 border-green-100" : "bg-orange-50 border-orange-100"} animate-in fade-in slide-in-from-top-2`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-700 leading-relaxed", children: q.explanation }) })
        ] }, qIdx);
      }) }),
      !showResults && Object.keys(answers).length === quizData.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          className: "mt-8 w-full bg-slate-800 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-900 transition-colors shadow-lg shadow-slate-900/20",
          children: "Проверить ответы"
        }
      ),
      showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => {
            setAnswers({});
            setShowResults(false);
          },
          className: "mt-8 w-full bg-teal-100 text-teal-800 py-4 rounded-2xl font-bold text-lg hover:bg-teal-200 transition-colors",
          children: "Пройти заново"
        }
      )
    ] });
  }
  function ChatSection({ playTTS }) {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(personas[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "ai",
        text: activePersona.id === "lukas" ? "Hey, hast du gesehen, was diese neuen Fast-Fashion-Brands schon wieder abziehen? Es ist einfach nur krank." : activePersona.id === "weber" ? "Guten Tag. Wie kann ich Ihnen bezüglich unserer neuen Kollektionen weiterhelfen?" : "Hallo! Interessierst du dich für nachhaltige Mode? Frag mich gerne alles über Fairtrade!"
      }]);
    }, [activePersona]);
    (0, import_react4.useEffect)(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);
    const sendMessage = async () => {
      if (!input.trim() || isLoading) return;
      const userMsg = { role: "user", text: input };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsLoading(true);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
        const historyParts = messages.map((m) => ({ text: m.text }));
        historyParts.push({ text: input });
        const payload = {
          contents: [{ parts: historyParts }],
          systemInstruction: { parts: [{ text: activePersona.prompt }] }
        };
        const data = await fetchWithRetry(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const aiResponseText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiResponseText) {
          setMessages((prev) => [...prev, { role: "ai", text: aiResponseText }]);
        } else {
          throw new Error("No response text");
        }
      } catch (error) {
        console.error("Chat API Error:", error);
        setMessages((prev) => [...prev, { role: "ai", text: "Entschuldigung, es gab einen technischen Fehler. Bitte versuche es später noch einmal.", isError: true }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col h-[600px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-slate-800 flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "text-teal-500" }),
          " Ролевой чат-симулятор"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 overflow-x-auto pb-2", children: personas.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => !isLoading && setActivePersona(p),
            className: `flex items-center gap-2 px-4 py-2 rounded-xl border transition-all whitespace-nowrap ${activePersona.id === p.id ? "bg-white border-teal-500 shadow-sm ring-1 ring-teal-500" : "bg-slate-50 border-slate-200 hover:bg-white text-slate-500"}`,
            children: [
              p.icon,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `font-medium ${activePersona.id === p.id ? "text-slate-800" : ""}`, children: p.name })
            ]
          },
          p.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/50 border border-slate-200 rounded-3xl overflow-hidden flex flex-col relative backdrop-blur-md", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 p-4 overflow-y-auto space-y-4", children: [
          messages.map((msg, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] rounded-2xl p-4 shadow-sm relative group ${msg.role === "user" ? "bg-teal-600 text-white rounded-br-sm" : `bg-white border border-slate-100 rounded-bl-sm text-slate-800 ${msg.isError ? "border-red-300 bg-red-50" : ""}`}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed", children: msg.text }),
            msg.role === "ai" && !msg.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playTTS(msg.text, activePersona.voice),
                className: "absolute -right-10 top-2 p-2 bg-white rounded-full text-slate-400 hover:text-teal-500 shadow-sm border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity",
                title: "Прослушать",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
              }
            )
          ] }) }, i)),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 rounded-2xl rounded-bl-sm p-4 text-slate-500 flex gap-2 items-center w-24", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-teal-400 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-teal-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-teal-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-white border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "form",
          {
            onSubmit: (e) => {
              e.preventDefault();
              sendMessage();
            },
            className: "flex gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  placeholder: "Antworte auf Deutsch (B2-C1)...",
                  className: "flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-slate-800 placeholder:text-slate-400",
                  disabled: isLoading
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "submit",
                  disabled: !input.trim() || isLoading,
                  className: "bg-slate-800 hover:bg-slate-900 disabled:bg-slate-300 text-white p-3 rounded-xl transition-colors flex items-center justify-center",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20 })
                }
              )
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-center text-slate-400 mt-2", children: "Общайтесь на немецком языке. Реплики собеседника написаны заранее: отвечайте вслух или письменно." })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
