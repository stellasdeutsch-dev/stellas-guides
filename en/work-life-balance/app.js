/* work-life-balance */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/activity.mjs
  var __iconData = {
    name: "activity",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
          key: "169zse"
        }
      ]
    ]
  };
  __iconData.node;
  var Activity = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/battery-charging.mjs
  var __iconData2 = {
    name: "battery-charging",
    size: 24,
    node: [
      ["path", { d: "m11 7-3 5h4l-3 5", key: "b4a64w" }],
      ["path", { d: "M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935", key: "lre1cr" }],
      ["path", { d: "M22 14v-4", key: "14q9d5" }],
      ["path", { d: "M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936", key: "13q5k0" }]
    ]
  };
  __iconData2.node;
  var BatteryCharging = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain-circuit.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var BrainCircuit = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData5 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData5.node;
  var Briefcase = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building-complex.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var BuildingComplex = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData7 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData7.node;
  var Check = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData8 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData8.node;
  var CircleCheckBig = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData10 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData10.node;
  var Clock = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-pulse.mjs
  var __iconData11 = {
    name: "heart-pulse",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0"
        }
      ],
      ["path", { d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "auskq0" }]
    ]
  };
  __iconData11.node;
  var HeartPulse = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData12 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData12.node;
  var LoaderCircle = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var MessageSquare = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mic.mjs
  var __iconData14 = {
    name: "mic",
    size: 24,
    node: [
      ["path", { d: "M12 19v3", key: "npa21l" }],
      ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
      ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
    ]
  };
  __iconData14.node;
  var Mic = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Play = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Send = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var ShieldCheck = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData18 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData18.node;
  var TrendingUp = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData19);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData21 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData21.node;
  var Users = createLucideIcon(__iconData21);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(`HTTP error! status: ${response.status}, message: ${JSON.stringify(errorData)}`);
        }
        return await response.json();
      } catch (error) {
        console.warn(`Attempt ${i + 1} failed: ${error.message}`);
        if (i === retries - 1) throw error;
        await delay(Math.pow(2, i) * 1e3);
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.length * (bitsPerSample / 8);
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset2 + i, string.charCodeAt(i));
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
    let offset = 44;
    for (let i = 0; i < pcmData.length; i++, offset += 2) {
      let s = Math.max(-1, Math.min(1, pcmData[i]));
      view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
    }
    return buffer;
  };
  var playAudio = async (text, voice = "Kore") => {
    if (!API_KEY) return;
    try {
      const payload = {
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
        },
        model: "gemini-2.5-flash-preview-tts"
      };
      const response = await fetchWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );
      const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (inlineData && inlineData.data) {
        const binaryString = atob(inlineData.data);
        const pcmData = new Float32Array(binaryString.length / 2);
        for (let i = 0; i < pcmData.length; i++) {
          const int16 = binaryString.charCodeAt(i * 2) & 255 | (binaryString.charCodeAt(i * 2 + 1) & 255) << 8;
          pcmData[i] = (int16 >= 32768 ? int16 - 65536 : int16) / 32768;
        }
        const sampleRate = parseInt(inlineData.mimeType.match(/rate=(\d+)/)?.[1] || "24000", 10);
        const wavBuffer = pcmToWav(pcmData, sampleRate);
        const blob = new Blob([wavBuffer], { type: "audio/wav" });
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.play();
        audio.onended = () => URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("TTS Error:", error);
    }
  };
  var VOCABULARY = [
    {
      word: "die Entschleunigung",
      tr: "[ɛntˈʃlɔɪ̯nɪɡʊŋ]",
      translation: "slowing down (the pace of life)",
      icon: Clock,
      examples: [
        { de: "Viele Arbeitnehmer sehnen sich nach einer Entschleunigung ihres oft hektischen Arbeitsalltags.", ru: "Many employees long to slow down their often hectic workdays." },
        { de: "Die Viertagewoche wird oft als wirksames Mittel zur Entschleunigung gepriesen.", ru: "The four-day week is often praised as an effective way to slow down." }
      ]
    },
    {
      word: "die Produktivitätssteigerung",
      tr: "[pʁodʊktiviˈtɛːt͡sˌʃtaɪ̯ɡəʁʊŋ]",
      translation: "increase in productivity",
      icon: TrendingUp,
      examples: [
        { de: "Trotz verkürzter Arbeitszeit erhoffen sich Unternehmen eine signifikante Produktivitätssteigerung.", ru: "Despite shorter working hours, companies hope for a significant increase in productivity." }
      ]
    },
    {
      word: "die Arbeitsverdichtung",
      tr: "[ˈaʁbaɪ̯tsfɛɐ̯ˌdɪçtʊŋ]",
      translation: "work intensification (more work in less time)",
      icon: Activity,
      examples: [
        { de: "Kritiker warnen, dass eine verkürzte Woche zu einer enormen Arbeitsverdichtung an den verbleibenden Tagen führen könnte.", ru: "Critics warn that a shorter week could lead to enormous work intensification on the remaining days." }
      ]
    },
    {
      word: "die Vereinbarkeit",
      tr: "[fɛɐ̯ˈʔaɪ̯nbaːɐ̯kaɪ̯t]",
      translation: "compatibility (often: of family and career)",
      icon: HeartPulse,
      examples: [
        { de: "Die Vereinbarkeit von Familie und Beruf ist ein zentrales Argument für flexiblere Arbeitsmodelle.", ru: "Being able to combine family and career is a central argument for more flexible work models." }
      ]
    },
    {
      word: "der Fachkräftemangel",
      tr: "[ˈfaxkʁɛftəˌmaŋl̩]",
      translation: "shortage of skilled workers",
      icon: Users,
      examples: [
        { de: "Im Kampf gegen den eklatanten Fachkräftemangel müssen Firmen attraktive Konditionen bieten.", ru: "In the fight against the glaring shortage of skilled workers, companies have to offer attractive conditions." }
      ]
    },
    {
      word: "die Flexibilisierung",
      tr: "[flɛksibiliˈziːʁʊŋ]",
      translation: "greater flexibility",
      icon: Briefcase,
      examples: [
        { de: "Die Flexibilisierung der Arbeitszeiten erfordert ein hohes Maß an Eigenverantwortung der Angestellten.", ru: "Making working hours more flexible demands a high degree of personal responsibility from employees." }
      ]
    },
    {
      word: "das Wohlbefinden",
      tr: "[ˈvoːlbəˌfɪndn̩]",
      translation: "well-being",
      icon: HeartPulse,
      examples: [
        { de: "Studien belegen, dass das psychische Wohlbefinden der Mitarbeiter durch einen zusätzlichen freien Tag steigt.", ru: "Studies show that employees' mental well-being improves with an extra day off." }
      ]
    },
    {
      word: "die Kernarbeitszeit",
      tr: "[ˈkɛʁnʔaʁbaɪ̯tsˌt͡saɪ̯t]",
      translation: "core working hours (when everyone must be available)",
      icon: Clock,
      examples: [
        { de: "Auch beim Homeoffice-Modell gilt eine feste Kernarbeitszeit, um die Erreichbarkeit zu gewährleisten.", ru: "Even with a work-from-home model, there are fixed core working hours to make sure people can be reached." }
      ]
    },
    {
      word: "die Rahmenbedingung",
      tr: "[ˈʁaːmənbəˌdɪŋʊŋ]",
      translation: "framework condition, basic requirement",
      icon: BuildingComplex,
      examples: [
        { de: "Der Staat muss die rechtlichen Rahmenbedingungen für neue Arbeitszeitmodelle anpassen.", ru: "The government has to adapt the legal framework for new working time models." }
      ]
    },
    {
      word: "die Eigenverantwortung",
      tr: "[ˈaɪ̯ɡn̩fɛɐ̯ˌʔantvɔʁtʊŋ]",
      translation: "personal responsibility",
      icon: User,
      examples: [
        { de: "Asynchrones Arbeiten setzt eine ausgeprägte Eigenverantwortung voraus.", ru: "Working asynchronously requires a strong sense of personal responsibility." }
      ]
    },
    {
      word: "der Pilotversuch",
      tr: "[piˈloːtfɛɐ̯ˌzuːx]",
      translation: "pilot project, trial run",
      icon: CircleCheckBig,
      examples: [
        { de: "Das Unternehmen startet einen sechsmonatigen Pilotversuch zur Evaluierung der 4-Tage-Woche.", ru: "The company is launching a six-month pilot project to evaluate the 4-day week." }
      ]
    },
    {
      word: "die Mitarbeiterbindung",
      tr: "[ˈmɪtʔaʁbaɪ̯tɐˌbɪndʊŋ]",
      translation: "employee retention",
      icon: ShieldCheck,
      examples: [
        { de: "Ein gutes Betriebsklima ist essenziell für eine langfristige Mitarbeiterbindung.", ru: "A good working atmosphere is essential for long-term employee retention." }
      ]
    },
    {
      word: "die Lebensqualität",
      tr: "[ˈleːbn̩skvaliˌtɛːt]",
      translation: "quality of life",
      icon: HeartPulse,
      examples: [
        { de: "Eine ausgewogene Work-Life-Balance trägt maßgeblich zur Steigerung der allgemeinen Lebensqualität bei.", ru: "A good work-life balance contributes significantly to a better overall quality of life." }
      ]
    },
    {
      word: "die Umstrukturierung",
      tr: "[ˈʊmʃtʁʊktuˌʁiːʁʊŋ]",
      translation: "restructuring, reorganization",
      icon: BuildingComplex,
      examples: [
        { de: "Eine Umstrukturierung der internen Prozesse ist unvermeidlich, wenn weniger Zeit zur Verfügung steht.", ru: "Restructuring internal processes is unavoidable when less time is available." }
      ]
    },
    {
      word: "der Ausgleich",
      tr: "[ˈaʊ̯sɡlaɪ̯ç]",
      translation: "counterbalance, compensation",
      icon: BatteryCharging,
      examples: [
        { de: "Sport dient vielen als notwendiger Ausgleich zum stressigen Büroalltag.", ru: "For many people, exercise is a necessary counterbalance to stressful office life." }
      ]
    },
    {
      word: "die Weichen stellen für",
      tr: "[diː ˈvaɪ̯çn̩ ˈʃtɛlən fyːɐ̯]",
      translation: "to set the course for",
      icon: TrendingUp,
      examples: [
        { de: "Mit dieser Entscheidung hat der Vorstand die Weichen für eine moderne Unternehmenskultur gestellt.", ru: "With this decision, the executive board set the course for a modern corporate culture." }
      ]
    },
    {
      word: "an die Substanz gehen",
      tr: "[an diː zʊpˈstant͡s ˈɡeːən]",
      translation: "to wear you down, to drain you",
      icon: BatteryCharging,
      examples: [
        { de: "Ständige Überstunden und hoher Leistungsdruck gehen auf Dauer an die Substanz.", ru: "In the long run, constant overtime and high pressure to perform wear you down." }
      ]
    },
    {
      word: "auf der Strecke bleiben",
      tr: "[aʊ̯f deːɐ̯ ˈʃtʁɛkə ˈblaɪ̯bən]",
      translation: "to fall by the wayside (to suffer)",
      icon: TriangleExclamationPoint,
      examples: [
        { de: "Bei einer zu starken Arbeitsverdichtung darf die Qualität der Arbeit nicht auf der Strecke bleiben.", ru: "If work intensifies too much, the quality of the work must not fall by the wayside." }
      ]
    },
    {
      word: "Feierabend machen",
      tr: "[ˈfaɪ̯ɐˌʔaːbn̩t ˈmaxən]",
      translation: "to call it a day (finish work)",
      icon: Clock,
      examples: [
        { de: "Nachdem sie das Projekt abgeschlossen hatte, konnte sie endlich beruhigt Feierabend machen.", ru: "Once she had finished the project, she could finally call it a day with a clear conscience." }
      ]
    },
    {
      word: "die Seele baumeln lassen",
      tr: "[diː ˈzeːlə ˈbaʊ̯məln ˈlasən]",
      translation: "to unwind, to let your mind wander",
      icon: HeartPulse,
      examples: [
        { de: "Am verlängerten Wochenende haben die Angestellten die Möglichkeit, einfach mal die Seele baumeln zu lassen.", ru: "On a long weekend, employees have the chance to simply unwind." }
      ]
    },
    {
      word: "einen Gang herunterschalten",
      tr: "[ˈaɪ̯nən ɡaŋ hɛˈʁʊntɐˌʃaltən]",
      translation: "to slow down a gear",
      icon: Activity,
      examples: [
        { de: "Um einem Burnout vorzubeugen, muss er dringend einen Gang herunterschalten.", ru: "To prevent burnout, he urgently needs to slow down a gear." }
      ]
    },
    {
      word: "im Hamsterrad gefangen sein",
      tr: "[ɪm ˈhamstɐˌʁaːt ɡəˈfaŋən zaɪ̯n]",
      translation: "to be stuck in the rat race",
      icon: Activity,
      examples: [
        { de: "Viele fühlen sich im beruflichen Hamsterrad gefangen und sehen keinen Ausweg.", ru: "Many people feel stuck in the rat race at work and see no way out." }
      ]
    },
    {
      word: "Grenzen ziehen",
      tr: "[ˈɡʁɛnt͡sn̩ ˈt͡siːən]",
      translation: "to draw boundaries",
      icon: ShieldCheck,
      examples: [
        { de: "Es ist im Homeoffice besonders wichtig, klare Grenzen zwischen Privat- und Berufsleben zu ziehen.", ru: "When you work from home, it's especially important to draw clear boundaries between your private and professional life." }
      ]
    },
    {
      word: "unter einen Hut bringen",
      tr: "[ˈʊntɐ ˈaɪ̯nən huːt ˈbʁɪŋən]",
      translation: "to juggle, to reconcile",
      icon: Briefcase,
      examples: [
        { de: "Es ist oft eine Herausforderung, Karriere und Kindererziehung unter einen Hut zu bringen.", ru: "It's often a challenge to juggle a career and raising children." }
      ]
    },
    {
      word: "auf den Prüfstand stellen",
      tr: "[aʊ̯f deːn ˈpʁyːfˌʃtant ˈʃtɛlən]",
      translation: "to put to the test",
      icon: CircleCheckBig,
      examples: [
        { de: "Das traditionelle 40-Stunden-Modell wird zunehmend auf den Prüfstand gestellt.", ru: "The traditional 40-hour model is increasingly being put to the test." }
      ]
    },
    {
      word: "von etwas profitieren",
      tr: "[fɔn ˈɛtvas pʁofiˈtiːʁən]",
      translation: "to benefit from something",
      icon: TrendingUp,
      examples: [
        { de: "Sowohl Arbeitnehmer als auch Arbeitgeber können von flexiblen Arbeitszeiten profitieren.", ru: "Both employees and employers can benefit from flexible working hours." }
      ]
    },
    {
      word: "mit gutem Beispiel vorangehen",
      tr: "[mɪt ˈɡuːtəm ˈbaɪ̯ʃpiːl foˈʁanˌɡeːən]",
      translation: "to lead by example",
      icon: User,
      examples: [
        { de: "Führungskräfte sollten in puncto Work-Life-Balance mit gutem Beispiel vorangehen.", ru: "Managers should lead by example when it comes to work-life balance." }
      ]
    },
    {
      word: "sich die Waage halten",
      tr: "[zɪç diː ˈvaːɡə ˈhaltən]",
      translation: "to balance each other out",
      icon: Activity,
      examples: [
        { de: "In einer idealen Arbeitswelt sollten sich Anspannung und Entspannung die Waage halten.", ru: "In an ideal working world, tension and relaxation should balance each other out." }
      ]
    }
  ];
  var READING_TEXT = [
    [
      { de: "In der modernen Arbeitswelt gewinnt die Debatte um die Viertagewoche zunehmend an Brisanz.", ru: "In the modern working world, the debate about the four-day week is becoming increasingly explosive." },
      { de: "Angesichts eines eklatanten Fachkräftemangels und veränderter Wertevorstellungen der Generation Z gerät das traditionelle 40-Stunden-Modell sukzessive unter Druck.", ru: "In view of a glaring shortage of skilled workers and the changing values of Generation Z, the traditional 40-hour model is gradually coming under pressure." },
      { de: "Immer mehr Unternehmen erkennen, dass flexible Arbeitsmodelle ein entscheidender Wettbewerbsvorteil beim Recruiting sein können.", ru: "More and more companies are realizing that flexible work models can be a decisive competitive advantage in recruiting." }
    ],
    [
      { de: "Das am häufigsten diskutierte Konzept basiert auf der sogenannten 100-80-100-Regel: 100 Prozent Gehalt, 80 Prozent der Arbeitszeit, bei Beibehaltung von 100 Prozent Produktivität.", ru: "The most frequently discussed concept is based on the so-called 100-80-100 rule: 100 percent of the pay, 80 percent of the working time, while maintaining 100 percent productivity." },
      { de: "Internationale Pilotversuche, beispielsweise in Großbritannien oder Island, zeichnen ein überwiegend positives Bild.", ru: "International pilot projects, for example in the UK and Iceland, paint a mostly positive picture." },
      { de: "Die Resultate deuten darauf hin, dass das psychische Wohlbefinden der Angestellten signifikant steigt, während sich Krankheitstage und Burnout-Raten verringern.", ru: "The results suggest that employees' mental well-being improves significantly, while sick days and burnout rates go down." }
    ],
    [
      { de: "Allerdings ist die Implementierung keineswegs ein Selbstläufer.", ru: "However, putting it into practice is by no means a sure-fire success." },
      { de: "Kritiker mahnen, dass die Komprimierung des Arbeitspensums auf vier Tage zu einer enormen Arbeitsverdichtung führen kann.", ru: "Critics warn that squeezing the workload into four days can lead to enormous work intensification." },
      { de: "Wenn Prozesse nicht parallel verschlankt und Meetings nicht drastisch reduziert werden, droht den Mitarbeitern an den verbleibenden Tagen mehr Stress statt der erhofften Entschleunigung.", ru: "Unless processes are streamlined and meetings drastically reduced at the same time, employees face more stress on the remaining days instead of the slower pace they hoped for." }
    ],
    [
      { de: "Zudem lässt sich das Modell nicht nahtlos auf alle Branchen übertragen.", ru: "What's more, the model can't be transferred seamlessly to every industry." },
      { de: "Während Agenturen und IT-Firmen eine hohe Affinität zu solchen Strukturen aufweisen, stehen das Gesundheitswesen, der Einzelhandel oder die Gastronomie vor immensen logistischen und personellen Hürden.", ru: "While agencies and IT companies have a strong affinity for such structures, healthcare, retail and the restaurant industry face immense logistical and staffing hurdles." },
      { de: "Dort, wo Präsenzzeiten unabdingbar sind, erfordert eine Arbeitszeitverkürzung zwingend die Einstellung neuen Personals – ein Unterfangen, das angesichts des leergefegten Arbeitsmarktes oft illusorisch ist.", ru: "Where being on site is indispensable, shorter working hours necessarily mean hiring new staff, an undertaking that is often illusory given how empty the job market is." }
    ],
    [
      { de: "Letztendlich erfordert der Übergang zu einer Vier-Tage-Woche einen fundamentalen kulturellen Wandel innerhalb der Organisation.", ru: "Ultimately, the transition to a four-day week requires a fundamental cultural change within the organization." },
      { de: "Es geht nicht nur darum, freitags das Büro abzuschließen, sondern auch darum, Vertrauen zu etablieren, Mikromanagement abzubauen und die Leistungsorientierung über reine Anwesenheitskultur zu stellen.", ru: "It's not just about locking up the office on Fridays, it's also about building trust, cutting back on micromanagement and putting results above a culture of mere presence." }
    ]
  ];
  var DIALOGS = [
    {
      level: "Basic: Colleagues at the coffee machine",
      exchanges: [
        { speaker: "Anna", de: "Hast du schon die E-Mail von der Geschäftsführung gelesen? Wir testen die 4-Tage-Woche!", ru: "Have you read the email from management yet? We're testing the 4-day week!" },
        { speaker: "Thomas", de: "Ja, Wahnsinn! Ich kann es kaum glauben. Das heißt, jeden Freitag frei?", ru: "Yes, crazy! I can hardly believe it. So that means every Friday off?" },
        { speaker: "Anna", de: "Genau. Aber das Gehalt bleibt gleich. Ich frage mich nur, ob wir unser Pensum in vier Tagen schaffen.", ru: "Exactly. But the pay stays the same. I just wonder whether we can get through our workload in four days." },
        { speaker: "Thomas", de: "Wir müssen wahrscheinlich unsere Meetings verkürzen und konzentrierter arbeiten. Ein bisschen weniger Ablenkung tut uns sicher gut.", ru: "We'll probably have to shorten our meetings and work with more focus. A little less distraction will surely do us good." }
      ]
    },
    {
      level: "Intermediate: Clarifying the details with HR",
      exchanges: [
        { speaker: "Herr Meier", de: "Frau Schmidt, ich habe eine Frage zu den neuen Rahmenbedingungen. Wie sieht es mit der Erreichbarkeit am freien Tag aus?", ru: "Ms. Schmidt, I have a question about the new conditions. What about being reachable on the day off?" },
        { speaker: "Frau Schmidt (HR)", de: "Herr Meier, der freie Tag dient ausschließlich der Erholung. Sie werden an diesem Tag keine E-Mails beantworten müssen. Wir setzen auf klare Grenzen.", ru: "Mr. Meier, the day off is purely for rest. You won't have to answer any emails on that day. We believe in clear boundaries." },
        { speaker: "Herr Meier", de: "Das beruhigt mich. Und was passiert, wenn ein wichtiges Projekt eine Deadline hat und Überstunden unvermeidlich sind?", ru: "That's reassuring. And what happens if an important project has a deadline and overtime is unavoidable?" },
        { speaker: "Frau Schmidt (HR)", de: "In Ausnahmefällen kann natürlich Mehrarbeit anfallen, aber das sollte nicht zur Regel werden. Ziel ist die Produktivitätssteigerung an den regulären Arbeitstagen.", ru: "In exceptional cases, extra work can come up, of course, but it shouldn't become the rule. The goal is to increase productivity on regular workdays." }
      ]
    },
    {
      level: "Advanced: Solving problems during the rollout",
      exchanges: [
        { speaker: "CEO", de: "Frau Müller, die Zahlen aus dem Vertrieb für das letzte Quartal sind besorgniserregend. Hat die Arbeitszeitverkürzung zu einem Produktivitätseinbruch geführt?", ru: "Ms. Müller, the sales figures for the last quarter are worrying. Have the shorter working hours led to a slump in productivity?" },
        { speaker: "Abteilungsleiterin", de: "Wir beobachten tatsächlich eine gewisse Arbeitsverdichtung, die bei einigen Mitarbeitern zu Überlastung führt. Die Prozesse wurden nicht adäquat an die fehlenden 20 Prozent Zeit angepasst.", ru: "We are in fact seeing a certain amount of work intensification, which is overloading some employees. The processes weren't adequately adapted to the missing 20 percent of time." },
        { speaker: "CEO", de: "Das widerspricht fundamental der Prämisse unseres Pilotversuchs. Wir müssen zwingend gegensteuern, sonst bleibt die Kundenzufriedenheit auf der Strecke.", ru: "That fundamentally contradicts the premise of our pilot project. We absolutely have to take countermeasures, or customer satisfaction will fall by the wayside." },
        { speaker: "Abteilungsleiterin", de: "Ich schlage vor, wir evaluieren unsere internen Kommunikationswege und streichen unnötige Reporting-Schleifen. Nur durch konsequentes Prozessmanagement können wir das Modell retten.", ru: "I suggest we evaluate our internal communication channels and cut unnecessary reporting loops. Only consistent process management can save this model." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Was versteht man im Kontext des Textes unter 'Arbeitsverdichtung'?",
      options: [
        "Eine Reduzierung der wöchentlichen Arbeitsstunden bei gleichem Gehalt.",
        "Die Verteilung von mehr Aufgaben auf weniger Arbeitszeit, was oft zu Stress führt.",
        "Die Einstellung von neuem Personal zur Entlastung der Belegschaft.",
        "Eine flexiblere Einteilung der Pausenzeiten im Büro."
      ],
      correctAnswer: 1,
      explanation: "Correct answer: B. The word “Arbeitsverdichtung” (work intensification) describes a situation where the workload stays the same (or grows) while the time to do it shrinks. That means more intense work and often leads to stress."
    },
    {
      question: "Worin besteht die '100-80-100-Regel'?",
      options: [
        "100% Gehalt, 80% Produktivität, 100% Anwesenheit.",
        "100% Freizeit, 80% Gehalt, 100% Motivation.",
        "100% Gehalt, 80% Arbeitszeit, 100% Produktivität.",
        "100% Aufgaben, 80% Personal, 100% Umsatz."
      ],
      correctAnswer: 2,
      explanation: "Correct answer: C. The text clearly says: “100 Prozent Gehalt, 80 Prozent der Arbeitszeit, bei Beibehaltung von 100 Prozent Produktivität” (100% of the pay, 80% of the time at 100% productivity)."
    },
    {
      question: "Welche Präposition folgt auf das Verb 'profitieren' (einen Nutzen haben)?",
      options: ["über", "von", "aus", "für"],
      correctAnswer: 1,
      explanation: "Correct answer: B. The verb “profitieren” always takes the preposition “von” + Dativ (for example: Wir profitieren von der neuen Regelung)."
    },
    {
      question: "Was bedeutet die Redewendung 'auf der Strecke bleiben'?",
      options: [
        "Pünktlich am Zielort ankommen.",
        "Eine weite Reise antreten.",
        "Vernachlässigt werden oder keinen Erfolg haben.",
        "Die Arbeitszeit auf dem Weg zur Arbeit verbringen."
      ],
      correctAnswer: 2,
      explanation: "Correct answer: C. The idiom “auf der Strecke bleiben” literally means “to be left on the track.” Figuratively, it means to suffer, to lose out or to be forgotten along the way."
    },
    {
      question: "Laut Text: Warum ist die 4-Tage-Woche im Gesundheitswesen schwerer umzusetzen als in der IT-Branche?",
      options: [
        "Weil IT-Mitarbeiter fleißiger sind.",
        "Weil im Gesundheitswesen Präsenzzeiten unabdingbar sind und oft neues Personal fehlt.",
        "Weil die Gehälter im Gesundheitswesen zu hoch sind.",
        "Weil Ärzte keine Flexibilität wünschen."
      ],
      correctAnswer: 1,
      explanation: "Correct answer: B. The text mentions that in fields such as healthcare, “Präsenzzeiten unabdingbar sind” (being on site is indispensable), and hiring new staff is often “illusorisch” because of the shortage of skilled workers (Fachkräftemangel)."
    },
    {
      question: "Welcher Satz enthält einen Konjunktiv II der Vergangenheit (Irrealis)?",
      options: [
        "Wenn wir die Prozesse optimieren würden, hätten wir weniger Stress.",
        "Hätten wir die Prozesse früher optimiert, wären wir jetzt nicht so gestresst.",
        "Wir werden die Prozesse optimieren, damit wir weniger Stress haben.",
        "Wir haben die Prozesse optimiert und sind jetzt weniger gestresst."
      ],
      correctAnswer: 1,
      explanation: "Correct answer: B. The past Konjunktiv II is used for unreal conditions in the past. It is formed with hätte/wäre + Partizip II: hätten ... optimiert. The second part (wären ... gestresst) describes the result in the present."
    }
  ];
  var CHAT_CHARACTERS = [
    { id: "hr", name: "Sarah (HR Manager)", role: 'You are Sarah, an HR manager at a startup. You support the 4-day week and use “du” (informal but professional). You\'re convinced that rest increases productivity. Your German level is C1.', icon: HeartPulse, color: "text-pink-500", bg: "bg-pink-100" },
    { id: "boss", name: "Herr Weber (CEO)", role: 'You are Herr Weber, the conservative CEO of a manufacturing company. You\'re very skeptical about the 4-day week. You fear falling profits and a lack of control. You use “Sie” (strict, formal). Your German level is C1.', icon: Briefcase, color: "text-blue-600", bg: "bg-blue-100" },
    { id: "expert", name: "Dr. Müller (Arbeitspsychologe)", role: 'You are Dr. Müller, an expert in work psychology. You analyze the situation objectively and use technical terms (Burnout, Arbeitsverdichtung, Produktivität). You use “Sie” (academic). Your German level is C1.', icon: BrainCircuit, color: "text-green-600", bg: "bg-green-100" }
  ];
  function WorkLifeBalanceApp() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [imageLoading, setImageLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        if (!API_KEY) {
          setImageLoading(false);
          return;
        }
        try {
          const payload = {
            instances: { prompt: "Pixar surrealism style, a beautiful harmonious scale balancing a cozy home with a glowing coffee cup on one side and a modern friendly office laptop on the other, bright optimistic colors, soft lighting, lots of white space" },
            parameters: { sampleCount: 1 }
          };
          const res = await fetchWithRetry(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }
          );
          if (res.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${res.predictions[0].bytesBase64Encoded}`);
          }
        } catch (error) {
          console.error("Image gen error", error);
        } finally {
          setImageLoading(false);
        }
      };
      fetchImage();
    }, []);
    const TABS = [
      { id: "vocabulary", label: "Vocabulary", icon: BookOpen, color: "text-blue-500", activeBg: "bg-blue-50" },
      { id: "reading", label: "Reading", icon: BookOpen, color: "text-red-500", activeBg: "bg-red-50" },
      { id: "dialogs", label: "Dialogues", icon: MessageSquare, color: "text-yellow-600", activeBg: "bg-yellow-50" },
      { id: "quiz", label: "Quiz", icon: CircleCheckBig, color: "text-green-500", activeBg: "bg-green-50" },
      { id: "chat", label: "Chat practice", icon: BrainCircuit, color: "text-purple-500", activeBg: "bg-purple-50" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[400px] overflow-hidden bg-white shadow-sm flex items-center justify-center", children: [
        imageLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 animate-spin text-slate-400" }) }),
        heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center opacity-40 transition-opacity duration-1000",
            style: { backgroundImage: `url(${heroImage})` }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-50 via-white/50 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-6 max-w-4xl mx-auto backdrop-blur-sm bg-white/30 p-8 rounded-3xl shadow-xl border border-white/50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-4 inline-block tracking-wide", children: "German • Level B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 drop-shadow-sm", children: "Work-Life-Balance & 4-Tage-Woche" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl text-slate-700 font-medium max-w-2xl mx-auto", children: "Learn advanced vocabulary for discussing work-life balance and the shorter working week." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "flex overflow-x-auto hide-scrollbar justify-start md:justify-center py-3 gap-2", children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 whitespace-nowrap
                    ${activeTab === tab.id ? `${tab.activeBg} ${tab.color} shadow-sm ring-1 ring-black/5` : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { className: `w-5 h-5 ${activeTab === tab.id ? tab.color : "text-slate-400"}` }),
            tab.label
          ]
        }
      ) }, tab.id)) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-12 min-h-[60vh]", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "bg-white border-t border-slate-200 py-8 text-center text-slate-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: "Made in 2026 by Stellas Language" }) })
    ] });
  }
  function VocabularySection() {
    const [expandedIndex, setExpandedIndex] = (0, import_react4.useState)(null);
    const toggleExpand = (index) => {
      setExpandedIndex(expandedIndex === index ? null : index);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10 text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Glossary" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Tap the cards to see examples and hear the pronunciation." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `bg-white rounded-3xl border border-slate-100 shadow-sm transition-all duration-300 overflow-hidden
              ${expandedIndex === idx ? "ring-2 ring-blue-400 shadow-lg" : "hover:shadow-md hover:border-blue-100"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: "p-5 flex items-center justify-between cursor-pointer select-none",
                onClick: () => toggleExpand(idx),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "w-6 h-6" }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: item.word }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm font-mono mt-1", children: item.tr })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      className: "w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-400 transition-colors",
                      onClick: (e) => {
                        e.stopPropagation();
                        playAudio(item.word);
                      },
                      title: "Play the word",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5", fill: "currentColor" })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: `px-5 transition-all duration-300 ease-in-out origin-top
                ${expandedIndex === idx ? "max-h-[500px] opacity-100 pb-5" : "max-h-0 opacity-0 overflow-hidden"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-4 border-t border-slate-100", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-600 font-medium mb-4", children: item.translation }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 rounded-2xl p-4 relative group", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        className: "absolute right-3 top-3 w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity",
                        onClick: () => playAudio(ex.de),
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4", fill: "currentColor" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 pr-8 mb-2 leading-relaxed", children: ex.de }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: ex.ru })
                  ] }, i)) })
                ] })
              }
            )
          ]
        },
        idx
      )) })
    ] });
  }
  function ReadingSection() {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const playFullArticle = async () => {
      setIsPlaying(true);
      const fullText = READING_TEXT.map((para) => para.map((s) => s.de).join(" ")).join(" ");
      await playAudio(fullText);
      setIsPlaying(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col sm:flex-row items-center justify-between mb-8 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Authentic text" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Tap any sentence to see the translation." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullArticle,
            disabled: isPlaying,
            className: "flex items-center gap-2 bg-red-50 text-red-600 px-6 py-3 rounded-full font-bold hover:bg-red-100 transition-colors disabled:opacity-50",
            children: [
              isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-5 h-5" }),
              isPlaying ? "Generating audio..." : "Listen to the article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-slate-100 leading-relaxed text-lg text-slate-800", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-6 text-center text-slate-900", children: "Die Illusion der 40-Stunden-Woche: Zeit für einen Paradigmenwechsel?" }),
        READING_TEXT.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 last:mb-0", children: paragraph.map((sentence, sIdx) => {
          const id = `${pIdx}-${sIdx}`;
          const isActive = activeSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setActiveSentence(isActive ? null : id),
              className: `cursor-pointer transition-colors duration-200 rounded px-1 -mx-1
                    ${isActive ? "bg-red-100 text-red-900" : "hover:bg-slate-100"}`,
              children: [
                sentence.de,
                " "
              ]
            },
            sIdx
          );
        }) }, pIdx))
      ] }),
      activeSentence && (() => {
        const [p, s] = activeSentence.split("-");
        const currentData = READING_TEXT[p][s];
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl bg-slate-900/95 backdrop-blur text-white p-6 rounded-3xl shadow-2xl z-50 animate-fade-up flex gap-4 items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playAudio(currentData.de),
              className: "shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5", fill: "currentColor" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 text-sm mb-1", children: currentData.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg", children: currentData.ru })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => setActiveSentence(null),
              className: "text-slate-400 hover:text-white",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-6 h-6" })
            }
          )
        ] });
      })()
    ] });
  }
  function DialogsSection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-12 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Practical dialogues" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Different communication situations at work." })
      ] }),
      DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-yellow-50 px-6 py-4 border-b border-yellow-100 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "text-yellow-600 w-6 h-6" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-yellow-800 text-lg", children: dialog.level })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-6 bg-slate-50", children: dialog.exchanges.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center font-bold text-slate-600 text-sm border-2 border-white shadow-sm", children: ex.speaker.charAt(0) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 group relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block", children: ex.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium text-lg mb-2", children: ex.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: ex.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playAudio(ex.de),
                className: "absolute right-[-16px] top-4 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 ml-0.5", fill: "currentColor" })
              }
            )
          ] })
        ] }, i)) })
      ] }, idx))
    ] });
  }
  function QuizSection() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const question = QUIZ_DATA[currentQ];
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelectedOpt(idx);
      setShowResult(true);
      if (idx === question.correctAnswer) {
        setScore(score + 1);
      }
    };
    const nextQuestion = () => {
      setSelectedOpt(null);
      setShowResult(false);
      setCurrentQ(currentQ + 1);
    };
    const restart = () => {
      setCurrentQ(0);
      setScore(0);
      setSelectedOpt(null);
      setShowResult(false);
    };
    if (currentQ >= QUIZ_DATA.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-xl text-center border border-slate-100 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 mx-auto bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-12 h-12" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-4 text-slate-800", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-green-600", children: score }),
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: restart,
            className: "bg-green-500 text-white px-8 py-3 rounded-full font-bold hover:bg-green-600 transition-colors",
            children: "Take it again"
          }
        )
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Knowledge check" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "px-4 py-1.5 bg-slate-200 text-slate-700 font-bold rounded-full text-sm", children: [
          "Question ",
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 rounded-3xl shadow-lg border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-medium text-slate-900 mb-8 leading-relaxed", children: question.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => {
          let btnClass = "w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 font-medium ";
          if (!showResult) {
            btnClass += "border-slate-100 hover:border-green-300 hover:bg-slate-50";
          } else {
            if (idx === question.correctAnswer) {
              btnClass += "border-green-500 bg-green-50 text-green-800";
            } else if (idx === selectedOpt) {
              btnClass += "border-red-500 bg-red-50 text-red-800";
            } else {
              btnClass += "border-slate-100 opacity-50";
            }
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: showResult,
              className: btnClass,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                showResult && idx === question.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-500 w-6 h-6" }),
                showResult && idx === selectedOpt && idx !== question.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500 w-6 h-6" })
              ] })
            },
            idx
          );
        }) }),
        showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 animate-fade-up", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-5 rounded-2xl ${selectedOpt === question.correctAnswer ? "bg-green-100 text-green-900" : "bg-orange-100 text-orange-900"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: question.explanation }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextQuestion,
              className: "mt-6 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-colors",
              children: "Next question"
            }
          )
        ] })
      ] })
    ] });
  }
  function ChatSection() {
    const [selectedChar, setSelectedChar] = (0, import_react4.useState)(null);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages]);
    const initChat = (char) => {
      setSelectedChar(char);
      setMessages([{
        role: "model",
        text: `[System message]: You've started a chat with ${char.name}. Speak German (level B2-C1) on the topic of Work-Life-Balance / 4-Tage-Woche. Write the first message to start the conversation.`
      }]);
    };
    const sendMessage = async () => {
      if (!input.trim() || !API_KEY) return;
      const userText = input.trim();
      setInput("");
      const newMessages = [...messages, { role: "user", text: userText }];
      setMessages(newMessages);
      setIsLoading(true);
      try {
        const history = newMessages.slice(1).map((msg) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        }));
        const payload = {
          contents: history,
          systemInstruction: { parts: [{ text: selectedChar.role }] }
        };
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
          { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }
        );
        const aiText = response.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          setMessages([...newMessages, { role: "model", text: aiText }]);
        }
      } catch (error) {
        console.error("Chat API error:", error);
        setMessages([...newMessages, { role: "model", text: "Sorry, there was a connection error. Please try again later." }]);
      } finally {
        setIsLoading(false);
      }
    };
    if (!selectedChar) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-3", children: "Conversation simulator" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Pick a character and practice speaking German freely. The replies are written in advance: say your part out loud or type it." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: CHAT_CHARACTERS.map((char) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => initChat(char),
            className: "bg-white p-6 rounded-3xl shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center group",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${char.bg} ${char.color}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(char.icon, { className: "w-10 h-10" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-2", children: char.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-500 text-sm leading-relaxed line-clamp-3", children: [
                char.role.split(". ")[1],
                " ",
                char.role.split(". ")[2]
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "mt-6 px-6 py-2 rounded-full border-2 border-slate-200 text-slate-600 font-medium group-hover:border-purple-500 group-hover:text-purple-600 transition-colors", children: "Select" })
            ]
          },
          char.id
        )) })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto h-[600px] flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full flex items-center justify-center ${selectedChar.bg} ${selectedChar.color}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(selectedChar.icon, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800", children: selectedChar.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xs text-green-600 font-medium flex items-center gap-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-green-500 inline-block" }),
              " Online (B2-C1)"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setSelectedChar(null),
            className: "text-slate-400 hover:text-slate-700 text-sm font-medium px-3 py-1 bg-white rounded-full border border-slate-200 shadow-sm",
            children: "Change partner"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50", children: [
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: `max-w-[80%] rounded-2xl p-4 relative group
              ${msg.role === "user" ? "bg-purple-600 text-white rounded-br-none" : "bg-white text-slate-800 border border-slate-200 shadow-sm rounded-bl-none"}`,
            children: [
              msg.role === "model" && idx !== 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: () => playAudio(msg.text),
                  className: "absolute -right-12 top-2 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-purple-100 hover:text-purple-600 transition-colors",
                  title: "Listen to the reply",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 ml-0.5", fill: "currentColor" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "whitespace-pre-wrap leading-relaxed", children: msg.text })
            ]
          }
        ) }, idx)),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-200 shadow-sm rounded-2xl rounded-bl-none p-4 flex gap-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "0ms" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "150ms" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-300 rounded-full animate-bounce", style: { animationDelay: "300ms" } })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "form",
          {
            onSubmit: (e) => {
              e.preventDefault();
              sendMessage();
            },
            className: "flex gap-2 relative",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "text",
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  placeholder: "Schreiben Sie Ihre Nachricht auf Deutsch...",
                  className: "flex-1 bg-slate-100 border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-purple-400 outline-none text-slate-800 pr-16",
                  disabled: isLoading || !API_KEY
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  type: "submit",
                  disabled: isLoading || !input.trim() || !API_KEY,
                  className: "absolute right-2 top-2 bottom-2 aspect-square bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:hover:bg-purple-600",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5 ml-1" })
                }
              )
            ]
          }
        ),
        !API_KEY && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-red-500 text-xs text-center mt-2", children: "Please add the API_KEY to the code for the chat to work." })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App2 = WorkLifeBalanceApp || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App2, {}));
})();
