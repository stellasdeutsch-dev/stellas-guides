/* doctor-appointment-by-phone */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book.mjs
  var __iconData4 = {
    name: "book",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
          key: "k3hazp"
        }
      ]
    ]
  };
  __iconData4.node;
  var Book = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/brain.mjs
  var __iconData5 = {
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
  __iconData5.node;
  var Brain = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData6 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData6.node;
  var Check = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/hammer.mjs
  var __iconData7 = {
    name: "hammer",
    size: 24,
    node: [
      ["path", { d: "m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9", key: "1hayfq" }],
      ["path", { d: "m18 15 4-4", key: "16gjal" }],
      [
        "path",
        {
          d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",
          key: "15ts47"
        }
      ]
    ]
  };
  __iconData7.node;
  var Hammer = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData8 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData8.node;
  var LoaderCircle = createLucideIcon(__iconData8);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var MessageSquare = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Sparkles = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Stethoscope = createLucideIcon(__iconData14);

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
    const byteLength = pcmData.length - pcmData.length % 2;
    const buffer = new ArrayBuffer(44 + byteLength);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + byteLength, true);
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
    view.setUint32(40, byteLength, true);
    const pcmInt16 = new Int16Array(pcmData.buffer, pcmData.byteOffset, byteLength / 2);
    for (let i = 0; i < pcmInt16.length; i++) {
      view.setInt16(44 + i * 2, pcmInt16[i], true);
    }
    return buffer;
  };
  var VOCABULARY_DATA = {
    words: [
      { de: "der Termin", tr: "tair-MEEN", ru: "appointment" },
      { de: "der Arzt", tr: "artst", ru: "doctor" },
      { de: "die Praxis", tr: "PRAHK-sis", ru: "doctor's office" },
      { de: "die Versicherungskarte", tr: "fair-ZIKH-uh-roongs-kar-tuh", ru: "insurance card" },
      { de: "gesetzlich", tr: "guh-ZETS-likh", ru: "publicly (insured)" },
      { de: "privat", tr: "pree-VAHT", ru: "privately (insured)" },
      { de: "die Beschwerden", tr: "buh-SHVAIR-den", ru: "complaints / symptoms" },
      { de: "die Schmerzen", tr: "SHMAIR-tsen", ru: "pain" },
      { de: "dringend", tr: "DRING-ent", ru: "urgent" },
      { de: "der Notfall", tr: "NOHT-fahl", ru: "emergency" },
      { de: "die Sprechstunde", tr: "SHPREKH-shtoon-duh", ru: "office hours" },
      { de: "vereinbaren", tr: "fair-INE-bah-ren", ru: "to arrange / schedule" },
      { de: "absagen", tr: "AHP-zah-gen", ru: "to cancel" },
      { de: "verschieben", tr: "fair-SHEE-ben", ru: "to reschedule" },
      { de: "das Wartezimmer", tr: "VAR-tuh-tsim-ah", ru: "waiting room" },
      { de: "die Überweisung", tr: "ü-bah-VY-zoong", ru: "referral (to a specialist)" },
      { de: "der Hausarzt", tr: "HOWS-artst", ru: "family doctor" },
      { de: "der Facharzt", tr: "FAHKH-artst", ru: "specialist" },
      { de: "vorbeikommen", tr: "for-BY-kom-en", ru: "to drop by" },
      { de: "das Quartal", tr: "kvar-TAHL", ru: "quarter (three months)" }
    ],
    phrases: [
      { de: "Ich möchte einen Termin vereinbaren.", tr: "ikh MÖKH-tuh INE-en tair-MEEN fair-INE-bah-ren", ru: "I'd like to make an appointment." },
      { de: "Haben Sie heute noch etwas frei?", tr: "HAH-ben zee HOY-tuh nokh ET-vahs fry?", ru: "Do you have anything open today?" },
      { de: "Es ist ein Notfall.", tr: "es ist ine NOHT-fahl", ru: "It's an emergency." },
      { de: "Ich habe starke Schmerzen.", tr: "ikh HAH-buh SHTAR-kuh SHMAIR-tsen", ru: "I'm in a lot of pain." },
      { de: "Sind Sie gesetzlich oder privat versichert?", tr: "zint zee guh-ZETS-likh OH-dah pree-VAHT fair-ZIKH-ert?", ru: "Do you have public or private insurance?" },
      { de: "Bitte bringen Sie Ihre Versichertenkarte mit.", tr: "BIT-uh BRING-en zee EE-ruh fair-ZIKH-er-ten-kar-tuh mit", ru: "Please bring your insurance card." },
      { de: "Passt es Ihnen am Montag um 10 Uhr?", tr: "pahst es EE-nen ahm MOHN-tahk oom tsayn OO-ah?", ru: "Does Monday at 10 work for you?" },
      { de: "Leider ist alles voll.", tr: "LY-dah ist AH-les fol", ru: "I'm afraid we're fully booked." },
      { de: "Ich muss den Termin absagen.", tr: "ikh moos dayn tair-MEEN AHP-zah-gen", ru: "I have to cancel my appointment." },
      { de: "Können wir den Termin verschieben?", tr: "KÖN-en vee-ah dayn tair-MEEN fair-SHEE-ben?", ru: "Can we reschedule the appointment?" },
      { de: "Ich habe Husten und Schnupfen.", tr: "ikh HAH-buh HOO-sten oont SHNOO-pfen", ru: "I have a cough and a runny nose." },
      { de: "Brauche ich eine Überweisung?", tr: "BROW-khuh ikh INE-uh ü-bah-VY-zoong?", ru: "Do I need a referral?" },
      { de: "Bitte nehmen Sie im Wartezimmer Platz.", tr: "BIT-uh NAY-men zee im VAR-tuh-tsim-ah plahts", ru: "Please have a seat in the waiting room." },
      { de: "Der Arzt kommt gleich.", tr: "dair artst komt glykh", ru: "The doctor will be right with you." },
      { de: "Gute Besserung!", tr: "GOO-tuh BESS-uh-roong!", ru: "Get well soon!" }
    ]
  };
  var SPRACHMIX_STORY = [
    [
      { text: "One morning Anton woke up with terrible ", lang: "ru" },
      { text: "Rückenschmerzen", lang: "de", audio: "Rückenschmerzen" },
      { text: " (back pain). He realized he couldn't go to work and urgently needed an ", lang: "ru" },
      { text: "Arzttermin", lang: "de", audio: "Arzttermin" },
      { text: ". He picked up the phone and called the ", lang: "ru" },
      { text: "Hausarztpraxis", lang: "de", audio: "Hausarztpraxis" },
      { text: ".", lang: "ru" }
    ],
    [
      { text: "The medical assistant (die Arzthelferin) answered: 'Guten Morgen, Praxis Dr. Müller, wie kann ich Ihnen helfen?' Anton said: 'Guten Morgen, ich habe starke ", lang: "ru" },
      { text: "Schmerzen", lang: "de", audio: "Schmerzen" },
      { text: " und brauche ", lang: "ru" },
      { text: "dringend", lang: "de", audio: "dringend" },
      { text: " Hilfe.' The assistant sighed and checked the schedule on her computer.", lang: "ru" }
    ],
    [
      { text: "'I'm afraid today is ", lang: "ru" },
      { text: "alles voll", lang: "de", audio: "alles voll" },
      { text: " (fully booked),' she said. 'Could you come ", lang: "ru" },
      { text: "morgen früh", lang: "de", audio: "morgen früh" },
      { text: " instead?' Anton groaned, because his back hurt badly. He asked: 'Maybe I could just ", lang: "ru" },
      { text: "vorbeikommen", lang: "de", audio: "vorbeikommen" },
      { text: " (drop by) and ", lang: "ru" },
      { text: "warten", lang: "de", audio: "warten" },
      { text: "?'", lang: "ru" }
    ],
    [
      { text: "'All right,' the assistant agreed. 'But you'll have to bring your ", lang: "ru" },
      { text: "Versicherungskarte", lang: "de", audio: "Versicherungskarte" },
      { text: " and maybe wait a long time in the ", lang: "ru" },
      { text: "Wartezimmer", lang: "de", audio: "Wartezimmer" },
      { text: ".' Anton was happy even with that. 'Danke, ich komme sofort!' (Thanks, I'll be right there!) he said.", lang: "ru" }
    ]
  ];
  var DIALOGS_DATA = [
    {
      level: "Basic",
      title: "A simple appointment",
      lines: [
        { speaker: "Praxis", text: "Praxis Dr. Weber, guten Tag.", translation: "Dr. Weber's office, hello." },
        { speaker: "Patient", text: "Guten Tag. Ich möchte einen Termin vereinbaren.", translation: "Hello. I'd like to make an appointment." },
        { speaker: "Praxis", text: "Gerne. Sind Sie schon Patient bei uns?", translation: "Of course. Are you already a patient here?" },
        { speaker: "Patient", text: "Ja, mein Name ist Schmidt.", translation: "Yes, my name is Schmidt." },
        { speaker: "Praxis", text: "Können Sie am Dienstag um 14 Uhr?", translation: "Can you come on Tuesday at 2 p.m.?" },
        { speaker: "Patient", text: "Ja, das passt mir gut.", translation: "Yes, that works for me." }
      ]
    },
    {
      level: "Medium",
      title: "Sorting out the details",
      lines: [
        { speaker: "Praxis", text: "Praxis Dr. Klein, Müller am Apparat.", translation: "Dr. Klein's office, Müller speaking." },
        { speaker: "Patient", text: "Hallo. Ich brauche einen Termin zur Kontrolle.", translation: "Hello. I need an appointment for a checkup." },
        { speaker: "Praxis", text: "Wie sind Sie versichert? Gesetzlich oder privat?", translation: "What insurance do you have? Public or private?" },
        { speaker: "Patient", text: "Ich bin bei der AOK, also gesetzlich.", translation: "I'm with AOK, so public." },
        { speaker: "Praxis", text: "Alles klar. Haben Sie akute Beschwerden?", translation: "All right. Do you have any acute symptoms?" },
        { speaker: "Patient", text: "Nein, nur eine Routineuntersuchung.", translation: "No, just a routine exam." }
      ]
    },
    {
      level: "Hard",
      title: "No openings (Notfall)",
      lines: [
        { speaker: "Patient", text: "Guten Tag, hier ist Meier. Ich habe furchtbare Zahnschmerzen.", translation: "Hello, this is Meier. I have a terrible toothache." },
        { speaker: "Praxis", text: "Oh, das tut mir leid. Aber wir sind heute komplett voll.", translation: "Oh, I'm sorry to hear that. But we're completely booked today." },
        { speaker: "Patient", text: "Es ist wirklich ein Notfall! Ich habe die ganze Nacht nicht geschlafen.", translation: "It really is an emergency! I didn't sleep all night." },
        { speaker: "Praxis", text: "Verstehe. Wenn Sie Zeit mitbringen, können Sie jetzt kommen.", translation: "I understand. If you have time (to wait), you can come now." },
        { speaker: "Patient", text: "Ja, natürlich. Ich warte gerne.", translation: "Yes, of course. I'm happy to wait." },
        { speaker: "Praxis", text: "Gut, aber vergessen Sie Ihre Karte nicht!", translation: "Good, but don't forget your card!" }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you say “I'd like to make an appointment”?",
      options: ["Ich will einen Termin machen.", "Ich möchte einen Termin vereinbaren.", "Ich muss einen Termin sagen."],
      correct: 1,
      explanation: "“Vereinbaren” (to arrange) is the standard, polite verb for appointments. “Ich will” sounds pushy, and “machen” is very casual."
    },
    {
      question: "What does “Sind Sie gesetzlich versichert” mean?",
      options: ["Are you insured legally?", "Do you have public insurance?", "Do you work for the police?"],
      correct: 1,
      explanation: "Germany has two insurance systems: “gesetzlich” (public, by law) and “privat” (private)."
    },
    {
      question: "You're calling the doctor because of acute pain. What do you say?",
      options: ["Es ist ein Notfall.", "Ich habe Zeit.", "Das ist ein Termin."],
      correct: 0,
      explanation: "“Notfall” means emergency. It's the magic word that gets you seen without an appointment."
    },
    {
      question: "Which prepositions go here: “__ Montag __ 10 Uhr”?",
      options: ["am / um", "im / am", "um / im"],
      correct: 0,
      explanation: "Days of the week take “am” (an dem), clock times always take “um”."
    },
    {
      question: "What is “Die Überweisung”?",
      options: ["Prescription", "Referral to another doctor", "Sick note"],
      correct: 1,
      explanation: "It's the referral your Hausarzt (family doctor) gives you so you can see a Facharzt (specialist)."
    },
    {
      question: "Word order: “Leider ___ alles voll.”",
      options: ["ist heute", "heute ist", "ist es"],
      correct: 0,
      explanation: "The V2 rule: the verb (ist) is always in second place. “Leider” (1) -> “ist” (2) -> “heute alles voll”."
    }
  ];
  var SENTENCE_BUILDER_DATA = [
    {
      id: 1,
      words: ["Ich", "einen", "möchte", "Termin", "vereinbaren"],
      correctOrder: ["Ich", "möchte", "einen", "Termin", "vereinbaren"],
      translation: "I would like to make an appointment.",
      rule: "The modal verb (möchte) is in 2nd place, the main verb (vereinbaren) at the very end."
    },
    {
      id: 2,
      words: ["Haben", "heute", "Sie", "Zeit", "?"],
      correctOrder: ["Haben", "Sie", "heute", "Zeit", "?"],
      translation: "Do you have time today?",
      rule: "In a question without a question word (Ja/Nein Frage), the verb comes 1st."
    },
    {
      id: 3,
      words: ["komme", "Ich", "vorbei", "morgen"],
      correctOrder: ["Ich", "komme", "morgen", "vorbei"],
      translation: "I'll drop by tomorrow.",
      rule: "A separable verb (vorbeikommen): the stem (komme) is in 2nd place, the prefix (vorbei) at the end."
    },
    {
      id: 4,
      words: ["Montag", "Am", "habe", "keine", "ich", "Zeit"],
      correctOrder: ["Am", "Montag", "habe", "ich", "keine", "Zeit"],
      translation: "On Monday I don't have time.",
      rule: "Inversion: if time comes 1st (Am Montag), the verb (habe) is 2nd and the subject (ich) moves to 3rd."
    },
    {
      id: 5,
      words: ["die", "Sie", "Karte", "Haben", "dabei", "?"],
      correctOrder: ["Haben", "Sie", "die", "Karte", "dabei", "?"],
      translation: "Do you have the card with you?",
      rule: "A question with the verb “dabeihaben” (to have with you). The verb comes 1st, the “dabei” part at the end."
    }
  ];
  var SIMULATION_DATA = {
    title: "At the front desk (Rezeption)",
    description: "Talk to the receptionist. Pick the right answers to check in.",
    steps: [
      {
        id: 1,
        npcText: "Guten Morgen. Willkommen in der Praxis Dr. Stein. Haben Sie einen Termin?",
        npcTranslation: "Good morning. Welcome to Dr. Stein's office. Do you have an appointment?",
        options: [
          { text: "Nein, ich will Brot kaufen.", feedback: "You came to the doctor, not the bakery!", correct: false },
          { text: "Guten Morgen. Ja, ich habe einen Termin um 10 Uhr.", feedback: "Great, that's a correct and polite answer.", correct: true, nextStep: 2 },
          { text: "Ich bin Arzt.", feedback: "But you're the patient here.", correct: false }
        ]
      },
      {
        id: 2,
        npcText: "Alles klar, Herr Schmidt. Haben Sie Ihre Versichertenkarte dabei?",
        npcTranslation: "All right, Mr. Schmidt. Do you have your insurance card with you?",
        options: [
          { text: "Nein, ich bezahle mit Bananen.", feedback: "That's not how it works in Germany :)", correct: false },
          { text: "Was ist eine Karte?", feedback: "A bit too philosophical for the front desk.", correct: false },
          { text: "Ja, hier bitte.", feedback: "Perfect. Short and to the point.", correct: true, nextStep: 3 }
        ]
      },
      {
        id: 3,
        npcText: "Vielen Dank. Das Wartezimmer ist da vorne links. Bitte nehmen Sie Platz.",
        npcTranslation: "Thank you. The waiting room is up ahead on the left. Please have a seat.",
        options: [
          { text: "Danke, ich warte.", feedback: "Correct! Now all you have to do is wait for the doctor.", correct: true, nextStep: "finish" },
          { text: "Ich gehe nach Hause.", feedback: "But you haven't seen the doctor yet!", correct: false },
          { text: "Nein, ich stehe lieber.", feedback: "You can, but “Platz nehmen” is the standard polite invitation to sit down.", correct: false }
        ]
      }
    ]
  };
  function MedicalGermanApp() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [audioCache, setAudioCache] = (0, import_react4.useState)({});
    const [currentAudio, setCurrentAudio] = (0, import_react4.useState)(null);
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isMenuOpen, setIsMenuOpen] = (0, import_react4.useState)(false);
    const [loadingImage, setLoadingImage] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        setLoadingImage(true);
        try {
          const prompt = "Pixar style surrealism, 3d render. A friendly cartoon doctor desk with a telephone, a stethoscope and a calendar, cute german medical clinic interior, soft lighting, blue and teal color palette, high quality.";
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt }],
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
      if (currentAudio) return;
      setCurrentAudio(text);
      try {
        if (audioCache[text]) {
          const audio = new Audio(audioCache[text]);
          await audio.play();
          audio.onended = () => setCurrentAudio(null);
          return;
        }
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
        if (!response.ok) throw new Error("TTS API Failed: " + response.statusText);
        const data = await response.json();
        const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          const binaryString = window.atob(base64Audio);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          const wavBuffer = pcmToWav(bytes);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const url = URL.createObjectURL(blob);
          setAudioCache((prev) => ({ ...prev, [text]: url }));
          const audio = new Audio(url);
          await audio.play();
          audio.onended = () => setCurrentAudio(null);
        } else {
          throw new Error("No audio data received");
        }
      } catch (error) {
        console.error(error);
        alert("Couldn't play the audio. Check your connection or the API key.");
        setCurrentAudio(null);
      }
    };
    const renderContent = () => {
      switch (activeTab) {
        case "vocabulary":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS, currentAudio });
        case "sprachmix":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, { playTTS, currentAudio });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS, currentAudio });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {});
        case "builder":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuilderSection, {});
        case "simulation":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimulationSection, { playTTS, currentAudio });
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS });
      }
    };
    const NavItem = ({ id, icon: Icon2, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick: () => {
          setActiveTab(id);
          setIsMenuOpen(false);
        },
        className: `flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-300 w-full md:w-auto
        ${activeTab === id ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105" : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: label })
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "md:hidden flex justify-between items-center p-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { className: "text-blue-500" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-lg text-slate-800", children: "ArztTermin" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setIsMenuOpen(!isMenuOpen), className: "p-2 bg-slate-100 rounded-full", children: isMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 24 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 24 }) })
      ] }),
      isMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "md:hidden fixed inset-0 bg-white z-40 pt-20 px-6 space-y-2 animate-fade-in overflow-y-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: Book, label: "Vocabulary" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: BookOpen, label: "Story" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageCircle, label: "Dialogues" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "simulation", icon: MessageSquare, label: "Simulator" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: Brain, label: "Quiz" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "builder", icon: Hammer, label: "Sentence builder" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto md:p-8 p-4 flex gap-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex flex-col w-64 space-y-4 sticky top-8 h-fit", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/40", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3 mb-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-500 p-2.5 rounded-xl shadow-lg shadow-blue-500/30", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { className: "text-white", size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "font-bold text-xl text-slate-800", children: "Stellas Deutsch" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 font-medium tracking-wide", children: "DEUTSCH LERNEN" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "vocabulary", icon: Book, label: "Vocabulary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "sprachmix", icon: BookOpen, label: "Story" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "dialogs", icon: MessageCircle, label: "Dialogues" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "simulation", icon: MessageSquare, label: "Simulator" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "quiz", icon: Brain, label: "Quiz" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, { id: "builder", icon: Hammer, label: "Sentence builder" })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "flex-1 space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-48 md:h-64 rounded-[32px] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.1)] group", children: [
            loadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "text-blue-400 animate-spin" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-400 text-sm font-medium", children: "Loading…" })
            ] }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Doctor Appointment Art", className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 64, className: "text-white/20" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-white font-bold text-3xl", children: "Doctor's appointment" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 backdrop-blur-xl min-h-[500px] rounded-[32px] p-6 md:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/40 transition-all duration-300", children: renderContent() })
        ] })
      ] })
    ] });
  }
  var VocabularySection = ({ playTTS, currentAudio }) => {
    const [filter, setFilter] = (0, import_react4.useState)("words");
    const items = filter === "words" ? VOCABULARY_DATA.words : VOCABULARY_DATA.phrases;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-2 bg-slate-100 p-1 rounded-2xl w-fit", children: ["words", "phrases"].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setFilter(f),
          className: `px-6 py-2 rounded-xl text-sm font-semibold transition-all ${filter === f ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`,
          children: f === "words" ? "Words (Wörter)" : "Phrases (Sätze)"
        },
        f
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => playTTS(item.de),
          className: "group cursor-pointer bg-white border border-slate-100 p-4 rounded-2xl hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200 relative overflow-hidden",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 text-slate-300 group-hover:text-blue-500 transition-colors", children: currentAudio === item.de ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 20, className: "animate-spin text-blue-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-800 pr-8", children: item.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-500 font-mono text-sm mt-1", children: item.tr }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2 text-sm", children: item.ru })
          ]
        },
        idx
      )) })
    ] });
  };
  var SprachmixSection = ({ playTTS, currentAudio }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 animate-fade-in max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800", children: "Story: a bad back" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Tap the highlighted words to hear them." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 leading-relaxed text-lg text-slate-700", children: SPRACHMIX_STORY.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bg-slate-50/50 p-6 rounded-3xl border border-slate-100", children: paragraph.map((segment, sIdx) => {
        if (segment.lang === "de") {
          const isPlaying = currentAudio === segment.audio;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => playTTS(segment.audio),
              className: `cursor-pointer inline-flex items-center mx-1 px-2 py-0.5 rounded-lg font-semibold transition-all border
                      ${isPlaying ? "bg-blue-600 text-white scale-105 shadow-md border-blue-600" : "bg-blue-100 text-blue-700 hover:bg-blue-200 hover:scale-105 border-blue-200"}`,
              children: [
                segment.text,
                isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 12, className: "ml-1.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12, className: "ml-1.5 opacity-60" })
              ]
            },
            sIdx
          );
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: segment.text }, sIdx);
      }) }, pIdx)) })
    ] });
  };
  var DialogsSection = ({ playTTS, currentAudio }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: DIALOGS_DATA.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-4 py-2 rounded-xl text-sm font-semibold transition-all border
               ${activeDialog === idx ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/20" : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"}`,
          children: [
            d.level,
            ": ",
            d.title
          ]
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-4 max-h-[500px] overflow-y-auto", children: DIALOGS_DATA[activeDialog].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `flex flex-col max-w-[85%] ${line.speaker === "Patient" ? "ml-auto items-end" : "mr-auto items-start"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 mb-1 px-2", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                onClick: () => playTTS(line.text),
                className: `p-4 rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform relative group
                 ${line.speaker === "Patient" ? "bg-blue-500 text-white rounded-tr-none shadow-blue-500/20 shadow-md" : "bg-white text-slate-800 rounded-tl-none border border-slate-200 shadow-sm"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg leading-snug", children: line.text }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm mt-1 border-t pt-1 ${line.speaker === "Patient" ? "border-white/20 text-blue-100" : "border-slate-100 text-slate-500"}`, children: line.translation })
                  ] }),
                  currentAudio === line.text ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 16, className: `mt-1 animate-spin ${line.speaker === "Patient" ? "text-white" : "text-blue-500"}` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: `mt-1 opacity-0 group-hover:opacity-100 transition-opacity ${line.speaker === "Patient" ? "text-white" : "text-blue-500"}` })
                ] })
              }
            )
          ]
        },
        idx
      )) })
    ] });
  };
  var SimulationSection = ({ playTTS, currentAudio }) => {
    const [stepId, setStepId] = (0, import_react4.useState)(1);
    const [history, setHistory] = (0, import_react4.useState)([]);
    if (stepId === "finish") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-full py-12 text-center animate-fade-in space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-green-100 p-6 rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 48, className: "text-green-600" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold", children: "You're all checked in!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 max-w-md", children: "You answered every question correctly and can now take a seat in the waiting room." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setStepId(1);
              setHistory([]);
            },
            className: "bg-blue-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg",
            children: "Start over"
          }
        )
      ] });
    }
    const currentStep = SIMULATION_DATA.steps.find((s) => s.id === stepId);
    const handleOptionClick = (option) => {
      const newHistory = [
        ...history,
        { role: "npc", text: currentStep.npcText },
        { role: "user", text: option.text, isCorrect: option.correct, feedback: option.feedback }
      ];
      setHistory(newHistory);
      if (option.correct) {
        setTimeout(() => setStepId(option.nextStep), 1500);
      } else {
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto h-[600px] flex flex-col animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "text-blue-500" }),
          SIMULATION_DATA.title
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: SIMULATION_DATA.description })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto space-y-4 p-4 bg-slate-50 rounded-3xl border border-slate-100 mb-4", children: [
        history.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] p-4 rounded-2xl ${msg.role === "user" ? msg.isCorrect ? "bg-blue-100 text-blue-900" : "bg-red-100 text-red-900" : "bg-white border border-slate-200 text-slate-800"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: msg.text }),
          msg.role === "user" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-xs mt-2 pt-2 border-t ${msg.isCorrect ? "border-blue-200 text-blue-700" : "border-red-200 text-red-700"}`, children: msg.feedback })
        ] }) }, idx)),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-[80%] bg-white border border-slate-200 p-4 rounded-2xl shadow-sm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg", children: currentStep.npcText }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => playTTS(currentStep.npcText), className: "text-blue-500 hover:bg-blue-50 p-1 rounded-full", children: currentAudio === currentStep.npcText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 text-sm mt-2 pt-2 border-t border-slate-100", children: currentStep.npcTranslation })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid gap-2", children: currentStep.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => handleOptionClick(opt),
          className: "text-left bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all group",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium text-slate-700 group-hover:text-blue-700", children: opt.text }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16, className: "text-slate-300 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" })
          ] })
        },
        idx
      )) })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const handleAnswer = (idx) => {
      if (showResult) return;
      setSelected(idx);
      setShowResult(true);
      if (idx === QUIZ_DATA[currentQ].correct) setScore(score + 1);
    };
    const nextQ = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setShowResult(false);
      } else {
        setCurrentQ(currentQ + 1);
      }
    };
    const restart = () => {
      setCurrentQ(0);
      setSelected(null);
      setShowResult(false);
      setScore(0);
    };
    if (currentQ >= QUIZ_DATA.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-full text-center space-y-6 animate-fade-in py-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-100 p-6 rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 48, className: "text-blue-600" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-blue-600", children: score }),
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: restart,
            className: "flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/30 transition-all",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Take it again" })
            ]
          }
        )
      ] });
    }
    const question = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto space-y-8 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center text-sm font-bold text-slate-400 uppercase tracking-wider", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Score: ",
          score
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 leading-snug", children: question.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => {
          let stateClass = "border-slate-200 hover:border-blue-400 bg-white";
          if (showResult) {
            if (idx === question.correct) stateClass = "border-green-500 bg-green-50 text-green-800";
            else if (idx === selected) stateClass = "border-red-400 bg-red-50 text-red-800";
            else stateClass = "border-slate-100 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleAnswer(idx),
              className: `w-full p-4 rounded-xl text-left border-2 font-medium transition-all duration-200 ${stateClass}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                showResult && idx === question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "text-green-600", size: 20 }),
                showResult && idx === selected && idx !== question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "text-red-500", size: 20 })
              ] })
            },
            idx
          );
        }) }),
        showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50 p-6 rounded-2xl border border-blue-100 animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-blue-800 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 18 }),
            "Explanation:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-900/80", children: question.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextQ,
              className: "mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition-colors w-full md:w-auto",
              children: "Next"
            }
          )
        ] })
      ] })
    ] });
  };
  var BuilderSection = () => {
    const [currentTask, setCurrentTask] = (0, import_react4.useState)(0);
    const [userOrder, setUserOrder] = (0, import_react4.useState)([]);
    const [availableWords, setAvailableWords] = (0, import_react4.useState)([]);
    const [status, setStatus] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      if (currentTask < SENTENCE_BUILDER_DATA.length) {
        const words = [...SENTENCE_BUILDER_DATA[currentTask].words];
        setAvailableWords(words.sort(() => Math.random() - 0.5));
        setUserOrder([]);
        setStatus(null);
      }
    }, [currentTask]);
    const addToSentence = (word, index) => {
      setUserOrder([...userOrder, word]);
      const newAvailable = [...availableWords];
      newAvailable.splice(index, 1);
      setAvailableWords(newAvailable);
      setStatus(null);
    };
    const removeFromSentence = (word, index) => {
      setAvailableWords([...availableWords, word]);
      const newUserOrder = [...userOrder];
      newUserOrder.splice(index, 1);
      setUserOrder(newUserOrder);
      setStatus(null);
    };
    const checkSentence = () => {
      const correct = SENTENCE_BUILDER_DATA[currentTask].correctOrder;
      const isCorrect = userOrder.length === correct.length && userOrder.every((w, i) => w === correct[i]);
      setStatus(isCorrect ? "correct" : "wrong");
    };
    const nextTask = () => {
      setCurrentTask(currentTask + 1);
    };
    const resetTask = () => {
      setUserOrder([]);
      setAvailableWords([...SENTENCE_BUILDER_DATA[currentTask].words].sort(() => Math.random() - 0.5));
      setStatus(null);
    };
    if (currentTask >= SENTENCE_BUILDER_DATA.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-full text-center py-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 64, className: "text-green-500 mb-4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold", children: "Great job!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mb-6", children: "You built every sentence correctly." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setCurrentTask(0), className: "text-blue-500 font-bold hover:underline", children: "Start over" })
      ] });
    }
    const task = SENTENCE_BUILDER_DATA[currentTask];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto space-y-8 animate-fade-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center text-sm text-slate-400", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-bold tracking-widest", children: [
          "SENTENCE BUILDER ",
          currentTask + 1,
          "/5"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: resetTask, className: "hover:text-blue-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-500 mb-2", children: "Translate:" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800", children: task.translation })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `min-h-[120px] bg-slate-100 rounded-3xl p-6 flex flex-wrap gap-3 items-center justify-center border-2 transition-colors ${status === "correct" ? "border-green-400 bg-green-50" : status === "wrong" ? "border-red-300 bg-red-50" : "border-dashed border-slate-300"}`, children: [
        userOrder.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-400 italic", children: "Tap the words below..." }),
        userOrder.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => removeFromSentence(word, idx),
            className: "bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 font-bold text-slate-700 hover:text-red-500 hover:border-red-200 animate-fade-in",
            children: word
          },
          idx
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center", children: availableWords.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => addToSentence(word, idx),
          className: "bg-white px-5 py-3 rounded-xl shadow-sm border border-slate-200 text-lg font-medium text-blue-600 hover:-translate-y-1 hover:shadow-md transition-all duration-200",
          children: word
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center pt-4", children: status === "correct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full bg-green-100 p-6 rounded-2xl border border-green-200 animate-fade-in text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-2 mb-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2 text-green-700 font-bold text-lg", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
            " Correct!"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-green-800", children: task.rule })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: nextTask, className: "bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20", children: "Next one" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4 w-full text-center", children: [
        status === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-red-500 font-medium animate-shake", children: "Wrong order. Try again." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: checkSentence,
            disabled: availableWords.length > 0,
            className: `px-10 py-3 rounded-xl font-bold shadow-lg transition-all
                  ${availableWords.length > 0 ? "bg-slate-200 text-slate-400 cursor-not-allowed" : "bg-blue-600 text-white shadow-blue-600/30 hover:scale-105"}`,
            children: "Check"
          }
        )
      ] }) })
    ] });
  };

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App2 = MedicalGermanApp || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App2, {}));
})();
