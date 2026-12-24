/* in-hospital */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
  var __iconData2 = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
    ]
  };
  __iconData2.node;
  var ArrowRight = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData5 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData5.node;
  var CircleCheckBig = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData6 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData6.node;
  var CircleExclamationPoint = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData8 = {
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
  __iconData8.node;
  var MapPin = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData9 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData9.node;
  var Menu = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var MessageCircle = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pill.mjs
  var __iconData11 = {
    name: "pill",
    size: 24,
    node: [
      [
        "path",
        { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7", key: "65s0o" }
      ],
      ["path", { d: "m8.5 8.5 7 7", key: "rvfmvr" }]
    ]
  };
  __iconData11.node;
  var Pill = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData12 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData12.node;
  var RefreshCw = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
  var __iconData13 = {
    name: "stethoscope",
    size: 24,
    node: [
      ["path", { d: "M11 2v2", key: "1539x4" }],
      ["path", { d: "M5 2v2", key: "1yf1q8" }],
      ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
      ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
      ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
    ]
  };
  __iconData13.node;
  var Stethoscope = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData14 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData14.node;
  var User = createLucideIcon(__iconData14);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData16 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData16.node;
  var X = createLucideIcon(__iconData16);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.length);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.length, true);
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
    view.setUint32(40, pcmData.length, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return new Blob([view], { type: "audio/wav" });
  };
  var writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  var WORD_GROUPS = {
    "Staff": {
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20, className: "text-blue-500" }),
      items: [
        { de: "der Arzt", ru: "Doctor", tr: "dair artst" },
        { de: "die Krankenschwester", ru: "Nurse", tr: "dee KRAHN-ken-shvess-tah" },
        { de: "der Patient", ru: "Patient", tr: "dair pah-tsee-ENT" },
        { de: "der Chirurg", ru: "Surgeon", tr: "dair khee-ROORK" },
        { de: "der Zahnarzt", ru: "Dentist", tr: "dair TSAHN-artst" }
      ]
    },
    "Places": {
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 20, className: "text-green-500" }),
      items: [
        { de: "das Krankenhaus", ru: "Hospital", tr: "dahs KRAHN-ken-hows" },
        { de: "die Notaufnahme", ru: "Emergency room", tr: "dee NOHT-owf-nah-muh" },
        { de: "das Wartezimmer", ru: "Waiting room", tr: "dahs VAR-tuh-tsim-ah" },
        { de: "die Apotheke", ru: "Pharmacy", tr: "dee ah-poh-TAY-kuh" },
        { de: "die Praxis", ru: "Doctor's office", tr: "dee PRAHK-sis" }
      ]
    },
    "Symptoms and body": {
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20, className: "text-red-500" }),
      items: [
        { de: "die Schmerzen", ru: "Pain", tr: "dee SHMAIR-tsen" },
        { de: "das Fieber", ru: "Fever", tr: "dahs FEE-bah" },
        { de: "der Husten", ru: "Cough", tr: "dair HOO-sten" },
        { de: "der Schnupfen", ru: "Runny nose", tr: "dair SHNOO-pfen" },
        { de: "der Kopf", ru: "Head", tr: "dair kopf" },
        { de: "der Bauch", ru: "Belly", tr: "dair bowkh" }
      ]
    },
    "Treatment and supplies": {
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { size: 20, className: "text-purple-500" }),
      items: [
        { de: "das Medikament", ru: "Medicine", tr: "dahs may-dee-kah-MENT" },
        { de: "das Rezept", ru: "Prescription", tr: "dahs ray-TSEPT" },
        { de: "die Tablette", ru: "Tablet", tr: "dee tah-BLET-uh" },
        { de: "die Spritze", ru: "Shot/syringe", tr: "dee SHPRIT-suh" },
        { de: "das Pflaster", ru: "Band-Aid", tr: "dahs PFLAHS-tah" },
        { de: "der Hustensaft", ru: "Cough syrup", tr: "dair HOO-sten-zahft" }
      ]
    },
    "Documents": {
      icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 20, className: "text-yellow-500" }),
      items: [
        { de: "der Termin", ru: "Appointment", tr: "dair tair-MEEN" },
        { de: "die Versicherungskarte", ru: "Insurance card", tr: "dee fair-ZIKH-uh-roongs-kar-tuh" },
        { de: "der Ausweis", ru: "ID card", tr: "dair OWS-vys" }
      ]
    }
  };
  var PHRASES = [
    { de: "Ich habe Kopfschmerzen", ru: "I have a headache", tr: "ikh HAH-buh KOPF-shmair-tsen" },
    { de: "Mir ist schwindelig", ru: "I feel dizzy", tr: "MEE-ah ist SHVIN-duh-likh" },
    { de: "Ich brauche Hilfe", ru: "I need help", tr: "ikh BROW-khuh HIL-fuh" },
    { de: "Atmen Sie tief ein", ru: "Take a deep breath", tr: "AHT-men zee teef ine" },
    { de: "Gute Besserung", ru: "Get well soon", tr: "GOO-tuh BESS-uh-roong" },
    { de: "Wo ist die Toilette?", ru: "Where is the restroom?", tr: "voh ist dee toh-ah-LET-uh?" },
    { de: "Ich bin allergisch gegen...", ru: "I'm allergic to...", tr: "ikh bin ah-LAIR-gish GAY-gen..." },
    { de: "Wie oft muss ich das nehmen?", ru: "How often do I have to take this?", tr: "vee oft moos ikh dahs NAY-men?" },
    { de: "Rufen Sie einen Arzt!", ru: "Call a doctor!", tr: "ROO-fen zee INE-en artst!" },
    { de: "Es tut hier weh", ru: "It hurts here", tr: "es toot HEE-ah vay" }
  ];
  var SPRACHMIX = [
    { text: "Last night I felt awful. I had ", type: "ru" },
    { text: "starke Bauchschmerzen", type: "de", translation: "severe stomach pain" },
    { text: ", so I decided not to wait until morning. I called a taxi and went to ", type: "ru" },
    { text: "das Krankenhaus", type: "de", translation: "the hospital" },
    { text: ".", type: "ru" },
    { text: " In the ER (", type: "ru" },
    { text: "in der Notaufnahme", type: "de", translation: "in the emergency room" },
    { text: ") there were a lot of people. ", type: "ru" },
    { text: "Die Krankenschwester", type: "de", translation: "Nurse" },
    { text: " asked me for my documents. ", type: "ru" },
    { text: "Ich habe meine Versicherungskarte gezeigt", type: "de", translation: "I showed my insurance card" },
    { text: " and sat down to wait. Twenty minutes later, in came ", type: "ru" },
    { text: "der Arzt", type: "de", translation: "the doctor" },
    { text: ". He was very kind and asked right away: '", type: "ru" },
    { text: "Was fehlt Ihnen?", type: "de", translation: "What seems to be the problem?" },
    { text: "'.", type: "ru" }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "At the front desk",
      lines: [
        { speaker: "Reception", de: "Guten Tag! Wie kann ich Ihnen helfen?", ru: "Hello! How can I help you?" },
        { speaker: "Patient", de: "Guten Tag. Ich habe einen Termin um 10 Uhr.", ru: "Hello. I have an appointment at 10 o'clock." },
        { speaker: "Reception", de: "Wie ist Ihr Name?", ru: "What is your name?" },
        { speaker: "Patient", de: "Mein Name ist Müller.", ru: "My name is Müller." }
      ]
    },
    {
      level: "Intermediate",
      title: "Seeing the doctor",
      lines: [
        { speaker: "Arzt", de: "Hallo, Herr Müller. Was fehlt Ihnen?", ru: "Hello, Mr. Müller. What seems to be the problem?" },
        { speaker: "Patient", de: "Ich habe seit drei Tagen Halsschmerzen und Fieber.", ru: "I've had a sore throat and a fever for three days." },
        { speaker: "Arzt", de: "Machen Sie bitte den Mund auf. Sagen Sie 'Aaa'.", ru: "Open your mouth, please. Say “Aaah”." },
        { speaker: "Patient", de: "Aaa... Ist es schlimm?", ru: "Aaah... Is it serious?" },
        { speaker: "Arzt", de: "Nein, nur eine Erkältung. Ich schreibe ein Rezept.", ru: "No, just a cold. I'll write you a prescription." }
      ]
    },
    {
      level: "Advanced",
      title: "At the pharmacy",
      lines: [
        { speaker: "Apotheker", de: "Bitte sehr, Ihr Medikament. Brauchen Sie noch etwas?", ru: "Here you go, your medicine. Do you need anything else?" },
        { speaker: "Patient", de: "Haben Sie etwas gegen Husten? Aber ohne Zucker.", ru: "Do you have anything for a cough? But sugar-free." },
        { speaker: "Apotheker", de: "Ja, dieser Sirup ist zuckerfrei. Nehmen Sie ihn dreimal täglich.", ru: "Yes, this syrup has no sugar. Take it three times a day." },
        { speaker: "Patient", de: "Vielen Dank. Kann ich mit Karte bezahlen?", ru: "Thank you very much. Can I pay by card?" }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "How do you say “I have a headache”?",
      options: [
        "Ich bin Kopfschmerzen.",
        "Ich habe Kopfschmerzen.",
        "Mein Kopf ist schmerz."
      ],
      correct: 1,
      explanation: "German describes symptoms with “haben” (to have) + a noun, just like English: I have a headache. The one difference: “Kopfschmerzen” is plural and takes no article."
    },
    {
      question: "Pick the right article: ___ Krankenhaus (neut.)",
      options: ["Der", "Die", "Das"],
      correct: 2,
      explanation: "Krankenhaus is neuter. It's made of kranken + HAUS, and Haus is neuter, so the article is Das."
    },
    {
      question: "The doctor asks: “Was fehlt ___?” (What seems to be the problem? Literally: what are you missing?)",
      options: ["Sie", "Ihnen", "Ihr"],
      correct: 1,
      explanation: "The verb fehlen takes the dative (Dativ). The formal “you” (Sie) turns into “Ihnen” in the Dativ."
    },
    {
      question: "What does “Gute Besserung” mean?",
      options: ["Good morning", "Have a good trip", "Get well soon"],
      correct: 2,
      explanation: "It's a fixed expression you say to someone who is sick. Literally: “good improvement”."
    },
    {
      question: "I'm going to the doctor: Ich gehe zu ___ Arzt.",
      options: ["dem", "den", "der"],
      correct: 0,
      explanation: "The preposition “zu” ALWAYS takes the Dativ. Der Arzt (masculine) becomes dem Arzt. (zu dem = zum)"
    },
    {
      question: "What does “Notaufnahme” mean?",
      options: ["Pharmacy", "Emergency room", "Operating room"],
      correct: 1,
      explanation: "Not (emergency) + Aufnahme (admission). It's where urgent cases go."
    }
  ];
  var BUILDER_TASKS = [
    {
      ru: "I have an appointment today.",
      words: ["Ich", "heute", "habe", "einen", "Termin"],
      correctOrder: ["Ich", "habe", "heute", "einen", "Termin"],
      explanation: "The verb (habe) has to come second. Ich (1) habe (2)..."
    },
    {
      ru: "The doctor is writing a prescription.",
      words: ["Der", "schreibt", "Arzt", "ein", "Rezept"],
      correctOrder: ["Der", "Arzt", "schreibt", "ein", "Rezept"],
      explanation: "Classic direct word order: subject (Der Arzt) + verb (schreibt) + object."
    },
    {
      ru: "Where is the hospital?",
      words: ["ist", "Wo", "das", "Krankenhaus"],
      correctOrder: ["Wo", "ist", "das", "Krankenhaus"],
      explanation: "In a question with a question word (Wo), the verb (ist) comes right after it."
    },
    {
      ru: "Today I'm not going to work.",
      words: ["Heute", "ich", "nicht", "gehe", "zur", "Arbeit"],
      correctOrder: ["Heute", "gehe", "ich", "nicht", "zur", "Arbeit"],
      explanation: "Inversion. If the sentence starts with something other than the subject (Heute), the verb (gehe) still stays in SECOND place and the subject (ich) moves to third."
    },
    {
      ru: "You have to take the medicine.",
      words: ["Du", "das", "Medikament", "musst", "nehmen"],
      correctOrder: ["Du", "musst", "das", "Medikament", "nehmen"],
      explanation: "The modal verb (musst) is in second place, and the main verb (nehmen) goes to the very end as an infinitive (Satzklammer)."
    }
  ];
  var Header = ({ activeSection, setActiveSection, heroImage, isMenuOpen, setIsMenuOpen }) => {
    const sections = [
      { id: "vocab", label: "Vocabulary" },
      { id: "sprachmix", label: "Story" },
      { id: "dialogs", label: "Dialogues" },
      { id: "quiz", label: "Quiz" },
      { id: "builder", label: "Sentence builder" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center h-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-red-500 text-white p-2 rounded-xl shadow-lg shadow-red-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 24 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold text-xl text-gray-800 tracking-tight", children: [
            "Stellas",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-red-500", children: "Deutsch" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "hidden md:flex space-x-1", children: sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setActiveSection(section.id),
            className: `px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeSection === section.id ? "bg-gray-900 text-white shadow-md" : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"}`,
            children: section.label
          },
          section.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            className: "md:hidden p-2 rounded-lg hover:bg-gray-100",
            onClick: () => setIsMenuOpen(!isMenuOpen),
            children: isMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
          }
        )
      ] }) }),
      isMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden absolute w-full bg-white border-b border-gray-100 shadow-xl animate-in fade-in slide-in-from-top-5", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-2 pt-2 pb-3 space-y-1 sm:px-3", children: sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => {
            setActiveSection(section.id);
            setIsMenuOpen(false);
          },
          className: `block w-full text-left px-4 py-3 rounded-xl text-base font-medium ${activeSection === section.id ? "bg-red-50 text-red-600" : "text-gray-600 hover:bg-gray-50"}`,
          children: section.label.toUpperCase()
        },
        section.id
      )) }) })
    ] });
  };
  var SectionVocabulary = ({ speak }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in duration-500", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8", children: Object.entries(WORD_GROUPS).map(([groupName, groupData], idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-6 shadow-sm border border-gray-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-gray-800 mb-6 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "p-2 bg-gray-50 rounded-xl", children: groupData.icon }),
        groupName
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4", children: groupData.items.map((item, itemIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => speak(item.de),
          className: "group bg-gray-50 rounded-2xl p-4 hover:bg-white hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer border border-transparent hover:border-gray-100 relative",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "text-red-400", size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-gray-800 mb-1", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-mono text-gray-400 mb-2", children: item.tr }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-gray-600", children: item.ru })
          ]
        },
        itemIdx
      )) })
    ] }, idx)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-gray-900 to-gray-800 rounded-[32px] p-8 shadow-lg text-white", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold mb-6 flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "text-red-400" }),
        "Useful phrases"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: PHRASES.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => speak(item.de),
          className: "group bg-white/10 backdrop-blur-lg rounded-2xl p-5 hover:bg-white/20 transition-all cursor-pointer border border-white/5 hover:border-white/20 relative",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "text-white", size: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-medium mb-1 pr-6", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-mono text-gray-400 mb-3", children: item.tr }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-gray-300 font-light", children: item.ru })
          ]
        },
        idx
      )) })
    ] })
  ] });
  var SectionSprachmix = ({ speak }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 animate-in zoom-in-95 duration-500", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-6 flex items-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "mr-2 text-red-500" }),
      "Story: Der Notfall"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "prose prose-lg text-gray-600 leading-relaxed", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: SPRACHMIX.map((part, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.type === "ru" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.text }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => speak(part.text),
        className: "inline-flex items-center px-2 py-0.5 mx-1 bg-red-50 text-red-700 rounded-lg font-medium border border-red-100 hover:bg-red-100 hover:scale-105 transition-all cursor-pointer",
        title: part.translation,
        children: [
          part.text,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "ml-1 opacity-50" })
        ]
      }
    ) }, idx)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 bg-blue-50 p-4 rounded-2xl text-sm text-blue-700 flex items-start", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "mr-2 flex-shrink-0", size: 18 }),
      "Tap the words marked in red to hear them and see the translation."
    ] })
  ] });
  var SectionDialogs = ({ speak }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-in slide-in-from-right-10 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-2 overflow-x-auto pb-2 scrollbar-hide", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-5 py-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors ${activeDialog === idx ? "bg-gray-800 text-white" : "bg-white text-gray-600 border border-gray-200"}`,
          children: [
            d.title,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-xs opacity-70 ml-1", children: [
              "(",
              d.level,
              ")"
            ] })
          ]
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 min-h-[400px]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${line.speaker === "Patient" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] sm:max-w-[70%] rounded-2xl p-4 ${line.speaker === "Patient" ? "bg-blue-600 text-white rounded-tr-none" : "bg-gray-100 text-gray-800 rounded-tl-none"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold opacity-70 mb-1 uppercase tracking-wider", children: line.speaker }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-lg font-medium mb-2 flex items-center gap-2", children: [
          line.de,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => speak(line.de), className: "p-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm ${line.speaker === "Patient" ? "text-blue-100" : "text-gray-500"}`, children: line.ru })
      ] }) }, idx)) }) })
    ] });
  };
  var SectionQuiz = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const handleAnswer = (qIdx, optIdx) => {
      setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-8 animate-in fade-in duration-700", children: QUIZ.map((q, qIdx) => {
      const isAnswered = answers[qIdx] !== void 0;
      const isCorrect = answers[qIdx] === q.correct;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-6 shadow-sm border border-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-bold text-gray-800 mb-4 flex items-start gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-gray-100 text-gray-500 w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0", children: qIdx + 1 }),
          q.question
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 pl-11", children: q.options.map((opt, optIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => !isAnswered && handleAnswer(qIdx, optIdx),
            disabled: isAnswered,
            className: `w-full text-left px-5 py-3 rounded-xl transition-all border-2 ${isAnswered ? optIdx === q.correct ? "border-green-500 bg-green-50 text-green-700" : optIdx === answers[qIdx] ? "border-red-500 bg-red-50 text-red-700" : "border-transparent bg-gray-50 text-gray-400" : "border-transparent bg-gray-50 hover:bg-gray-100 text-gray-700"}`,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
              opt,
              isAnswered && optIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 18, className: "text-green-600" }),
              isAnswered && optIdx === answers[qIdx] && optIdx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18, className: "text-red-600" })
            ] })
          },
          optIdx
        )) }),
        isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-4 ml-11 p-4 rounded-xl text-sm animate-in slide-in-from-top-2 ${isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-bold mb-1 flex items-center gap-2", children: [
            isCorrect ? "Correct!" : "Wrong!",
            !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { size: 16 })
          ] }),
          q.explanation
        ] })
      ] }, qIdx);
    }) });
  };
  var SectionBuilder = ({ speak }) => {
    const [currentTask, setCurrentTask] = (0, import_react4.useState)(0);
    const [userOrder, setUserOrder] = (0, import_react4.useState)([]);
    const [availableWords, setAvailableWords] = (0, import_react4.useState)([]);
    const [status, setStatus] = (0, import_react4.useState)("idle");
    (0, import_react4.useEffect)(() => {
      resetTask();
    }, [currentTask]);
    const resetTask = () => {
      const words = [...BUILDER_TASKS[currentTask].words].sort(() => Math.random() - 0.5);
      setAvailableWords(words);
      setUserOrder([]);
      setStatus("idle");
    };
    const handleWordClick = (word, fromBank) => {
      if (status !== "idle") return;
      if (fromBank) {
        setAvailableWords((prev) => prev.filter((w) => w !== word));
        setUserOrder((prev) => [...prev, word]);
      } else {
        setUserOrder((prev) => prev.filter((w) => w !== word));
        setAvailableWords((prev) => [...prev, word]);
      }
    };
    const checkAnswer = () => {
      const isCorrect = JSON.stringify(userOrder) === JSON.stringify(BUILDER_TASKS[currentTask].correctOrder);
      setStatus(isCorrect ? "success" : "error");
      if (isCorrect) speak(userOrder.join(" "));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white rounded-[40px] shadow-xl overflow-hidden border border-gray-100 animate-in zoom-in-95", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-900 p-8 text-center relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-full bg-gradient-to-r from-gray-800 to-gray-900 z-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-gray-400 text-sm uppercase tracking-widest mb-2", children: [
            "Task ",
            currentTask + 1,
            " of ",
            BUILDER_TASKS.length
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-white", children: BUILDER_TASKS[currentTask].ru })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `min-h-[80px] bg-gray-50 rounded-2xl border-2 border-dashed p-4 flex flex-wrap gap-2 transition-colors mb-8 ${status === "success" ? "border-green-500 bg-green-50" : status === "error" ? "border-red-300 bg-red-50" : "border-gray-300"}`, children: [
          userOrder.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-gray-400 w-full text-center self-center", children: "Tap the words below" }),
          userOrder.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleWordClick(word, false),
              className: "bg-white shadow-sm border border-gray-200 px-4 py-2 rounded-xl text-lg font-medium hover:border-red-400 transition-all animate-in zoom-in",
              children: word
            },
            `${word}-${idx}`
          ))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-8 min-h-[60px]", children: availableWords.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleWordClick(word, true),
            className: "bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-lg font-medium hover:bg-gray-200 transition-colors",
            children: word
          },
          `${word}-${idx}`
        )) }),
        status !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mb-6 p-4 rounded-xl text-sm ${status === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"} animate-in slide-in-from-bottom-2`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold mb-1", children: status === "success" ? "Great! The verb is in second place." : "The word order is off." }),
          BUILDER_TASKS[currentTask].explanation
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: resetTask,
              className: "p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 })
            }
          ),
          status === "idle" || status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: checkAnswer,
              disabled: userOrder.length === 0,
              className: "bg-gray-900 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-gray-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100",
              children: "Check"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setCurrentTask((prev) => (prev + 1) % BUILDER_TASKS.length),
              className: "bg-green-500 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-green-200 hover:bg-green-600 hover:scale-105 active:scale-95 transition-all flex items-center gap-2",
              children: [
                "Next ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })
              ]
            }
          )
        ] })
      ] })
    ] });
  };
  var App = () => {
    const [activeSection, setActiveSection] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isMenuOpen, setIsMenuOpen] = (0, import_react4.useState)(false);
    const [audioCache, setAudioCache] = (0, import_react4.useState)({});
    const [isLoadingImage, setIsLoadingImage] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setIsLoadingImage(true);
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "A friendly, futuristic hospital waiting room in Pixar style, soft lighting, cute medical robots, warm colors, clean aesthetic, high detail, surrealism" }],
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
          setIsLoadingImage(false);
        }
      };
      generateHero();
    }, []);
    const speak = async (text) => {
      if (audioCache[text]) {
        const audio = new Audio(URL.createObjectURL(audioCache[text]));
        audio.play();
        return;
      }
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
        const audioContent = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (audioContent) {
          const binaryString = atob(audioContent);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBlob = pcmToWav(bytes, 24e3);
          setAudioCache((prev) => ({ ...prev, [text]: wavBlob }));
          const audio = new Audio(URL.createObjectURL(wavBlob));
          audio.play();
        }
      } catch (e) {
        console.error("TTS failed", e);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gray-50 font-sans selection:bg-red-100 selection:text-red-900 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        Header,
        {
          activeSection,
          setActiveSection,
          heroImage,
          isMenuOpen,
          setIsMenuOpen
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-10 relative rounded-[40px] overflow-hidden shadow-2xl h-64 md:h-80 bg-gray-200 flex items-center justify-center", children: [
          heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hospital Theme", className: "w-full h-full object-cover animate-in fade-in duration-1000" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-gray-400 animate-pulse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 48, className: "mb-2 opacity-50" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Generating Pixar World..." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-white", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-5xl font-bold mb-2 tracking-tight", children: "Im Krankenhaus" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-gray-200 font-medium opacity-90", children: "Learn to talk to a doctor without fear" })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "transition-all duration-300", children: [
          activeSection === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionVocabulary, { speak }),
          activeSection === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionSprachmix, { speak }),
          activeSection === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionDialogs, { speak }),
          activeSection === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionQuiz, {}),
          activeSection === "builder" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionBuilder, { speak })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "fixed bottom-6 right-6 bg-gray-900 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform z-40 md:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, {}) })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
