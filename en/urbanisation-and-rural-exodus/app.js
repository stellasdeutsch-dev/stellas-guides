/* urbanisation-and-rural-exodus */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var BrainCircuit = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData4 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData4.node;
  var Briefcase = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building-complex.mjs
  var __iconData5 = {
    name: "building-complex",
    size: 24,
    node: [
      ["path", { d: "M10 12h4", key: "a56b0p" }],
      ["path", { d: "M10 8h4", key: "1sr2af" }],
      ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
      [
        "path",
        {
          d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
          key: "secmi2"
        }
      ],
      ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16", key: "16ra0t" }]
    ],
    aliases: ["building-2"]
  };
  __iconData5.node;
  var BuildingComplex = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData6 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData6.node;
  var ChevronDown = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData7 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData7.node;
  var ChevronUp = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData8 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData8.node;
  var CircleCheck = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData9 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData9.node;
  var CircleX = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coins.mjs
  var __iconData10 = {
    name: "coins",
    size: 24,
    node: [
      ["path", { d: "M13.744 17.736a6 6 0 1 1-7.48-7.48", key: "bq4yh3" }],
      ["path", { d: "M15 6h1v4", key: "11y1tn" }],
      ["path", { d: "m6.134 14.768.866-.5 2 3.464", key: "17snzx" }],
      ["circle", { cx: "16", cy: "8", r: "6", key: "14bfc9" }]
    ]
  };
  __iconData10.node;
  var Coins = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var FileText = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData12 = {
    name: "house",
    size: 24,
    node: [
      ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
      [
        "path",
        {
          d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
          key: "r6nss1"
        }
      ]
    ],
    aliases: ["home"]
  };
  __iconData12.node;
  var House = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData13 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData13.node;
  var LoaderCircle = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var MapPin = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData15 = {
    name: "message-square",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
          key: "18887p"
        }
      ]
    ]
  };
  __iconData15.node;
  var MessageSquare = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Play = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData17 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData17.node;
  var RefreshCw = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Send = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square.mjs
  var __iconData19 = {
    name: "square",
    size: 24,
    node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
  };
  __iconData19.node;
  var Square = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tram-front.mjs
  var __iconData20 = {
    name: "tram-front",
    size: 24,
    node: [
      ["rect", { width: "16", height: "16", x: "4", y: "3", rx: "2", key: "1wxw4b" }],
      ["path", { d: "M4 11h16", key: "mpoxn0" }],
      ["path", { d: "M12 3v8", key: "1h2ygw" }],
      ["path", { d: "m8 19-2 3", key: "13i0xs" }],
      ["path", { d: "m18 22-2-3", key: "1p0ohu" }],
      ["path", { d: "M8 15h.01", key: "a7atzg" }],
      ["path", { d: "M16 15h.01", key: "rnfrdf" }]
    ],
    aliases: ["train"]
  };
  __iconData20.node;
  var TramFront = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tree-pine.mjs
  var __iconData21 = {
    name: "tree-pine",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z",
          key: "1r03ky"
        }
      ],
      ["path", { d: "M12 22v-3", key: "kmzjlo" }]
    ]
  };
  __iconData21.node;
  var TreePine = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData22 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData22.node;
  var TrendingUp = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData24 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData24.node;
  var Users = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData25 = {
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
  __iconData25.node;
  var Volume2 = createLucideIcon(__iconData25);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5) => {
    const delays = [1e3, 2e3, 4e3, 8e3, 16e3];
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await sleep(delays[i]);
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const binaryString = atob(pcmData);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const buffer = new ArrayBuffer(44 + bytes.length);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + bytes.length, true);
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
    view.setUint32(40, bytes.length, true);
    const dataView = new Uint8Array(buffer, 44);
    dataView.set(bytes);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var currentAudio = null;
  var playTTS = async (text, voice = "Kore", setIsPlaying) => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    setIsPlaying(true);
    try {
      const response = await fetchWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
            },
            model: "gemini-2.5-flash-preview-tts"
          })
        }
      );
      const pcmData = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (pcmData) {
        const wavBlob = pcmToWav(pcmData, 24e3);
        const audioUrl = URL.createObjectURL(wavBlob);
        const audio = new Audio(audioUrl);
        currentAudio = audio;
        audio.onended = () => setIsPlaying(false);
        audio.onerror = () => setIsPlaying(false);
        audio.play();
      } else {
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setIsPlaying(false);
    }
  };
  var VOCABULARY_WORDS = [
    { word: "die Landflucht", tr: "rural exodus (people leaving the countryside for the city)", ipa: "/ˈlantˌflʊxt/", icon: "TreePine", examples: [{ de: "Die zunehmende Landflucht führt zur Verödung ganzer Landstriche.", ru: "The growing rural exodus is leaving whole stretches of land deserted." }, { de: "Um der Landflucht entgegenzuwirken, müssen Arbeitsplätze geschaffen werden.", ru: "To counteract the rural exodus, jobs have to be created." }] },
    { word: "die Urbanisierung", tr: "urbanization", ipa: "/ˌʊʁbaniˈziːʁʊŋ/", icon: "Building2", examples: [{ de: "Die Urbanisierung ist ein globaler Megatrend des 21. Jahrhunderts.", ru: "Urbanization is a global megatrend of the 21st century." }] },
    { word: "der Ballungsraum", tr: "metropolitan area, densely populated region", ipa: "/ˈbalʊŋsˌʁaʊ̯m/", icon: "MapPin", examples: [{ de: "In Ballungsräumen wie dem Ruhrgebiet ist die Verkehrsdichte enorm hoch.", ru: "In metropolitan areas like the Ruhr region, traffic density is extremely high." }] },
    { word: "die Gentrifizierung", tr: "gentrification (neighborhoods get renovated and pricier)", ipa: "/ˌdʒɛntʁifiˈt͡siːʁʊŋ/", icon: "TrendingUp", examples: [{ de: "Die Gentrifizierung zwingt einkommensschwache Familien, ihre angestammten Viertel zu verlassen.", ru: "Gentrification forces low-income families to leave the neighborhoods they have long called home." }] },
    { word: "die Infrastruktur", tr: "infrastructure", ipa: "/ˈɪnfʁastʁʊkˌtuːɐ̯/", icon: "Train", examples: [{ de: "Eine gut ausgebaute Infrastruktur ist essenziell für die Attraktivität ländlicher Räume.", ru: "Well-developed infrastructure is essential for making rural areas attractive." }] },
    { word: "der Pendler", tr: "commuter", ipa: "/ˈpɛndlɐ/", icon: "Briefcase", examples: [{ de: "Tausende Pendler stehen jeden Morgen im Stau auf dem Weg in die Metropole.", ru: "Every morning, thousands of commuters sit in traffic on their way into the big city." }] },
    { word: "die Immobilienblase", tr: "real estate bubble", ipa: "/ɪmoˈbiːli̯ənˌblaːzə/", icon: "AlertTriangle", examples: [{ de: "Experten warnen vor dem Platzen einer Immobilienblase in Großstädten wie München.", ru: "Experts warn that a real estate bubble could burst in big cities like Munich." }] },
    { word: "der Wohnraummangel", tr: "housing shortage", ipa: "/ˈvoːnʁaʊ̯mˌmaŋl̩/", icon: "Home", examples: [{ de: "Der eklatante Wohnraummangel treibt die Mieten in unbezahlbare Höhen.", ru: "The glaring housing shortage is driving rents to unaffordable heights." }] },
    { word: "die Lebenshaltungskosten", tr: "cost of living", ipa: "/ˈleːbn̩sˌhaltʊŋsˌkɔstn̩/", icon: "Coins", examples: [{ de: "Die Lebenshaltungskosten in der Innenstadt sind für viele junge Menschen kaum noch zu stemmen.", ru: "For many young people, the cost of living downtown is barely manageable anymore." }] },
    { word: "die Mietpreisbremse", tr: "rent cap (limit on rent increases)", ipa: "/ˈmiːtpʁaɪ̯sˌbʁɛmzə/", icon: "TrendingUp", examples: [{ de: "Die Einführung der Mietpreisbremse hat bisher nicht den gewünschten Effekt erzielt.", ru: "The introduction of the rent cap hasn't had the desired effect so far." }] },
    { word: "der Speckgürtel", tr: "commuter belt, wealthy suburbs around a big city", ipa: "/ˈʃpɛkˌɡʏʁtl̩/", icon: "MapPin", examples: [{ de: "Viele junge Familien ziehen in den Speckgürtel, weil sie sich die Stadt nicht mehr leisten können.", ru: "Many young families are moving to the commuter belt because they can no longer afford the city." }] },
    { word: "die Abwanderung", tr: "out-migration, people moving away", ipa: "/ˈapˌvandəʁʊŋ/", icon: "Users", examples: [{ de: "Die Abwanderung von Fachkräften ist ein gravierendes Problem für die ländliche Wirtschaft.", ru: "The out-migration of skilled workers is a serious problem for the rural economy." }] },
    { word: "die Verstädterung", tr: "urban growth (the process of cities expanding)", ipa: "/fɛɐ̯ˈʃtɛtəʁʊŋ/", icon: "Building2", examples: [{ de: "Die rasante Verstädterung stellt die Stadtplaner vor immense Herausforderungen.", ru: "Rapid urban growth presents city planners with immense challenges." }] },
    { word: "der demografische Wandel", tr: "demographic change", ipa: "/demoˈɡʁaːfɪʃɐ ˈvandl̩/", icon: "Users", examples: [{ de: "Der demografische Wandel führt zu einer Überalterung der Bevölkerung auf dem Land.", ru: "Demographic change is leading to an aging population in the countryside." }] },
    { word: "die Nahversorgung", tr: "local supply (stores and services nearby)", ipa: "/ˈnaːfɛɐ̯ˌzɔʁɡʊŋ/", icon: "Home", examples: [{ de: "In vielen Dörfern ist die Nahversorgung nicht mehr gewährleistet, da Supermärkte schließen.", ru: "In many villages, local supply is no longer guaranteed because supermarkets are closing." }] },
    { word: "die Landwirtschaft", tr: "agriculture", ipa: "/ˈlantvɪʁtʃaft/", icon: "TreePine", examples: [{ de: "Die moderne Landwirtschaft benötigt immer weniger Arbeitskräfte, was die Landflucht beschleunigt.", ru: "Modern agriculture needs fewer and fewer workers, which speeds up the rural exodus." }] },
    { word: "die Entvölkerung", tr: "depopulation", ipa: "/ɛntˈfœlkəʁʊŋ/", icon: "Users", examples: [{ de: "Einige Regionen in Ostdeutschland kämpfen massiv mit der Entvölkerung.", ru: "Some regions in eastern Germany are struggling badly with depopulation." }] },
    { word: "das Ballungszentrum", tr: "urban hub", ipa: "/ˈbalʊŋsˌt͡sɛntʁʊm/", icon: "Building2", examples: [{ de: "Berlin ist ein Magnet und fungiert als zentrales Ballungszentrum für Start-ups.", ru: "Berlin is a magnet and serves as a central urban hub for start-ups." }] },
    { word: "der Mietwucher", tr: "rent gouging (illegally high rent)", ipa: "/ˈmiːtˌvuːxɐ/", icon: "Coins", examples: [{ de: "Gegen Mietwucher muss gesetzlich strenger vorgegangen werden.", ru: "Tougher legal action has to be taken against rent gouging." }] },
    { word: "das Landleben", tr: "country life", ipa: "/ˈlantˌleːbn̩/", icon: "Home", examples: [{ de: "Viele sehnen sich nach der Idylle des Landlebens, unterschätzen aber oft die Nachteile.", ru: "Many people long for the idyll of country life but often underestimate its downsides." }] }
  ];
  var VOCABULARY_PHRASES = [
    { word: "aus allen Nähten platzen", tr: "to be bursting at the seams (overcrowded)", ipa: "/aʊ̯s ˈalən ˈnɛːtn̩ ˈplat͡sn̩/", icon: "AlertTriangle", examples: [{ de: "Die Metropolen platzen aus allen Nähten, es fehlt an Wohnraum und Kitaplätzen.", ru: "The big cities are bursting at the seams; there's a lack of housing and daycare spots." }] },
    { word: "auf dem Land versauern", tr: "to rot away in the sticks (colloquial)", ipa: "/aʊ̯f deːm lant fɛɐ̯ˈzaʊ̯ɐn/", icon: "TreePine", examples: [{ de: "Viele Jugendliche haben Angst, auf dem Land zu versauern, weil es dort kaum Freizeitangebote gibt.", ru: "Many teenagers are afraid of rotting away in the sticks because there's hardly anything to do there in their free time." }] },
    { word: "die Miete nicht mehr aufbringen können", tr: "to no longer be able to come up with the rent", ipa: "/diː ˈmiːtə nɪçt meːɐ̯ ˈaʊ̯fbʁɪŋən ˈkœnən/", icon: "Coins", examples: [{ de: "Immer mehr Durchschnittsverdiener können die exorbitanten Mieten im Zentrum nicht mehr aufbringen.", ru: "More and more people on average incomes can no longer come up with the exorbitant rents downtown." }] },
    { word: "ins Umland ziehen", tr: "to move to the outskirts", ipa: "/ɪns ˈʊmlant ˈt͡siːən/", icon: "MapPin", examples: [{ de: "Aus Kostengründen sind wir gezwungen, ins Umland zu ziehen und täglich zu pendeln.", ru: "For cost reasons, we're forced to move to the outskirts and commute every day." }] },
    { word: "der Verdrängungswettbewerb auf dem Wohnungsmarkt", tr: "cutthroat competition (being squeezed out) on the housing market", ipa: "/deːɐ̯ fɛɐ̯ˈdʁɛŋʊŋsvɛtbəvɛʁp aʊ̯f deːm ˈvoːnʊŋsmaʁkt/", icon: "TrendingUp", examples: [{ de: "Der Verdrängungswettbewerb auf dem Wohnungsmarkt trifft vor allem Alleinerziehende und Senioren.", ru: "The cutthroat competition on the housing market hits single parents and seniors hardest." }] },
    { word: "die Anbindung an den Nahverkehr", tr: "public transit connections", ipa: "/diː ˈanbɪndʊŋ an deːn ˈnaːfɛɐ̯keːɐ̯/", icon: "Train", examples: [{ de: "Eine gute Anbindung an den Nahverkehr ist das wichtigste Kriterium bei der Wohnungssuche im Vorort.", ru: "Good public transit connections are the most important criterion when looking for an apartment in the suburbs." }] },
    { word: "unbezahlbarer Wohnraum", tr: "unaffordable housing", ipa: "/ˈʊnbət͡saːlbaːʁɐ ˈvoːnʁaʊ̯m/", icon: "Home", examples: [{ de: "Unbezahlbarer Wohnraum in Großstädten führt zu einer sozialen Spaltung der Gesellschaft.", ru: "Unaffordable housing in big cities is leading to a social divide." }] },
    { word: "die Landflucht stoppen", tr: "to stop the rural exodus", ipa: "/diː ˈlantflʊxt ˈʃtɔpn̩/", icon: "Users", examples: [{ de: "Die Politik diskutiert Maßnahmen, um die Landflucht endlich zu stoppen und Dörfer wiederzubeleben.", ru: "Politicians are discussing measures to finally stop the rural exodus and bring villages back to life." }] },
    { word: "in die Stadt flüchten", tr: "to flee to the city", ipa: "/ɪn diː ʃtat ˈflʏçtn̩/", icon: "Building2", examples: [{ de: "Mangels beruflicher Perspektiven flüchten viele Schulabgänger in die Stadt.", ru: "For lack of career prospects, many school graduates flee to the city." }] },
    { word: "ein Leben in der Provinz", tr: "life in the provinces", ipa: "/aɪ̯n ˈleːbn̩ ɪn deːɐ̯ pʁoˈvɪnt͡s/", icon: "TreePine", examples: [{ de: "Ein Leben in der Provinz bietet zwar Ruhe, erfordert aber oft ein eigenes Auto.", ru: "Life in the provinces does offer peace and quiet, but it often requires having your own car." }] },
    { word: "die ländlichen Räume stärken", tr: "to strengthen rural areas", ipa: "/diː ˈlɛntlɪçən ˈʁɔɪ̯mə ˈʃtɛʁkn̩/", icon: "MapPin", examples: [{ de: "Um gleichwertige Lebensverhältnisse zu schaffen, müssen wir die ländlichen Räume massiv stärken.", ru: "To create equal living conditions, we have to strengthen rural areas on a massive scale." }] },
    { word: "die Stadtflucht antreten", tr: "to leave the city for the country (urban flight)", ipa: "/diː ˈʃtatflʊxt ˈantʁeːtn̩/", icon: "Train", examples: [{ de: "Seit der Pandemie haben einige Familien beschlossen, die Stadtflucht anzutreten und aufs Land zu ziehen.", ru: "Since the pandemic, some families have decided to leave the city and move to the country." }] },
    { word: "der Mangel an Fachkräften auf dem Land", tr: "shortage of skilled workers in rural areas", ipa: "/deːɐ̯ ˈmaŋl̩ an ˈfaxkʁɛftn̩ aʊ̯f deːm lant/", icon: "Briefcase", examples: [{ de: "Der Mangel an Fachkräften auf dem Land bedroht die Existenz vieler mittelständischer Unternehmen.", ru: "The shortage of skilled workers in rural areas threatens the existence of many medium-sized companies." }] },
    { word: "die soziale Durchmischung", tr: "social mix (diversity in a neighborhood)", ipa: "/diː zoˈt͡si̯aːlə ˈdʊʁçmɪʃʊŋ/", icon: "Users", examples: [{ de: "Durch extrem hohe Mieten geht die soziale Durchmischung in den Szenevierteln zunehmend verloren.", ru: "Because of extremely high rents, trendy neighborhoods are increasingly losing their social mix." }] },
    { word: "die explodierenden Immobilienpreise", tr: "skyrocketing real estate prices", ipa: "/diː ɛksploˈdiːʁəndən ɪmoˈbiːli̯ənpʁaɪ̯zə/", icon: "TrendingUp", examples: [{ de: "Die explodierenden Immobilienpreise machen den Traum vom Eigenheim für viele unerreichbar.", ru: "Skyrocketing real estate prices put the dream of owning a home out of reach for many." }] }
  ];
  var READING_TEXT = [
    [
      { de: "Das Phänomen der Urbanisierung prägt die Entwicklung moderner Gesellschaften seit Beginn der Industrialisierung.", ru: "The phenomenon of urbanization has shaped the development of modern societies since the beginning of industrialization." },
      { de: "Doch in den letzten Jahrzehnten hat sich dieser Trend, insbesondere in hochentwickelten Ländern wie Deutschland, nochmals drastisch beschleunigt.", ru: "Yet in recent decades, this trend has once again accelerated drastically, especially in highly developed countries like Germany." },
      { de: "Junge Menschen ziehen in Scharen in die Metropolen, angelockt von vielfältigen Bildungsangeboten, attraktiven Karrierechancen und einem pulsierenden kulturellen Leben.", ru: "Young people are moving to the big cities in droves, drawn by a wide range of educational opportunities, attractive career prospects, and a vibrant cultural life." },
      { de: "Die Folge dieser massenhaften Zuwanderung ist jedoch, dass die Ballungsräume sprichwörtlich aus allen Nähten platzen.", ru: "The result of this mass influx, however, is that metropolitan areas are proverbially bursting at the seams." }
    ],
    [
      { de: "Die Kehrseite dieser Medaille ist die fortschreitende Gentrifizierung ganzer Stadtviertel.", ru: "The flip side of the coin is the ongoing gentrification of entire neighborhoods." },
      { de: "Ehemals bezahlbare Wohnquartiere wandeln sich zu exklusiven Wohnanlagen für Besserverdienende, was eine drastische Erhöhung der Mietpreise nach sich zieht.", ru: "Once-affordable residential areas are turning into exclusive housing complexes for high earners, which brings a drastic rise in rents." },
      { de: "Der Verdrängungswettbewerb auf dem Wohnungsmarkt zwingt einkommensschwächere Bevölkerungsschichten und selbst die Mittelschicht zunehmend dazu, in den Speckgürtel oder noch weiter ins Umland auszuweichen.", ru: "The cutthroat competition on the housing market is increasingly forcing lower-income groups, and even the middle class, to move to the commuter belt or even farther out." },
      { de: "Dies wiederum führt zu einem enormen Anstieg des Pendlerverkehrs, was sowohl die Infrastruktur als auch die Umwelt massiv belastet.", ru: "This in turn leads to an enormous increase in commuter traffic, which puts a massive strain on both the infrastructure and the environment." }
    ],
    [
      { de: "Parallel zur Verstädterung vollzieht sich in den ländlichen Räumen eine oft schmerzhafte Entwicklung: die Landflucht.", ru: "Alongside urban growth, an often painful development is taking place in rural areas: the rural exodus." },
      { de: "Dörfer und Kleinstädte kämpfen mit der Abwanderung der jungen, gut ausgebildeten Generation, was langfristig zu einer Überalterung und Entvölkerung ganzer Landstriche führt.", ru: "Villages and small towns are struggling with the departure of the young, well-educated generation, which in the long run leads to the aging and depopulation of whole regions." },
      { de: "Die Konsequenzen sind fatal: Schulen müssen wegen Schülermangels schließen, die ärztliche Versorgung dünnt aus und die lokale Nahversorgung bricht weg, da sich Supermärkte und Geschäfte mangels Kaufkraft nicht mehr rentieren.", ru: "The consequences are dire: schools have to close for lack of students, medical care is thinning out, and local supply is collapsing because supermarkets and stores are no longer profitable without enough purchasing power." }
    ],
    [
      { de: "Um gleichwertige Lebensverhältnisse zu gewährleisten, ist die Politik gefordert, Gegenmaßnahmen zu ergreifen.", ru: "To ensure equal living conditions, politicians are called on to take countermeasures." },
      { de: "Einerseits muss in den Großstädten durch sozialen Wohnungsbau und wirksame Instrumente wie eine verschärfte Mietpreisbremse bezahlbarer Wohnraum geschaffen und erhalten werden.", ru: "On the one hand, affordable housing has to be created and preserved in the big cities through public housing construction and effective tools such as a stricter rent cap." },
      { de: "Andererseits gilt es, die ländlichen Regionen durch massive Investitionen in die digitale Infrastruktur, den Ausbau des öffentlichen Nahverkehrs und die gezielte Förderung regionaler Wirtschaftskreisläufe wieder attraktiver zu gestalten.", ru: "On the other hand, rural regions have to be made more attractive again through massive investment in digital infrastructure, the expansion of public transit, and targeted support for regional economies." }
    ]
  ];
  var DIALOGS = {
    basic: [
      { speaker: "Anna", de: "Sag mal, Lukas, hast du schon eine Wohnung in München gefunden?", ru: "Tell me, Lukas, have you found an apartment in Munich yet?" },
      { speaker: "Lukas", de: "Nein, leider nicht. Der Wohnraummangel dort ist echt extrem. Alles ist furchtbar teuer.", ru: "No, unfortunately not. The housing shortage there is really extreme. Everything is terribly expensive." },
      { speaker: "Anna", de: "Ich weiß. Meine Cousine wohnt im Speckgürtel und muss jeden Tag eine Stunde pendeln.", ru: "I know. My cousin lives in the commuter belt and has to commute an hour every day." },
      { speaker: "Lukas", de: "Vielleicht sollte ich auch lieber im Umland suchen. Die Lebenshaltungskosten in der Innenstadt kann ich mir als Student nicht leisten.", ru: "Maybe I should look on the outskirts too. As a student, I can't afford the cost of living downtown." }
    ],
    medium: [
      { speaker: "Mieter Herr Müller", de: "Guten Tag, Frau Schneider. Ich rufe wegen der angekündigten Mieterhöhung an. 15 Prozent mehr – das sprengt mein Budget völlig.", ru: "Hello, Ms. Schneider. I'm calling about the rent increase you announced. 15 percent more: that completely blows my budget." },
      { speaker: "Vermieterin Fr. Schneider", de: "Herr Müller, Sie wissen doch, wie sich das Viertel entwickelt hat. Die Gentrifizierung bringt eben auch höhere Immobilienpreise mit sich. Wir passen uns nur dem Mietspiegel an.", ru: "Mr. Müller, you know how the neighborhood has developed. Gentrification simply brings higher real estate prices with it. We're only adjusting to the local rent index." },
      { speaker: "Mieter Herr Müller", de: "Aber es gibt doch die Mietpreisbremse! Ich fürchte, diese Erhöhung ist nicht rechtmäßig. Die soziale Durchmischung hier geht komplett verloren, wenn Normalverdiener verdrängt werden.", ru: "But there's a rent cap! I'm afraid this increase isn't legal. The social mix here will be completely lost if people on normal incomes are pushed out." },
      { speaker: "Vermieterin Fr. Schneider", de: "Wir haben in den letzten Jahren umfassend saniert. Daher greift die Bremse in diesem Fall nicht. Ich bedaure das, aber der Markt diktiert nun mal die Preise.", ru: "We've done extensive renovations over the past few years, so the cap doesn't apply in this case. I regret that, but it's the market that dictates the prices." }
    ],
    advanced: [
      { speaker: "Moderator", de: "Herr Dr. Klein, Kritiker werfen der Regierung vor, die ländlichen Räume systematisch vernachlässigt zu haben, was die Landflucht erst befeuert hat.", ru: "Dr. Klein, critics accuse the government of having systematically neglected rural areas, which is what fueled the rural exodus in the first place." },
      { speaker: "Dr. Klein (Politiker)", de: "Das weise ich entschieden zurück. Wir investieren Milliarden in den Breitbandausbau, um Telearbeit zu fördern und so das Landleben auch für junge Fachkräfte wieder attraktiv zu machen.", ru: "I firmly reject that. We are investing billions in broadband expansion to promote remote work and make country life attractive again for young professionals too." },
      { speaker: "Frau Berger (Soziologin)", de: "Breitband allein reicht aber nicht, wenn gleichzeitig die ärztliche Nahversorgung wegbricht und Schulen geschlossen werden! Wir erleben eine gefährliche Entvölkerung, die durch reine Symbolpolitik nicht zu stoppen ist.", ru: "But broadband alone isn't enough when local medical care is collapsing and schools are being closed at the same time! We are seeing a dangerous depopulation that purely symbolic politics can't stop." },
      { speaker: "Dr. Klein (Politiker)", de: "Sie verkennen die demografischen Realitäten, Frau Berger. Wir können den Strukturwandel nicht aufhalten, sondern ihn nur abfedern. Eine flächendeckende Subventionierung unwirtschaftlicher Infrastruktur ist haushaltspolitisch nicht vertretbar.", ru: "You're misjudging the demographic realities, Ms. Berger. We can't stop structural change, only cushion it. Subsidizing unprofitable infrastructure across the board can't be justified in terms of budget policy." }
    ]
  };
  var QUIZ_QUESTIONS = [
    {
      question: "Which word best describes the process in which old, inexpensive neighborhoods are renovated but become unaffordable for the people who used to live there?",
      options: ["Die Verstädterung", "Die Gentrifizierung", "Die Landflucht", "Der demografische Wandel"],
      correctAnswer: 1,
      explanation: "Correct! “Die Gentrifizierung” (gentrification) is a key C1 term for the redevelopment of run-down urban neighborhoods, which leads to higher housing prices and the displacement (Verdrängung) of low-income residents. “Verstädterung” is simply the growth of cities."
    },
    {
      question: "Choose the grammatically correct continuation: “Immer mehr junge Menschen ziehen in die Städte, ...”",
      options: ["um bessere Karrierechancen zu haben.", "damit bessere Karrierechancen zu haben.", "für bessere Karrierechancen haben.", "weil bessere Karrierechancen zu haben."],
      correctAnswer: 0,
      explanation: "Correct: “um ... zu haben” (in order to have). This is an infinitive clause of purpose. “Damit” is used when the subjects of the main and subordinate clauses are different (for example: Eltern ziehen in die Stadt, damit ihre Kinder bessere Schulen besuchen können)."
    },
    {
      question: "What does the expression “aus allen Nähten platzen” mean in the context of urbanization?",
      options: ["The city is actively developing and building.", "The city's infrastructure is crumbling with age.", "The city is overcrowded and lacks space and resources.", "The real estate market is going through a crisis."],
      correctAnswer: 2,
      explanation: "Great! “Aus allen Nähten platzen” is a vivid idiom, literally “to burst at all the seams.” Applied to cities, it means extreme overcrowding, when the infrastructure (subway, roads, housing) can no longer cope with the flow of people."
    },
    {
      question: "Which term from the text describes the aging of the population, which is felt especially strongly in villages?",
      options: ["Die Immobilienblase", "Die Nahversorgung", "Der Ballungsraum", "Der demografische Wandel"],
      correctAnswer: 3,
      explanation: "Correct. “Der demografische Wandel” (demographic change) includes falling birth rates and rising life expectancy, which leads to an aging society (Überalterung), especially in rural areas that young people are leaving."
    },
    {
      question: "Fill in the right preposition: “Die Mieter protestieren _____ die drastische Mieterhöhung.”",
      options: ["für", "über", "gegen", "um"],
      correctAnswer: 2,
      explanation: "Correct! The verb “protestieren” takes the preposition “gegen” (Akkusativ): to protest against something (protestieren gegen die Mieterhöhung)."
    },
    {
      question: "How do you translate the compound noun “Verdrängungswettbewerb”?",
      options: ["Architectural design contest", "Contest for the right to move", "Cutthroat competition (pushing others out of the market)", "Waiting list for housing"],
      correctAnswer: 2,
      explanation: "Exactly! “Der Wettbewerb” is competition, “die Verdrängung” is displacement, pushing out. Together they form an economic and sociological term for fierce competition in which stronger players (for example, wealthy tenants) push out weaker ones."
    }
  ];
  var CHAT_ROLES = [
    { id: "mayor", name: "Herr Weber", desc: "Mayor of a small, dying town (formal, Sie, worried)", prompt: "Du bist Herr Weber, der Bürgermeister eines kleinen, von Landflucht bedrohten Dorfes. Du sprichst formell (Sie), bist besorgt um die Zukunft deiner Gemeinde, die schließenden Schulen und den Ärztemangel. Dein Sprachniveau ist C1. Antworte in 2-3 kurzen Sätzen." },
    { id: "realtor", name: "Lukas", desc: "Young real estate agent from Berlin (informal, du, talks prices)", prompt: "Du bist Lukas, ein junger, dynamischer Immobilienmakler in Berlin. Du sprichst informell (du), benutzt moderne Begriffe, bist stressresistent und redest oft über Gentrifizierung, explodierende Preise und lukrative Objekte im Speckgürtel. Dein Sprachniveau ist B2-C1. Antworte in 2-3 kurzen Sätzen." },
    { id: "sociologist", name: "Dr. Schmidt", desc: "Urban sociologist (formal, Sie, analytical)", prompt: "Du bist Dr. Schmidt, eine renommierte Stadtsoziologin. Du sprichst formell (Sie) und sehr analytisch. Du beleuchtest die sozialen Folgen der Urbanisierung (soziale Spaltung, Verdrängung) aus einer akademischen Perspektive. Dein Sprachniveau ist C1. Antworte in 2-3 kurzen Sätzen." }
  ];
  var Card = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden ${className}`, children });
  var PlayButton = ({ text, voice, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          playTTS(text, voice, setIsPlaying);
        },
        disabled: isPlaying,
        className: `p-2 rounded-full hover:bg-indigo-50 transition-colors text-indigo-600 disabled:opacity-50 ${className}`,
        title: "Listen",
        children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
      }
    );
  };
  var VocabularyTab = () => {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("words");
    const IconMap = { Building2: BuildingComplex, TreePine, TrendingUp, MapPin, Home: House, Users, Coins, Train: TramFront, Briefcase, AlertTriangle: TriangleExclamationPoint };
    const VocabItem = ({ item }) => {
      const [isOpen, setIsOpen] = (0, import_react4.useState)(false);
      const ItemIcon = IconMap[item.icon] || BookOpen;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "mb-4 transition-all duration-300", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50",
            onClick: () => setIsOpen(!isOpen),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIcon, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-gray-800 flex items-center gap-2", children: [
                    item.word,
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: item.word, voice: "Fenrir" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-gray-500 font-medium", children: [
                    item.ipa,
                    " • ",
                    item.tr
                  ] })
                ] })
              ] }),
              isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-6 h-6 text-gray-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-6 h-6 text-gray-400" })
            ]
          }
        ),
        isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-5 pb-5 pt-2 border-t border-gray-100 bg-gray-50/50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-sm font-bold text-gray-400 uppercase tracking-wider mb-3", children: "Usage examples (C1)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-4 rounded-2xl shadow-sm border border-gray-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-800 font-medium text-lg leading-snug mb-1", children: ex.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 text-sm", children: ex.ru })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: ex.de, voice: "Kore", className: "shrink-0 bg-gray-50" })
          ] }) }, idx)) })
        ] })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-center mb-8 bg-gray-100 p-1.5 rounded-2xl inline-flex mx-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveSection("words"),
            className: `px-6 py-2.5 rounded-xl font-semibold transition-all ${activeSection === "words" ? "bg-white shadow-sm text-indigo-600" : "text-gray-500 hover:text-gray-700"}`,
            children: "Words (20)"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveSection("phrases"),
            className: `px-6 py-2.5 rounded-xl font-semibold transition-all ${activeSection === "phrases" ? "bg-white shadow-sm text-indigo-600" : "text-gray-500 hover:text-gray-700"}`,
            children: "Phrases (15)"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: (activeSection === "words" ? VOCABULARY_WORDS : VOCABULARY_PHRASES).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabItem, { item }, idx)) })
    ] });
  };
  var ReadingTab = () => {
    const [activeSentenceId, setActiveSentenceId] = (0, import_react4.useState)(null);
    const [isPlayingFull, setIsPlayingFull] = (0, import_react4.useState)(false);
    const fullText = READING_TEXT.map((p) => p.map((s) => s.de).join(" ")).join("\n\n");
    const playFullText = async () => {
      if (isPlayingFull) {
        if (currentAudio) {
          currentAudio.pause();
          currentAudio = null;
        }
        setIsPlayingFull(false);
        return;
      }
      await playTTS(fullText, "Charon", setIsPlayingFull);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-8 md:p-10 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8 pb-6 border-b border-gray-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-gray-800", children: "Die Stadt und das Land im Wandel" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mt-1", children: "Authentic article • B2-C1" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: playFullText,
              className: "flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2.5 rounded-2xl font-semibold hover:bg-indigo-100 transition-colors",
              children: isPlayingFull ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-4 h-4" }),
                " Stop"
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4" }),
                " Play Article"
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg text-gray-800 leading-relaxed space-y-6 font-medium", children: READING_TEXT.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph.map((sentence, sIdx) => {
          const id = `${pIdx}-${sIdx}`;
          const isActive = activeSentenceId === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "span",
              {
                onClick: () => setActiveSentenceId(isActive ? null : id),
                className: `cursor-pointer transition-colors duration-200 ${isActive ? "bg-indigo-100 text-indigo-900 rounded" : "hover:bg-gray-100"}`,
                children: [
                  sentence.de,
                  " "
                ]
              }
            ),
            isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block my-3 p-4 bg-indigo-50 rounded-2xl text-indigo-900 text-base font-normal shadow-sm border border-indigo-100 animate-in fade-in zoom-in-95 duration-200", children: sentence.ru })
          ] }, sIdx);
        }) }, pIdx)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-gray-400 mt-6 text-sm", children: "Tap any sentence to see a professional translation." })
    ] });
  };
  var DialogsTab = () => {
    const [level, setLevel] = (0, import_react4.useState)("basic");
    const levels = [
      { id: "basic", label: "Basic (B1-B2)", desc: "Everyday chat about moving" },
      { id: "medium", label: "Intermediate (B2)", desc: "Talking to the landlady" },
      { id: "advanced", label: "Advanced (C1)", desc: "Political debate" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8", children: levels.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setLevel(l.id),
          className: `p-4 rounded-3xl text-left transition-all duration-300 ${level === l.id ? "bg-indigo-600 text-white shadow-lg scale-105" : "bg-white text-gray-600 hover:bg-gray-50"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-lg mb-1", children: l.label }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm ${level === l.id ? "text-indigo-200" : "text-gray-400"}`, children: l.desc })
          ]
        },
        l.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { className: "p-6 md:p-8 bg-gray-50/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[level].map((turn, idx) => {
        const isLeft = idx % 2 === 0;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isLeft ? "items-start" : "items-end"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-gray-400 uppercase tracking-wide mb-1 px-2", children: turn.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] md:max-w-[75%] rounded-3xl p-5 shadow-sm relative group ${isLeft ? "bg-white rounded-tl-none border border-gray-100" : "bg-indigo-500 text-white rounded-tr-none"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg leading-snug mb-2 font-medium", children: turn.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${isLeft ? "text-gray-500" : "text-indigo-100"}`, children: turn.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 -right-12 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: turn.de, voice: isLeft ? "Kore" : "Fenrir" }) })
          ] })
        ] }, idx);
      }) }) })
    ] });
  };
  var QuizTab = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qIdx, oIdx) => {
      if (showResults) return;
      setAnswers({ ...answers, [qIdx]: oIdx });
    };
    const calculateScore = () => {
      let score = 0;
      QUIZ_QUESTIONS.forEach((q, i) => {
        if (answers[i] === q.correctAnswer) score++;
      });
      return score;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-3xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500", children: !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      QUIZ_QUESTIONS.map((q, qIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-6 md:p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-gray-800 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-indigo-400 mr-2", children: [
            qIdx + 1,
            "."
          ] }),
          q.question
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, oIdx) => {
          const isSelected = answers[qIdx] === oIdx;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(qIdx, oIdx),
              className: `w-full text-left p-4 rounded-2xl font-medium transition-all duration-200 border-2 ${isSelected ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-transparent bg-gray-50 text-gray-700 hover:bg-gray-100"}`,
              children: opt
            },
            oIdx
          );
        }) })
      ] }, qIdx)),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          disabled: Object.keys(answers).length < QUIZ_QUESTIONS.length,
          className: "w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg disabled:opacity-50 hover:bg-indigo-700 transition-colors shadow-lg",
          children: "Check results"
        }
      )
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-in zoom-in-95 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "p-8 text-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-2", children: "Your result" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-6xl font-black mb-4", children: [
          calculateScore(),
          " / ",
          QUIZ_QUESTIONS.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setAnswers({});
              setShowResults(false);
            },
            className: "bg-white text-indigo-600 px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors inline-flex items-center gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }),
              " Try again"
            ]
          }
        )
      ] }),
      QUIZ_QUESTIONS.map((q, qIdx) => {
        const userAnswer = answers[qIdx];
        const isCorrect = userAnswer === q.correctAnswer;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: `p-6 border-l-8 ${isCorrect ? "border-green-500" : "border-red-500"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-gray-800 mb-4", children: q.question }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mb-1", children: "Your answer:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: `font-medium flex items-center gap-2 ${isCorrect ? "text-green-600" : "text-red-600"}`, children: [
              isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5" }),
              q.options[userAnswer]
            ] })
          ] }),
          !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mb-1", children: "Correct answer:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "font-medium text-green-600 flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5" }),
              " ",
              q.options[q.correctAnswer]
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50 p-4 rounded-2xl text-gray-700 text-sm leading-relaxed border border-gray-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-gray-900 block mb-1", children: "Explanation:" }),
            q.explanation
          ] })
        ] }, qIdx);
      })
    ] }) });
  };
  var ChatTab = () => {
    const [selectedRoleId, setSelectedRoleId] = (0, import_react4.useState)("realtor");
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    const activeRole = CHAT_ROLES.find((r) => r.id === selectedRoleId);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "model",
        text: `Hallo! Ich bin ${activeRole.name}. Worüber ${activeRole.id === "realtor" ? "möchtest du" : "möchten Sie"} im Zusammenhang mit Stadt- und Landentwicklung sprechen?`
      }]);
    }, [selectedRoleId]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);
    const handleSend = async () => {
      if (!input.trim() || isTyping) return;
      const userText = input;
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userText }]);
      setIsTyping(true);
      try {
        const history = messages.map((m) => ({
          role: m.role === "model" ? "model" : "user",
          parts: [{ text: m.text }]
        }));
        history.push({ role: "user", parts: [{ text: userText }] });
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: history,
              systemInstruction: { parts: [{ text: activeRole.prompt }] },
              generationConfig: { temperature: 0.7 }
            })
          }
        );
        const aiText = response?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          setMessages((prev) => [...prev, { role: "model", text: aiText }]);
        } else {
          setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, es gab einen Fehler bei der Verbindung." }]);
        }
      } catch (error) {
        console.error("Chat API Error:", error);
        setMessages((prev) => [...prev, { role: "model", text: "Netzwerkfehler. Bitte versuchen Sie es später noch einmal." }]);
      } finally {
        setIsTyping(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto h-[70vh] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide", children: CHAT_ROLES.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setSelectedRoleId(role.id),
          className: `flex-shrink-0 px-4 py-3 rounded-2xl text-left border-2 transition-all ${selectedRoleId === role.id ? "border-indigo-500 bg-white shadow-md" : "border-transparent bg-gray-100 hover:bg-gray-200"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-gray-800", children: role.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-gray-500 mt-1 max-w-[200px] truncate", children: role.desc })
          ]
        },
        role.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "flex-1 flex flex-col overflow-hidden bg-gray-50/50 border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-4 md:p-6 space-y-6", children: [
          messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex items-end gap-2 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`, children: [
            msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mb-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-5 h-5 text-indigo-600" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-3xl shadow-sm text-base leading-relaxed relative group ${msg.role === "user" ? "bg-indigo-600 text-white rounded-br-sm" : "bg-white border border-gray-100 text-gray-800 rounded-bl-sm"}`, children: [
              msg.text,
              msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 -right-12 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, { text: msg.text, voice: activeRole.id === "sociologist" ? "Kore" : "Zephyr" }) })
            ] })
          ] }) }, idx)),
          isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-end gap-2 max-w-[85%]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mb-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-5 h-5 text-indigo-600" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-gray-100 p-4 rounded-3xl rounded-bl-sm shadow-sm flex gap-1 items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce", style: { animationDelay: "0ms" } }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce", style: { animationDelay: "150ms" } }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce", style: { animationDelay: "300ms" } })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-gray-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                value: input,
                onChange: (e) => setInput(e.target.value),
                onKeyDown: (e) => e.key === "Enter" && handleSend(),
                placeholder: "Write a message in German...",
                className: "w-full bg-gray-100 border-transparent rounded-full py-4 pl-6 pr-14 text-gray-800 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none",
                disabled: isTyping
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: isTyping || !input.trim(),
                className: "absolute right-2 p-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-xs text-gray-400 mt-3", children: "Write in German at B2-C1 level. The replies are written in advance: say your part out loud or type it." })
        ] })
      ] })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImgUrl, setHeroImgUrl] = (0, import_react4.useState)("");
    const [isImgLoading, setIsImgLoading] = (0, import_react4.useState)(true);
    const TABS = [
      { id: "vocab", label: "Vocabulary", icon: BookOpen },
      { id: "reading", label: "Reading", icon: FileText },
      { id: "dialogs", label: "Dialogues", icon: MessageSquare },
      { id: "quiz", label: "Quiz", icon: BrainCircuit },
      { id: "chat", label: "Chat practice", icon: Bot }
    ];
    (0, import_react4.useEffect)(() => {
      const generateImage = async () => {
        try {
          const response = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: { prompt: "Pixar Surrealism style illustration showing the contrast between a bustling modern futuristic bright city on the left and a quiet beautiful deserted cozy green village on the right, wide angle, high quality, soft lighting" },
                parameters: { sampleCount: 1 }
              })
            }
          );
          if (response?.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImgUrl(`data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Image gen error", error);
        } finally {
          setIsImgLoading(false);
        }
      };
      generateImage();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "pt-12 pb-8 px-6 md:px-12 relative overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-2 text-indigo-500 font-bold tracking-widest uppercase text-sm", children: "German B2-C1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight", children: [
          "Urbanisierung ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-400 font-light", children: "&" }),
          " Landflucht"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-500 max-w-2xl mb-10 leading-relaxed", children: "Dive into advanced vocabulary on urbanization, rising housing prices, and the rural exodus." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full h-48 md:h-64 rounded-[2rem] overflow-hidden relative shadow-2xl bg-indigo-900", children: [
          isImgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-indigo-100/50 backdrop-blur-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 text-indigo-600 animate-spin" }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImgUrl, alt: "Urban vs Rural", className: "w-full h-full object-cover opacity-90" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent pointer-events-none" })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-0 z-50 bg-gray-50/80 backdrop-blur-xl border-b border-gray-200/50 mb-8 pt-4 pb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-5xl mx-auto px-4 overflow-x-auto scrollbar-hide", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start md:justify-center gap-2 min-w-max", children: TABS.map((tab) => {
        const Icon2 = tab.icon;
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-5 py-3 rounded-full font-bold transition-all duration-300 ${isActive ? "bg-indigo-600 text-white shadow-md scale-105" : "bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-800"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-5 h-5" }),
              tab.label
            ]
          },
          tab.id
        );
      }) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "px-4 md:px-12 min-h-[60vh]", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularyTab, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingTab, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsTab, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizTab, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatTab, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "py-12 text-center text-gray-400 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium tracking-wide", children: "Made in 2026 by Stellas Language" }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
