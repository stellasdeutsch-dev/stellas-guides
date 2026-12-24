/* working-from-home */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var BrainCircuit = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData3 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData3.node;
  var Briefcase = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building-complex.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var BuildingComplex = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData5 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData5.node;
  var ChevronDown = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData6 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData6.node;
  var ChevronUp = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData9 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData9.node;
  var Clock = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData10 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData10.node;
  var Globe = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/house.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var House = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/info.mjs
  var __iconData12 = {
    name: "info",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 16v-4", key: "1dtifu" }],
      ["path", { d: "M12 8h.01", key: "e9boi3" }]
    ]
  };
  __iconData12.node;
  var Info = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/laptop.mjs
  var __iconData13 = {
    name: "laptop",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
          key: "1pdavp"
        }
      ],
      ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
    ]
  };
  __iconData13.node;
  var Laptop = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var MessageSquare = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mic.mjs
  var __iconData15 = {
    name: "mic",
    size: 24,
    node: [
      ["path", { d: "M12 19v3", key: "npa21l" }],
      ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
      ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
    ]
  };
  __iconData15.node;
  var Mic = createLucideIcon(__iconData15);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Send = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData18 = {
    name: "shield",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ]
    ]
  };
  __iconData18.node;
  var Shield = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/tree-pine.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var TreePine = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData20 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData20.node;
  var User = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var Volume2 = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var Zap = createLucideIcon(__iconData22);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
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
    const chunkSize = 36 + dataSize;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) view.setUint8(offset + i, string.charCodeAt(i));
    };
    writeString(0, "RIFF");
    view.setUint32(4, chunkSize, true);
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
    const pcmArray = new Uint8Array(pcmData);
    for (let i = 0; i < dataSize; i++) view.setUint8(44 + i, pcmArray[i]);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var VOCABULARY = [
    // Слова
    { id: "v1", term: "die Telearbeit", tr: "/ˈteːləˌʔaʁbaɪ̯t/", type: "word", icon: Laptop, translation: "remote work", examples: [{ de: "Die Telearbeit hat sich als fester Bestandteil der modernen Arbeitswelt etabliert.", ru: "Remote work has established itself as a permanent part of today's working world." }] },
    { id: "v2", term: "die Entgrenzung", tr: "/ɛntˈɡʁɛntsʊŋ/", type: "word", icon: Zap, translation: "blurring of boundaries", examples: [{ de: "Ein großes Risiko des Homeoffices ist die Entgrenzung von Berufs- und Privatleben.", ru: "A major risk of working from home is that the line between professional and private life gets blurred." }] },
    { id: "v3", term: "das Pendeln", tr: "/ˈpɛndl̩n/", type: "word", icon: Clock, translation: "commuting", examples: [{ de: "Durch den Verzicht auf das tägliche Pendeln sparen Arbeitnehmer enorm viel Zeit.", ru: "By skipping the daily commute, employees save an enormous amount of time." }] },
    { id: "v4", term: "die Kohlenstoffdioxidemission", tr: "/ˈkoːlənʃtɔfdiɔˌksiːtʔemiˈsi̯oːn/", type: "word", icon: TreePine, translation: "carbon dioxide emissions", examples: [{ de: "Weniger Verkehr führt unweigerlich zu einer Senkung der Kohlenstoffdioxidemissionen.", ru: "Less traffic inevitably leads to lower carbon dioxide emissions." }] },
    { id: "v5", term: "die ständige Erreichbarkeit", tr: "/ˈʃtɛndɪɡə ɛɐ̯ˈʁaɪ̯çbaʁkaɪ̯t/", type: "word", icon: Clock, translation: "constant availability", examples: [{ de: "Die ständige Erreichbarkeit per E-Mail kann zu psychischer Erschöpfung führen.", ru: "Being constantly available by email can lead to mental exhaustion." }] },
    { id: "v6", term: "die Produktivitätssteigerung", tr: "/pʁodʊktiˈviːtɛːtsˌʃtaɪ̯ɡəʁʊŋ/", type: "word", icon: Briefcase, translation: "increase in productivity", examples: [{ de: "Viele Unternehmen verzeichnen eine unerwartete Produktivitätssteigerung bei Mitarbeitern im Heimbüro.", ru: "Many companies are seeing an unexpected increase in productivity among employees who work from home." }] },
    { id: "v7", term: "die Vereinsamung", tr: "/fɛɐ̯ˈʔaɪ̯nzaːmʊŋ/", type: "word", icon: User, translation: "loneliness / isolation", examples: [{ de: "Ohne den physischen Kontakt zu Kollegen droht auf Dauer eine soziale Vereinsamung.", ru: "Without physical contact with colleagues, there is a long-term risk of social isolation." }] },
    { id: "v8", term: "die Work-Life-Balance", tr: "/wœːɐ̯k laɪ̯f ˈbæl.əns/", type: "word", icon: Zap, translation: "work-life balance", examples: [{ de: "Eine gesunde Work-Life-Balance ist für die Burnout-Prävention unabdingbar.", ru: "A healthy work-life balance is essential for preventing burnout." }] },
    { id: "v9", term: "ortsunabhängig", tr: "/ˈɔʁtsʔʊnʔapˌhɛŋɪç/", type: "word", icon: Globe, translation: "location-independent", examples: [{ de: "Als digitaler Nomade arbeitet er völlig ortsunabhängig und reist um die Welt.", ru: "As a digital nomad, he works from wherever he likes and travels the world." }] },
    { id: "v10", term: "die Infrastruktur", tr: "/ˈɪnfʁastʁʊkˌtuːɐ̯/", type: "word", icon: BuildingComplex, translation: "infrastructure", examples: [{ de: "Der ländliche Raum benötigt eine bessere digitale Infrastruktur für effizientes Arbeiten.", ru: "Rural areas need better digital infrastructure for people to work efficiently." }] },
    { id: "v11", term: "die Betriebskosten", tr: "/bəˈtʁiːpsˌkɔstn̩/", type: "word", icon: BuildingComplex, translation: "operating costs (of a company)", examples: [{ de: "Durch kleinere Büroflächen lassen sich die Betriebskosten drastisch senken.", ru: "Smaller office spaces make it possible to cut operating costs drastically." }] },
    { id: "v12", term: "die Eigenverantwortung", tr: "/ˈaɪ̯ɡn̩fɛɐ̯ˌʔantvɔʁtʊŋ/", type: "word", icon: Shield, translation: "personal responsibility", examples: [{ de: "Mobiles Arbeiten erfordert ein hohes Maß an Eigenverantwortung und Disziplin.", ru: "Mobile work calls for a high degree of personal responsibility and discipline." }] },
    { id: "v13", term: "verschwimmen", tr: "/fɛɐ̯ˈʃvɪmən/", type: "word", icon: Zap, translation: "to blur / to become blurred", examples: [{ de: "Im Homeoffice verschwimmen die Grenzen zwischen Arbeit und Freizeit zusehends.", ru: "When you work from home, the boundaries between work and free time become increasingly blurred." }] },
    { id: "v14", term: "die Burnout-Prävention", tr: "/ˈbœːɐ̯naʊ̯t pʁɛvɛnˈtsi̯oːn/", type: "word", icon: Shield, translation: "burnout prevention", examples: [{ de: "Arbeitgeber müssen neue Konzepte zur Burnout-Prävention im digitalen Zeitalter entwickeln.", ru: "Employers need to develop new approaches to burnout prevention in the digital age." }] },
    { id: "v15", term: "die Flexibilisierung", tr: "/flɛksibiliˈziːʁʊŋ/", type: "word", icon: Zap, translation: "making things more flexible", examples: [{ de: "Die Flexibilisierung der Arbeitszeiten kommt besonders Eltern zugute.", ru: "More flexible working hours are especially helpful for parents." }] },
    { id: "v16", term: "unabdingbar", tr: "/ˈʊnʔapˌdɪŋbaːɐ̯/", type: "word", icon: Info, translation: "indispensable / essential", examples: [{ de: "Ein schnelles Internet ist für Videokonferenzen schlichtweg unabdingbar.", ru: "Fast internet is simply indispensable for video conferences." }] },
    { id: "v17", term: "die Kernarbeitszeit", tr: "/ˈkɛʁnʔaʁbaɪ̯tsˌtsaɪ̯t/", type: "word", icon: Clock, translation: "core working hours (when everyone has to be available)", examples: [{ de: "Trotz flexibler Gestaltung gibt es eine Kernarbeitszeit von 10 bis 14 Uhr.", ru: "Despite the flexible setup, there are core working hours from 10 a.m. to 2 p.m." }] },
    { id: "v18", term: "der digitale Nomade", tr: "/diɡiˈtaːlɐ noˈmaːdə/", type: "word", icon: Globe, translation: "digital nomad", examples: [{ de: "Immer mehr junge Menschen wählen den Lebensstil eines digitalen Nomaden.", ru: "More and more young people are choosing the lifestyle of a digital nomad." }] },
    { id: "v19", term: "die Ablenkung", tr: "/ˈapˌlɛŋkʊŋ/", type: "word", icon: Zap, translation: "distraction", examples: [{ de: "Die familiäre Umgebung birgt oft unerwartete Ablenkungen während der Arbeitszeit.", ru: "Being around family often brings unexpected distractions during working hours." }] },
    { id: "v20", term: "die Kosteneinsparung", tr: "/ˈkɔstn̩ˌʔaɪ̯nʃpaːʁʊŋ/", type: "word", icon: Briefcase, translation: "cost savings", examples: [{ de: "Die Kosteneinsparung ist für viele Unternehmen das Hauptargument für Remote-Work.", ru: "For many companies, cost savings are the main argument for remote work." }] },
    // Фразы
    { id: "p1", term: "Beruf und Privatleben unter einen Hut bringen", tr: "/bəˈʁuːf ʊnt pʁiˈvaːtˌleːbn̩ ˈʊntɐ ˈaɪ̯nən huːt ˈbʁɪŋən/", type: "phrase", icon: Zap, translation: "to juggle work and private life", examples: [{ de: "Für viele Mütter ist es eine Herausforderung, Beruf und Privatleben unter einen Hut zu bringen.", ru: "For many mothers, juggling work and private life is a challenge." }] },
    { id: "p2", term: "Feierabend machen", tr: "/ˈfaɪ̯ɐˌʔaːbn̩t ˈmaxən/", type: "phrase", icon: House, translation: "to finish work for the day", examples: [{ de: "Es ist wichtig, auch im Heimbüro pünktlich Feierabend zu machen.", ru: "Even when you work from home, it's important to finish work on time." }] },
    { id: "p3", term: "eine Grenze ziehen", tr: "/ˈaɪ̯nə ˈɡʁɛntsə ˈtsiːən/", type: "phrase", icon: Shield, translation: "to draw a line", examples: [{ de: "Man muss klare Grenzen ziehen, um nicht auszubrennen.", ru: "You have to draw clear lines if you don't want to burn out." }] },
    { id: "p4", term: "auf lange Sicht", tr: "/aʊ̯f ˈlaŋə zɪçt/", type: "phrase", icon: Clock, translation: "in the long run", examples: [{ de: "Auf lange Sicht könnte der Mangel an sozialem Austausch problematisch werden.", ru: "In the long run, the lack of social interaction could become a problem." }] },
    { id: "p5", term: "Fluch und Segen zugleich", tr: "/fluːx ʊnt ˈzeːɡn̩ tsʊˈɡlaɪ̯x/", type: "phrase", icon: Info, translation: "a blessing and a curse at the same time", examples: [{ de: "Die ständige Vernetzung ist für Arbeitnehmer oft Fluch und Segen zugleich.", ru: "For employees, being constantly connected is often a blessing and a curse at the same time." }] },
    { id: "p6", term: "aus dem Homeoffice arbeiten", tr: "/aʊ̯s deːm ˈhoʊ̯mˌʔɔfɪs ˈaʁbaɪ̯tn̩/", type: "phrase", icon: House, translation: "to work from home", examples: [{ de: "Ich werde morgen voraussichtlich aus dem Homeoffice arbeiten.", ru: "I'll probably be working from home tomorrow." }] },
    { id: "p7", term: "die Umwelt entlasten", tr: "/diː ˈʊmvɛlt ɛntˈlastn̩/", type: "phrase", icon: TreePine, translation: "to ease the burden on the environment", examples: [{ de: "Weniger Dienstreisen entlasten die Umwelt spürbar.", ru: "Fewer business trips noticeably ease the burden on the environment." }] },
    { id: "p8", term: "sich die Zeit frei einteilen", tr: "/zɪç diː tsaɪ̯t fʁaɪ̯ ˈaɪ̯nˌtaɪ̯lən/", type: "phrase", icon: Clock, translation: "to organize your own time", examples: [{ de: "Der größte Vorteil ist, dass ich mir meine Zeit frei einteilen kann.", ru: "The biggest advantage is that I can organize my own time." }] },
    { id: "p9", term: "im ständigen Austausch stehen", tr: "/ɪm ˈʃtɛndɪɡn̩ ˈaʊ̯sˌtaʊ̯ʃ ˈʃteːən/", type: "phrase", icon: MessageSquare, translation: "to be in constant contact", examples: [{ de: "Wir stehen über Chat-Tools im ständigen Austausch mit dem Team.", ru: "We are in constant contact with the team through chat tools." }] },
    { id: "p10", term: "den Stecker ziehen", tr: "/deːn ˈʃtɛkɐ ˈtsiːən/", type: "phrase", icon: Zap, translation: "to unplug (literally: to pull the plug)", examples: [{ de: "Am Wochenende muss man einfach mal den Stecker ziehen.", ru: "On the weekend, you sometimes just have to unplug." }] },
    { id: "p11", term: "rund um die Uhr erreichbar sein", tr: "/ʁʊnt ʊm diː uːɐ̯ ɛɐ̯ˈʁaɪ̯çbaʁ zaɪ̯n/", type: "phrase", icon: Clock, translation: "to be available around the clock", examples: [{ de: "Niemand kann erwarten, dass Mitarbeiter rund um die Uhr erreichbar sind.", ru: "Nobody can expect employees to be available around the clock." }] },
    { id: "p12", term: "Fahrtkosten einsparen", tr: "/ˈfaːɐ̯tˌkɔstn̩ ˈaɪ̯nˌʃpaːʁən/", type: "phrase", icon: Briefcase, translation: "to save on travel costs", examples: [{ de: "Durch Telearbeit können Pendler erhebliche Fahrtkosten einsparen.", ru: "Thanks to remote work, commuters can save a considerable amount on travel costs." }] },
    { id: "p13", term: "räumliche Trennung aufheben", tr: "/ˈʁɔɪ̯mlɪçə ˈtʁɛnʊŋ ˈaʊ̯fˌheːbn̩/", type: "phrase", icon: House, translation: "to remove the physical separation", examples: [{ de: "Das Homeoffice hebt die räumliche Trennung von Arbeit und Wohnen auf.", ru: "Working from home removes the physical separation between work and home." }] },
    { id: "p14", term: "ins Gewicht fallen", tr: "/ɪns ɡəˈvɪçt ˈfalən/", type: "phrase", icon: Info, translation: "to carry weight / to matter", examples: [{ de: "Die eingesparten Mietkosten für Büros fallen bei großen Konzernen stark ins Gewicht.", ru: "For large corporations, the money saved on office rent carries a lot of weight." }] },
    { id: "p15", term: "die Kehrseite der Medaille", tr: "/diː ˈkeːɐ̯ˌzaɪ̯tə deːɐ̯ meˈdaljə/", type: "phrase", icon: Info, translation: "the other side of the coin", examples: [{ de: "Die drohende soziale Isolation ist die Kehrseite der Medaille.", ru: "The threat of social isolation is the other side of the coin." }] }
  ];
  var READING_TEXT = {
    title: "Die Ambivalenz der Telearbeit: Zwischen ökologischer Utopie und psychischer Belastung",
    paragraphs: [
      [
        { de: "Die Transformation der Arbeitswelt durch die Digitalisierung hat in den letzten Jahren, beschleunigt durch globale Krisen, eine beispiellose Dynamik erfahren.", ru: "In recent years, the transformation of the working world through digitalization, accelerated by global crises, has gained unprecedented momentum." },
        { de: "Das Homeoffice, einst ein Privileg weniger Branchen, ist zum neuen Standard avanciert.", ru: "Working from home, once the privilege of a few industries, has become the new standard." },
        { de: "Doch diese Entwicklung ist nicht unumstritten; sie gleicht vielmehr einem zweischneidigen Schwert, dessen Auswirkungen weitreichend und komplex sind.", ru: "Yet this development is not undisputed; it is more like a double-edged sword whose effects are far-reaching and complex." }
      ],
      [
        { de: "Einerseits bietet die ortsunabhängige Arbeit enorme ökologische und ökonomische Potenziale.", ru: "On the one hand, location-independent work offers enormous ecological and economic potential." },
        { de: "Der drastische Rückgang des Pendlerverkehrs führt zu einer signifikanten Reduzierung der Kohlenstoffdioxidemissionen und entlastet verstopfte städtische Infrastrukturen.", ru: "The drastic drop in commuter traffic leads to a significant reduction in carbon dioxide emissions and takes pressure off congested urban infrastructure." },
        { de: "Auf Unternehmensseite fallen eingesparte Betriebskosten für große Bürokomplexe stark ins Gewicht.", ru: "On the company side, the operating costs saved on large office complexes carry a lot of weight." },
        { de: "Zudem berichten viele Arbeitnehmer von einer gestiegenen Produktivität, da die Ablenkungen des Großraumbüros entfallen.", ru: "Many employees also report higher productivity, since the distractions of the open-plan office are gone." }
      ],
      [
        { de: "Andererseits darf die Kehrseite der Medaille nicht ignoriert werden.", ru: "On the other hand, the other side of the coin must not be ignored." },
        { de: "Die Entgrenzung von Arbeit und Privatleben birgt erhebliche psychische Risiken.", ru: "The blurring of work and private life carries considerable psychological risks." },
        { de: "Wenn der Küchentisch zum Schreibtisch wird, verschwimmen die räumlichen und zeitlichen Grenzen zusehends.", ru: "When the kitchen table becomes the desk, the boundaries of space and time become increasingly blurred." },
        { de: "Die Erwartung einer ständigen Erreichbarkeit erzeugt einen permanenten Druck, der es den Mitarbeitern erschwert, am Abend buchstäblich 'den Stecker zu ziehen' und zu regenerieren.", ru: "The expectation of constant availability creates permanent pressure, which makes it hard for employees to literally “pull the plug” in the evening and recover." }
      ],
      [
        { de: "Ein weiterer kritischer Aspekt ist der Verlust des sozialen Kittes innerhalb eines Unternehmens.", ru: "Another critical aspect is the loss of the “social glue” that holds a company together." },
        { de: "Spontane Interaktionen an der Kaffeemaschine, die oft als Katalysator für Innovationen dienen, lassen sich im digitalen Raum nur schwer künstlich reproduzieren.", ru: "Spontaneous interactions at the coffee machine, which often serve as a catalyst for innovation, are hard to reproduce artificially in the digital space." },
        { de: "Langfristig kann dieser Mangel an informellem Austausch zur Vereinsamung einzelner Mitarbeiter und zur Schwächung der Unternehmenskultur führen.", ru: "In the long term, this lack of informal exchange can leave individual employees isolated and weaken the company culture." }
      ],
      [
        { de: "Zusammenfassend lässt sich sagen, dass Telearbeit weder eine reine Utopie noch ein rein destruktives Konzept ist.", ru: "In summary, remote work is neither a pure utopia nor a purely destructive concept." },
        { de: "Um die Vorzüge zu nutzen und gleichzeitig die Risiken zu minimieren, bedarf es klarer struktureller Rahmenbedingungen.", ru: "To enjoy the benefits and minimize the risks at the same time, a clear structural framework is needed." },
        { de: "Hybride Modelle, die Präsenztage mit Homeoffice-Zeiten kombinieren, sowie eine bewusste Unternehmenskultur, die das Recht auf Unerreichbarkeit respektiert, scheinen der vielversprechendste Weg in die Zukunft der Arbeit zu sein.", ru: "Hybrid models that combine days in the office with time at home, along with a conscious company culture that respects the right to be unreachable, seem to be the most promising path into the future of work." }
      ]
    ]
  };
  var DIALOGS = [
    {
      level: "Basic",
      title: "Routine im Homeoffice",
      description: "Colleagues talk about work schedules and availability.",
      lines: [
        { speaker: "Anna", de: "Hallo Thomas, arbeitest du heute wieder aus dem Homeoffice?", ru: "Hi Thomas, are you working from home again today?" },
        { speaker: "Thomas", de: "Ja, genau. Ich versuche, meine konzentrierte Arbeit immer auf diese Tage zu legen. Im Büro ist mir oft zu viel Trubel.", ru: "Yes, exactly. I always try to save the work that needs concentration for these days. The office is often too hectic for me." },
        { speaker: "Anna", de: "Das verstehe ich gut. Wie handhabst du das mit der Erreichbarkeit? Bist du die ganze Zeit im Chat online?", ru: "I totally get that. How do you handle being available? Are you online in the chat the whole time?" },
        { speaker: "Thomas", de: 'Ich habe mir feste Blockzeiten eingerichtet. Vormittags bin ich für Meetings verfügbar, nachmittags stelle ich meinen Status oft auf "beschäftigt", um ungestört zu sein.', ru: 'I\'ve set up fixed time blocks. In the mornings I\'m available for meetings, and in the afternoons I often set my status to “busy” so I don\'t get disturbed.' }
      ]
    },
    {
      level: "Intermediate",
      title: "Verhandlung über Remote-Tage",
      description: "An employee talks to HR about getting more remote days.",
      lines: [
        { speaker: "Lukas", de: "Frau Müller, ich würde gerne mit Ihnen über die Möglichkeit sprechen, meine Telearbeitsquote auf drei Tage pro Woche zu erhöhen.", ru: "Ms. Müller, I'd like to talk to you about the possibility of increasing my remote work to three days a week." },
        { speaker: "HR (Frau Müller)", de: "Herr Schmidt, grundsätzlich befürworten wir flexible Modelle. Allerdings sehen die aktuellen Betriebsvereinbarungen maximal zwei Tage vor. Gibt es einen bestimmten Grund für Ihren Wunsch?", ru: "Mr. Schmidt, in principle we support flexible models. However, the current company agreements allow a maximum of two days. Is there a particular reason for your request?" },
        { speaker: "Lukas", de: "Mein tägliches Pendeln nimmt über zwei Stunden in Anspruch. Durch einen weiteren Tag im Homeoffice könnte ich meine Work-Life-Balance deutlich verbessern und gleichzeitig meine Produktivität steigern.", ru: "My daily commute takes more than two hours. With one more day at home, I could significantly improve my work-life balance and be more productive at the same time." },
        { speaker: "HR (Frau Müller)", de: "Das Argument der Fahrzeitersparnis leuchtet mir ein. Wir müssen jedoch sicherstellen, dass der Informationsfluss im Team nicht leidet. Ich werde das im nächsten Führungskräfte-Meeting ansprechen und eine Ausnahmeregelung prüfen.", ru: "The argument about saving travel time makes sense to me. However, we have to make sure that the flow of information in the team doesn't suffer. I'll bring it up at the next management meeting and look into making an exception." }
      ]
    },
    {
      level: "Advanced",
      title: "Konfliktbewältigung: Entgrenzung",
      description: "A manager talks to an employee about overwork and missing boundaries.",
      lines: [
        { speaker: "Chef (Herr Weber)", de: "Markus, ich habe gesehen, dass Sie gestern wieder Mails um 23 Uhr verschickt haben. Mir fällt auf, dass sich das in letzter Zeit häuft.", ru: "Markus, I saw that you sent emails at 11 p.m. again yesterday. I've noticed that this has been happening more and more lately." },
        { speaker: "Markus", de: "Ich weiß, Herr Weber. Es ist im Moment einfach sehr viel los. Da die räumliche Trennung zwischen Büro und Wohnzimmer fehlt, fällt es mir oft schwer, am Abend rechtzeitig den Stecker zu ziehen.", ru: "I know, Mr. Weber. There's just a lot going on at the moment. Since there's no physical separation between office and living room, I often find it hard to switch off in time in the evening." },
        { speaker: "Chef (Herr Weber)", de: "Das ist genau diese Entgrenzung, vor der die Betriebspsychologen immer warnen. Diese ständige Erreichbarkeit ist auf lange Sicht nicht gesund und führt unweigerlich zum Burnout.", ru: "That is exactly the blurring of boundaries that occupational psychologists always warn about. In the long run, this constant availability isn't healthy and inevitably leads to burnout." },
        { speaker: "Markus", de: "Sie haben recht. Fluch und Segen zugleich. Ich schätze die Flexibilität, aber ich verliere allmählich das Gefühl für Feierabend. Haben Sie einen Ratschlag für mich?", ru: "You're right. A blessing and a curse at the same time. I appreciate the flexibility, but I'm gradually losing my sense of when the workday ends. Do you have any advice for me?" },
        { speaker: "Chef (Herr Weber)", de: "Wir müssen klare Grenzen ziehen. Ich erwarte nicht, dass Sie nach 18 Uhr antworten. Wir richten Ihnen ab morgen technische Blockaden für den E-Mail-Server in den Randzeiten ein. Die Eigenverantwortung darf nicht in Selbstausbeutung enden.", ru: "We have to draw clear lines. I don't expect you to reply after 6 p.m. Starting tomorrow, we'll block your access to the email server outside working hours. Personal responsibility must not end in self-exploitation." }
      ]
    }
  ];
  var QUIZ_QUESTIONS = [
    {
      id: 1,
      question: 'Was ist eine häufige psychologische Folge der "Entgrenzung" im Homeoffice?',
      options: [
        "A) Eine Senkung der Kohlenstoffdioxidemissionen",
        'B) Die Unfähigkeit, am Abend abzuschalten ("den Stecker zu ziehen")',
        "C) Eine verbesserte Infrastruktur im ländlichen Raum"
      ],
      correctAnswer: 1,
      explanation: 'The correct answer is B. “Entgrenzung” means that the line between work and rest disappears. This creates psychological pressure and makes it impossible to switch off (“den Stecker zu ziehen”). Option A is about ecology, C is about infrastructure.'
    },
    {
      id: 2,
      question: "Welches Wort beschreibt das Phänomen, dass Mitarbeiter nach Feierabend nicht aufhören zu arbeiten?",
      options: [
        "A) Die Eigenverantwortung",
        "B) Die ständige Erreichbarkeit",
        "C) Das Pendeln"
      ],
      correctAnswer: 1,
      explanation: 'The correct answer is B. “Die ständige Erreichbarkeit” (constant availability) describes a situation where an employee is expected to answer emails and calls outside working hours. “Das Pendeln” is commuting.'
    },
    {
      id: 3,
      question: 'Ergänzen Sie den Satz aus dem Text: "Das Homeoffice gleicht einem ___________ Schwert, dessen Auswirkungen komplex sind."',
      options: [
        "A) zweischneidigen",
        "B) scharfen",
        "C) digitalen"
      ],
      correctAnswer: 0,
      explanation: 'The correct answer is A. The idiom “ein zweischneidiges Schwert” (a double-edged sword) describes a situation that has both positive and negative sides.'
    },
    {
      id: 4,
      question: 'Was meint der Text mit dem "Verlust des sozialen Kittes"?',
      options: [
        "A) Den Verlust von finanziellen Boni.",
        "B) Die Schwächung des Zusammenhalts und informellen Austauschs unter Kollegen.",
        "C) Den Rückgang der Produktivität im Unternehmen."
      ],
      correctAnswer: 1,
      explanation: 'The correct answer is B. The metaphor “sozialer Kitt” (social glue) refers to the informal ties and spontaneous conversations between colleagues that get lost in remote work.'
    },
    {
      id: 5,
      question: "Grammatik: Welcher Satz im Konjunktiv II drückt eine irreale Bedingung passend zum Thema aus?",
      options: [
        "A) Wenn ich im Homeoffice arbeite, spare ich Zeit.",
        "B) Wenn das Unternehmen die räumliche Trennung aufheben würde, sänken die Betriebskosten drastisch.",
        "C) Das Unternehmen hat die Betriebskosten gesenkt, weil viele im Homeoffice arbeiteten."
      ],
      correctAnswer: 1,
      explanation: "The correct answer is B. This is a classic unreal conditional sentence (Irrealis). It uses the Konjunktiv II (würde aufheben -> sänken/würden sinken) to express a hypothetical situation in the present or future."
    },
    {
      id: 6,
      question: 'Welcher Ausdruck ist ein Synonym für "ortsunabhängig arbeiten"?',
      options: [
        "A) Beruf und Privatleben unter einen Hut bringen",
        "B) Remote arbeiten",
        "C) Feierabend machen"
      ],
      correctAnswer: 1,
      explanation: 'The correct answer is B. “Remote arbeiten” is borrowed straight from English and is a direct synonym for “ortsunabhängig arbeiten” (to work from anywhere). Expression A means juggling work and private life.'
    }
  ];
  var CHAT_PERSONAS = [
    {
      id: "boss",
      name: "Herr Weber (Abteilungsleiter)",
      role: 'Du bist Herr Weber, ein strenger, aber fairer Abteilungsleiter in einem mittelständischen Unternehmen. Du bist skeptisch gegenüber dem Homeoffice, da du Kontrollverlust fürchtest und glaubst, dass die Produktivität sinkt. Du siezt den User ("Sie"). Dein Sprachniveau ist C1, sehr formell und geschäftlich. Fokussiere dich auf Themen wie "Erreichbarkeit", "Kernarbeitszeit" und "Betriebskosten".',
      avatar: BuildingComplex,
      color: "bg-red-100 text-red-700",
      greeting: "Guten Tag. Ich hoffe, Ihr Homeoffice-Tag verläuft produktiv. Wie steht es um den aktuellen Projektstatus?"
    },
    {
      id: "colleague",
      name: "Laura (Kollegin / Digital Nomad)",
      role: 'Du bist Laura, eine freundliche, junge Kollegin. Du bist ein riesiger Fan von Remote Work, reist oft als "Digitale Nomadin" und genießt die Flexibilisierung. Du duzt den User ("du"). Dein Sprachniveau ist B2-C1, locker, modern, voller Anglizismen (Work-Life-Balance, Remote, Calls). Du sprichst oft über "Zeit frei einteilen" und "Umwelt entlasten".',
      avatar: Globe,
      color: "bg-green-100 text-green-700",
      greeting: "Hey! Na, auch im Homeoffice heute? Ich sitze gerade im Café und arbeite von hier. Wie läuft's bei dir?"
    },
    {
      id: "hr",
      name: "Dr. Schmidt (Betriebsärztin/HR)",
      role: 'Du bist Dr. Schmidt aus der Personalabteilung (HR/Betriebsarzt). Dein Fokus liegt auf der Gesundheit der Mitarbeiter, Burnout-Prävention und der Vermeidung von "Entgrenzung". Du siezt den User ("Sie"). Dein Sprachniveau ist C1, empathisch, beratend, psychologisch fundiert. Du warnst vor "ständiger Erreichbarkeit" und rätst dazu, "Grenzen zu ziehen".',
      avatar: Shield,
      color: "bg-blue-100 text-blue-700",
      greeting: "Guten Tag. Die HR-Abteilung führt derzeit eine Umfrage zum Wohlbefinden im Homeoffice durch. Schaffen Sie es, am Abend gut abzuschalten?"
    }
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isPlayingAudio, setIsPlayingAudio] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const [expandedVocab, setExpandedVocab] = (0, import_react4.useState)(null);
    const [quizState, setQuizState] = (0, import_react4.useState)({});
    const [chatPersona, setChatPersona] = (0, import_react4.useState)(CHAT_PERSONAS[0]);
    const [chatMessages, setChatMessages] = (0, import_react4.useState)([{ role: "assistant", text: CHAT_PERSONAS[0].greeting }]);
    const [chatInput, setChatInput] = (0, import_react4.useState)("");
    const [isChatLoading, setIsChatLoading] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      generateHeroImage();
    }, []);
    const generateHeroImage = async () => {
      try {
        const response = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            instances: { prompt: "A beautiful Pixar style 3D illustration of a modern, cozy home office setup inside a glowing glass bubble, with a bustling city and green nature visible outside, symbolizing the balance between ecology, economy, and remote work. Soft lighting, pastel colors, UI design background." },
            parameters: { sampleCount: 1 }
          })
        });
        if (response && response.predictions && response.predictions[0]) {
          setHeroImage(`data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`);
        }
      } catch (e) {
        console.error("Image generation failed:", e);
      }
    };
    const playTTS = async (text, voiceName = "Kore") => {
      if (isPlayingAudio && audioRef.current) {
        audioRef.current.pause();
        setIsPlayingAudio(false);
      }
      setIsPlayingAudio(true);
      try {
        const response = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
            },
            model: "gemini-2.5-flash-preview-tts"
          })
        });
        const audioBase64 = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (audioBase64) {
          const binaryString = window.atob(audioBase64);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBlob = pcmToWav(bytes.buffer, 24e3);
          const audioUrl = URL.createObjectURL(wavBlob);
          audioRef.current = new Audio(audioUrl);
          audioRef.current.onended = () => setIsPlayingAudio(false);
          audioRef.current.play();
        } else {
          setIsPlayingAudio(false);
        }
      } catch (error) {
        console.error("TTS failed:", error);
        setIsPlayingAudio(false);
      }
    };
    const handleChatSubmit = async (e) => {
      e.preventDefault();
      if (!chatInput.trim()) return;
      const userMessage = chatInput;
      setChatInput("");
      setChatMessages((prev) => [...prev, { role: "user", text: userMessage }]);
      setIsChatLoading(true);
      const history = chatMessages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.text }]
      }));
      history.push({ role: "user", parts: [{ text: userMessage }] });
      const systemPrompt = `${chatPersona.role}
Du befindest dich in einem Chat-Simulator zum Deutschlernen (Niveau B2-C1). Antworte IMMER auf Deutsch. Halte deine Antworten relativ kurz (max 2-3 Sätze), authentisch für deine Rolle und verwende fortgeschrittenen Wortschatz zum Thema Telearbeit/Homeoffice.`;
      try {
        const response = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: history,
            systemInstruction: { parts: [{ text: systemPrompt }] }
          })
        });
        const replyText = response?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) {
          setChatMessages((prev) => [...prev, { role: "assistant", text: replyText }]);
        }
      } catch (error) {
        console.error("Chat API failed:", error);
        setChatMessages((prev) => [...prev, { role: "assistant", text: "[Fehler bei der Verbindung zum KI-Server. Bitte später erneut versuchen.]" }]);
      } finally {
        setIsChatLoading(false);
      }
    };
    const handlePersonaChange = (persona) => {
      setChatPersona(persona);
      setChatMessages([{ role: "assistant", text: persona.greeting }]);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[40vh] min-h-[300px] overflow-hidden rounded-b-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-blue-100 flex items-end justify-center pb-12", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Homeoffice Aesthetic", className: "absolute inset-0 w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-tr from-blue-300 via-indigo-200 to-purple-200 animate-pulse" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-6 max-w-4xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-wider text-white uppercase bg-white/20 backdrop-blur-md rounded-full border border-white/30", children: "Deutsch B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-2", children: "Telearbeit & Homeoffice" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-white/90 font-medium drop-shadow-md", children: "Ökologische Utopie vs. Entgrenzung von Arbeit und Leben" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm px-4 py-3 flex justify-center gap-2 overflow-x-auto hide-scrollbar", children: [
        { id: "vocabulary", icon: BookOpen, label: "Vocabulary" },
        { id: "reading", icon: FileTextIcon, label: "Reading" },
        { id: "dialogs", icon: MessageSquare, label: "Dialogues" },
        { id: "quiz", icon: BrainCircuit, label: "Quiz" },
        { id: "chat", icon: Mic, label: "Chat practice" }
      ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ease-out whitespace-nowrap
              ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-105" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18 }),
            tab.label
          ]
        },
        tab.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-12 min-h-[50vh]", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Advanced vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 max-w-2xl mx-auto", children: "Learn the key words and idioms for a professional discussion about remote work. Tap a card to see examples." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className: `bg-white rounded-3xl border transition-all duration-300 overflow-hidden
                    ${expandedVocab === item.id ? "border-blue-300 shadow-[0_8px_30px_rgb(66,133,244,0.15)] ring-2 ring-blue-50" : "border-slate-200 shadow-sm hover:shadow-md hover:border-blue-100"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    className: "p-5 flex items-center justify-between cursor-pointer",
                    onClick: () => setExpandedVocab(expandedVocab === item.id ? null : item.id),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${item.type === "word" ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 24 }) }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-900", children: item.term }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              "button",
                              {
                                onClick: (e) => {
                                  e.stopPropagation();
                                  playTTS(item.term);
                                },
                                className: "p-1 text-slate-400 hover:text-blue-600 transition-colors",
                                title: "Play audio",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
                              }
                            )
                          ] }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-400 font-mono mt-0.5", children: item.tr }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-slate-600 mt-1", children: item.translation })
                        ] })
                      ] }),
                      expandedVocab === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "text-slate-400" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `px-5 pb-5 transition-all duration-300 ${expandedVocab === item.id ? "block animate-fade-in" : "hidden"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-slate-100 mb-4" }),
                  item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 rounded-2xl p-4 relative group", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        onClick: () => playTTS(ex.de),
                        className: "absolute top-4 right-4 p-2 bg-white rounded-full shadow-sm text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14, fill: "currentColor" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium leading-relaxed pr-10", children: ex.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 mt-2 border-l-2 border-blue-200 pl-3", children: ex.ru })
                  ] }, idx))
                ] })
              ]
            },
            item.id
          )) })
        ] }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-3xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Authentic text" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Tap a sentence to see the translation." })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => playTTS(READING_TEXT.paragraphs.map((p) => p.map((s) => s.de).join(" ")).join("\n\n")),
                className: "flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-medium transition-colors",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18 }),
                  " Listen to the whole text"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-2xl font-bold text-slate-900 mb-8 leading-snug", children: READING_TEXT.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: READING_TEXT.paragraphs.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-800 leading-relaxed", children: paragraph.map((sentence, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "group relative inline cursor-pointer", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "hover:bg-blue-50 hover:text-blue-800 transition-colors duration-200 rounded px-1 -mx-1", children: [
                sentence.de,
                " "
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs md:max-w-md bg-slate-900 text-white text-sm p-3 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 shadow-xl pointer-events-none", children: [
                sentence.ru,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "absolute text-slate-900 h-2 w-full left-0 top-full", x: "0px", y: "0px", viewBox: "0 0 255 255", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { className: "fill-current", points: "0,0 127.5,127.5 255,0" }) })
              ] })
            ] }, sIdx)) }, pIdx)) })
          ] })
        ] }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-4xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Situational dialogues" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Practice speaking in work scenarios." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-xs font-bold px-2.5 py-1 rounded-full mb-2 inline-block
                        ${dialog.level === "Basic" ? "bg-green-100 text-green-700" : dialog.level === "Intermediate" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`, children: dialog.level }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: dialog.title })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 max-w-xs text-right", children: dialog.description })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-6", children: dialog.lines.map((line, lIdx) => {
              const isLeft = lIdx % 2 === 0;
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isLeft ? "items-start" : "items-end"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 mb-1 ml-2 mr-2 uppercase tracking-wide", children: line.speaker }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-end gap-2 max-w-[85%]", children: [
                  !isLeft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => playTTS(line.de, "Fenrir"), className: "p-2 text-slate-400 hover:text-blue-600 bg-slate-50 rounded-full mb-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16, fill: "currentColor" }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-3xl ${isLeft ? "bg-blue-50 text-slate-800 rounded-tl-sm" : "bg-slate-800 text-white rounded-tr-sm"}`, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-[15px]", children: line.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-2 text-sm pt-2 border-t ${isLeft ? "border-blue-200 text-slate-500" : "border-slate-600 text-slate-300"}`, children: line.ru })
                  ] }),
                  isLeft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => playTTS(line.de, "Kore"), className: "p-2 text-slate-400 hover:text-blue-600 bg-slate-50 rounded-full mb-1", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16, fill: "currentColor" }) })
                ] })
              ] }, lIdx);
            }) })
          ] }, idx)) })
        ] }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-3xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Knowledge check" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Vocabulary, reading comprehension and grammar at B2-C1 level." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: QUIZ_QUESTIONS.map((q, idx) => {
            const isAnswered = quizState[q.id] !== void 0;
            const isCorrect = quizState[q.id] === q.correctAnswer;
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-bold text-slate-800 mb-6", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-blue-500 mr-2", children: [
                  idx + 1,
                  "."
                ] }),
                " ",
                q.question
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
                let btnClass = "w-full text-left p-4 rounded-2xl border-2 transition-all ";
                if (!isAnswered) {
                  btnClass += "border-slate-100 hover:border-blue-200 hover:bg-blue-50 bg-white";
                } else {
                  if (optIdx === q.correctAnswer) {
                    btnClass += "border-green-500 bg-green-50 text-green-900";
                  } else if (quizState[q.id] === optIdx) {
                    btnClass += "border-red-500 bg-red-50 text-red-900";
                  } else {
                    btnClass += "border-slate-100 bg-slate-50 opacity-50";
                  }
                }
                return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    disabled: isAnswered,
                    onClick: () => setQuizState({ ...quizState, [q.id]: optIdx }),
                    className: btnClass,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: opt }),
                      isAnswered && optIdx === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-500", size: 20 }),
                      isAnswered && quizState[q.id] === optIdx && optIdx !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500", size: 20 })
                    ] })
                  },
                  optIdx
                );
              }) }),
              isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 p-4 rounded-2xl text-sm leading-relaxed ${isCorrect ? "bg-green-50 text-green-800" : "bg-blue-50 text-blue-800"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-1", children: isCorrect ? "Excellent!" : "Take note:" }),
                q.explanation
              ] })
            ] }, q.id);
          }) }),
          Object.keys(quizState).length === QUIZ_QUESTIONS.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-8 bg-blue-600 text-white text-center rounded-[2rem] shadow-lg animate-scale-up", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: "Quiz complete!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "You've practiced the advanced vocabulary and grammar for this topic." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => setQuizState({}),
                className: "mt-6 bg-white text-blue-600 px-6 py-2.5 rounded-full font-bold hover:bg-blue-50 transition-colors",
                children: "Take it again"
              }
            )
          ] })
        ] }),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in max-w-4xl mx-auto h-[600px] flex flex-col md:flex-row gap-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-1/3 flex flex-col gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800 px-2", children: "Choose who to talk to:" }),
            CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                onClick: () => handlePersonaChange(p),
                className: `flex items-start gap-3 p-4 rounded-3xl text-left transition-all border
                    ${chatPersona.id === p.id ? "bg-white border-blue-500 shadow-md ring-2 ring-blue-100" : "bg-slate-50 border-transparent hover:bg-slate-100"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full mt-1 ${p.color}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.avatar, { size: 20 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-900", children: p.name }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-500 mt-1 line-clamp-3", children: p.role.split("Du bist")[1].split(".")[0] })
                  ] })
                ]
              },
              p.id
            ))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white border border-slate-200 rounded-[2rem] shadow-sm flex flex-col overflow-hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50 border-b border-slate-200 p-4 flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full ${chatPersona.color}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(chatPersona.avatar, { size: 20 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-800", children: chatPersona.name }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-xs text-green-600 flex items-center gap-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-green-500 inline-block" }),
                  " Online"
                ] })
              ] })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50", children: [
              chatMessages.map((msg, idx) => {
                const isAI = msg.role === "assistant";
                return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isAI ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] flex flex-col gap-1 ${isAI ? "items-start" : "items-end"}`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-4 rounded-3xl text-[15px] leading-relaxed shadow-sm
                          ${isAI ? "bg-white text-slate-800 border border-slate-100 rounded-tl-sm" : "bg-blue-600 text-white rounded-tr-sm"}`, children: msg.text }),
                  isAI && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "button",
                    {
                      onClick: () => playTTS(msg.text, chatPersona.id === "boss" ? "Zephyr" : chatPersona.id === "hr" ? "Fenrir" : "Kore"),
                      className: "flex items-center gap-1 text-xs text-slate-400 hover:text-blue-600 px-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 12, fill: "currentColor" }),
                        " Listen"
                      ]
                    }
                  )
                ] }) }, idx);
              }),
              isChatLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 p-4 rounded-3xl rounded-tl-sm shadow-sm flex items-center gap-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "0.1s" } }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "0.2s" } })
              ] }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { onSubmit: handleChatSubmit, className: "flex gap-2 relative", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "input",
                  {
                    type: "text",
                    value: chatInput,
                    onChange: (e) => setChatInput(e.target.value),
                    placeholder: "Write your answer in German...",
                    className: "flex-1 bg-slate-100 border-none rounded-full px-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 pr-12 text-slate-700",
                    disabled: isChatLoading
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    type: "submit",
                    disabled: !chatInput.trim() || isChatLoading,
                    className: "absolute right-2 top-1.5 bottom-1.5 aspect-square bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-md",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18, className: "ml-0.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center mt-2 text-[10px] text-slate-400 uppercase tracking-wider", children: "Use B2-C1 vocabulary" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 border-t border-slate-200 bg-white/50 backdrop-blur-sm py-8 text-center text-slate-400 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2026 by Stellas Language" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        
        @keyframes scaleUp { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-scale-up { animation: scaleUp 0.3s ease-out forwards; }
      ` } })
    ] });
  }
  function FileTextIcon(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ...props, xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "14 2 14 8 20 8" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "16", y1: "13", x2: "8", y2: "13" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "16", y1: "17", x2: "8", y2: "17" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "10", y1: "9", x2: "8", y2: "9" })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
