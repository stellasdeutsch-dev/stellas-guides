/* booking-beauty-services */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
  var __iconData2 = {
    name: "calendar",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }]
    ]
  };
  __iconData2.node;
  var Calendar = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData3 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData3.node;
  var CircleCheck = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData4 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData4.node;
  var CircleQuestionMark = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData5 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData5.node;
  var CircleX = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData6 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData6.node;
  var Clock = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData7 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData7.node;
  var CreditCard = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData8 = {
    name: "face-slightly-smiling",
    size: 24,
    node: [
      ["path", { d: "M15 10V9", key: "4dkmfx" }],
      ["path", { d: "M16.472 15a6 6 0 0 1-8.943 0", key: "rfp2pa" }],
      ["path", { d: "M9 10V9", key: "1lazqi" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["smile"]
  };
  __iconData8.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var MapPin = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData11 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData11.node;
  var RefreshCw = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scissors.mjs
  var __iconData12 = {
    name: "scissors",
    size: 24,
    node: [
      ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
      ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
      ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
      ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
      ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
    ]
  };
  __iconData12.node;
  var Scissors = createLucideIcon(__iconData12);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Star = createLucideIcon(__iconData14);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Zap = createLucideIcon(__iconData16);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.byteLength;
    const headerSize = 44;
    const totalSize = headerSize + dataSize;
    const buffer = new ArrayBuffer(totalSize);
    const view = new DataView(buffer);
    view.setUint32(0, 1380533830, false);
    view.setUint32(4, 36 + dataSize, true);
    view.setUint32(8, 1463899717, false);
    view.setUint32(12, 1718449184, false);
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    view.setUint32(36, 1684108385, false);
    view.setUint32(40, dataSize, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return buffer;
  };
  var VOCAB_DATA = [
    {
      category: "Who's who",
      items: [
        { de: "der Friseur", ru: "hairdresser", tr: "dair free-ZÖR", icon: Scissors },
        { de: "die Kosmetikerin", ru: "beautician", tr: "dee kos-MAY-tee-kuh-rin", icon: Sparkles },
        { de: "der Kunde", ru: "client", tr: "dair KOON-duh", icon: FaceSlightlySmiling },
        { de: "der Termin", ru: "appointment", tr: "dair tair-MEEN", icon: Calendar },
        { de: "der Salon", ru: "salon", tr: "dair zah-LONG", icon: MapPin },
        { de: "das Nagelstudio", ru: "nail salon", tr: "dahs NAH-gel-shtoo-dee-oh", icon: Star }
      ]
    },
    {
      category: "Actions (verbs)",
      items: [
        { de: "vereinbaren", ru: "to schedule (an appointment)", tr: "fair-EYEN-bah-ren", icon: MessageCircle },
        { de: "schneiden", ru: "to cut", tr: "SHNEYE-den", icon: Scissors },
        { de: "färben", ru: "to dye", tr: "FAIR-ben", icon: RefreshCw },
        { de: "föhnen", ru: "to blow-dry", tr: "FÖ-nen", icon: Sparkles },
        { de: "absagen", ru: "to cancel", tr: "AHP-zah-gen", icon: CircleX },
        { de: "verschieben", ru: "to reschedule", tr: "fair-SHEE-ben", icon: Clock },
        { de: "bezahlen", ru: "to pay", tr: "buh-TSAH-len", icon: CreditCard },
        { de: "beraten", ru: "to advise", tr: "buh-RAH-ten", icon: CircleQuestionMark }
      ]
    },
    {
      category: "Hair and services",
      items: [
        { de: "die Spitzen", ru: "ends (of your hair)", tr: "dee SHPIT-sen", icon: Scissors },
        { de: "der Pony", ru: "bangs", tr: "dair PO-nee", icon: FaceSlightlySmiling },
        { de: "der Ansatz", ru: "roots (of your hair)", tr: "dair AHN-zahts", icon: RefreshCw },
        { de: "die Strähnchen", ru: "highlights", tr: "dee SHTRAYN-khyen", icon: Sparkles },
        { de: "die Maniküre", ru: "manicure", tr: "dee mah-nee-KÜ-ruh", icon: Star },
        { de: "die Gesichtsreinigung", ru: "facial cleansing", tr: "dee guh-ZIKHTS-reye-nee-goong", icon: Sparkles },
        { de: "Waschen, Schneiden, Föhnen", ru: "wash, cut, and blow-dry", tr: "VAH-shen, SHNEYE-den, FÖ-nen", icon: RefreshCw }
      ]
    },
    {
      category: "Time and details",
      items: [
        { de: "heute", ru: "today", tr: "HOY-tuh", icon: Calendar },
        { de: "morgen", ru: "tomorrow", tr: "MOR-gen", icon: Calendar },
        { de: "nächste Woche", ru: "next week", tr: "NEKH-stuh VO-khuh", icon: Calendar },
        { de: "leider", ru: "unfortunately", tr: "LEYE-dah", icon: CircleQuestionMark },
        { de: "dringend", ru: "urgent", tr: "DRING-ent", icon: Clock },
        { de: "frei", ru: "free", tr: "freye", icon: CircleCheck },
        { de: "ausgebucht", ru: "fully booked", tr: "OWS-guh-bookht", icon: CircleX }
      ]
    },
    {
      category: "Useful phrases",
      items: [
        { de: "Ich möchte einen Termin", ru: "I'd like an appointment", tr: "ikh MÖKH-tuh EYE-nen tair-MEEN", icon: Calendar },
        { de: "Haben Sie noch was frei?", ru: "Do you have anything open?", tr: "HAH-ben zee nokh vahs freye?", icon: CircleQuestionMark },
        { de: "Nur die Spitzen, bitte", ru: "Just the ends, please", tr: "noor dee SHPIT-sen, BIT-uh", icon: Scissors },
        { de: "Das passt mir gut", ru: "That works for me", tr: "dahs pahst meer GOOT", icon: CircleCheck },
        { de: "Was kostet das?", ru: "How much is it?", tr: "vahs KOS-tet dahs?", icon: CreditCard },
        { de: "Bar oder mit Karte?", ru: "Cash or card?", tr: "bar OH-dah mit KAR-tuh?", icon: CreditCard }
      ]
    }
  ];
  var SPRACHMIX_DATA = [
    {
      id: 1,
      text: [
        { type: "text", content: "On Monday morning I looked in the mirror and knew: something had to change, and fast. My hair looked tired, and " },
        { type: "de", content: "die Spitzen", tr: "dee SHPIT-sen" },
        { type: "text", content: " were bone dry. I decided not to put it off and to call my favorite " },
        { type: "de", content: "Salon", tr: "zah-LONG" },
        { type: "text", content: "." }
      ]
    },
    {
      id: 2,
      text: [
        { type: "text", content: "I dialed the number, even though speaking German on the phone always makes me a little nervous. The receptionist picked up right away. I took a deep breath and said: 'Guten Tag, " },
        { type: "de", content: "Ich möchte einen Termin vereinbaren", tr: "ikh MÖKH-tuh EYE-nen tair-MEEN fair-EYEN-bah-ren" },
        { type: "text", content: ".' What I needed was " },
        { type: "de", content: "Waschen, Schneiden, Föhnen", tr: "VAH-shen, SHNEYE-den, FÖ-nen" },
        { type: "text", content: "." }
      ]
    },
    {
      id: 3,
      text: [
        { type: "text", content: "She checked the schedule and asked: 'Geht es " },
        { type: "de", content: "morgen um 10 Uhr", tr: "MOR-gen oom tsayn oor" },
        { type: "text", content: "?' I looked at my calendar, but I had to work then. I asked politely: 'Haben Sie vielleicht etwas am Nachmittag " },
        { type: "de", content: "frei", tr: "freye" },
        { type: "text", content: "?'" }
      ]
    },
    {
      id: 4,
      text: [
        { type: "text", content: "Luckily, they had an opening at 4:30 p.m. Relieved, I answered: '" },
        { type: "de", content: "Das passt mir gut", tr: "dahs pahst meer GOOT" },
        { type: "text", content: ".' At the end I checked how to pay and asked: '" },
        { type: "de", content: "Bar oder mit Karte", tr: "bar OH-dah mit KAR-tuh" },
        { type: "text", content: "?' Now I can't wait for my transformation." }
      ]
    }
  ];
  var DIALOGS_DATA = [
    {
      level: "Basic",
      title: "A simple booking",
      description: "Booking a haircut over the phone.",
      lines: [
        { speaker: "Salon", de: "Guten Tag, Salon 'Beauty', Anna am Apparat.", ru: "Good afternoon, Salon “Beauty,” Anna speaking." },
        { speaker: "Sie", de: "Hallo! Ich möchte einen Termin zum Schneiden.", ru: "Hello! I'd like an appointment for a haircut." },
        { speaker: "Salon", de: "Gerne. Wann passt es Ihnen?", ru: "Gladly. When would suit you?" },
        { speaker: "Sie", de: "Haben Sie morgen Mittag etwas frei?", ru: "Do you have anything free tomorrow around noon?" },
        { speaker: "Salon", de: "Ja, um 13:00 Uhr geht es.", ru: "Yes, 1 p.m. would work." },
        { speaker: "Sie", de: "Super, das nehme ich.", ru: "Great, I'll take it." },
        { speaker: "Salon", de: "Ihr Name, bitte?", ru: "Your name, please?" },
        { speaker: "Sie", de: "Elena Müller. Danke, bis morgen!", ru: "Elena Müller. Thanks, see you tomorrow!" }
      ]
    },
    {
      level: "Standard",
      title: "Details and color",
      description: "Going over the details of a color job.",
      lines: [
        { speaker: "Friseur", de: "Hallo! Was machen wir heute?", ru: "Hello! What are we doing today?" },
        { speaker: "Sie", de: "Ich möchte den Ansatz färben und die Spitzen schneiden.", ru: "I'd like to have my roots colored and my ends trimmed." },
        { speaker: "Friseur", de: "Alles klar. Wie viel soll ab?", ru: "All right. How much should come off?" },
        { speaker: "Sie", de: "Nicht zu viel, bitte. Nur 2 Zentimeter.", ru: "Not too much, please. Just 2 centimeters." },
        { speaker: "Friseur", de: "Möchten Sie auch eine Kur für die Haare?", ru: "Would you like a hair treatment too?" },
        { speaker: "Sie", de: "Ja, meine Haare sind sehr trocken.", ru: "Yes, my hair is very dry." },
        { speaker: "Friseur", de: "Gut. Soll ich danach föhnen?", ru: "Good. Shall I blow-dry it afterward?" },
        { speaker: "Sie", de: "Ja, bitte schön glatt.", ru: "Yes, nice and smooth, please." }
      ]
    },
    {
      level: "Advanced",
      title: "Change of plans",
      description: "Moving an appointment and apologizing politely.",
      lines: [
        { speaker: "Salon", de: "Friseursalon 'Glanz', guten Morgen.", ru: "Hair salon “Glanz,” good morning." },
        { speaker: "Sie", de: "Guten Morgen, hier ist Maria Klein. Ich habe einen Termin um 15 Uhr.", ru: "Good morning, this is Maria Klein. I have an appointment at 3 p.m." },
        { speaker: "Salon", de: "Ja, Frau Klein. Stimmt etwas nicht?", ru: "Yes, Ms. Klein. Is something wrong?" },
        { speaker: "Sie", de: "Es tut mir leid, aber ich kann heute nicht kommen.", ru: "I'm very sorry, but I can't come today." },
        { speaker: "Sie", de: "Mir ist etwas Dringendes dazwischengekommen.", ru: "Something urgent has come up." },
        { speaker: "Salon", de: "Das ist schade. Möchten Sie den Termin verschieben?", ru: "That's a pity. Would you like to reschedule?" },
        { speaker: "Sie", de: "Ja, bitte. Haben Sie nächste Woche etwas am Abend frei?", ru: "Yes, please. Do you have an evening slot next week?" },
        { speaker: "Salon", de: "Am Dienstag um 17:30 Uhr wäre noch möglich.", ru: "Tuesday at 5:30 p.m. would still be possible." },
        { speaker: "Sie", de: "Das passt perfekt. Vielen Dank für das Verständnis!", ru: "That's perfect. Thank you for understanding!" },
        { speaker: "Salon", de: "Kein Problem. Bis Dienstag!", ru: "No problem. See you Tuesday!" }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "You only want your ends trimmed. What do you say?",
      options: [
        "Ich möchte eine Glatze.",
        "Nur die Spitzen, bitte.",
        "Schneiden Sie alles ab.",
        "Ich will Haare färben."
      ],
      correct: 1,
      explanation: "“Nur die Spitzen, bitte” means “Just the ends, please.” It's the standard phrase that keeps the hairdresser from taking off too much."
    },
    {
      question: "You need to cancel your appointment. Which word do you need?",
      options: [
        "Bezahlen",
        "Buchen",
        "Absagen",
        "Föhnen"
      ],
      correct: 2,
      explanation: "“Absagen” means “to cancel.” If you want to move the appointment, use “verschieben.” “Bezahlen” means to pay."
    },
    {
      question: "How do you ask about the price politely?",
      options: [
        "Geld her!",
        "Was kostet das?",
        "Du teuer?",
        "Rechnung jetzt."
      ],
      correct: 1,
      explanation: "“Was kostet das?” (How much is it?) is a polite phrase that works everywhere. The other options are rude or grammatically wrong."
    },
    {
      question: "The hairdresser asks: “Bar oder mit Karte?” What is this about?",
      options: [
        "Drinks at the bar",
        "A map of the city",
        "How you want to pay",
        "Playing cards"
      ],
      correct: 2,
      explanation: "It's about paying. “Bar” means in cash, “mit Karte” means by card. In Germany many places still prefer cash (Bargeld)."
    },
    {
      question: "What does “Der Termin ist ausgebucht” mean?",
      options: [
        "Booking is open",
        "It's fully booked",
        "The book is interesting",
        "The terminal is broken"
      ],
      correct: 1,
      explanation: "“Ausgebucht” means there are no free slots left (fully booked). The root “Buch” (book) is about writing a name in the register, just like the English verb “to book.”"
    },
    {
      question: "You want your hair to be lighter. Which verb do you need?",
      options: [
        "Schneiden",
        "Waschen",
        "Färben",
        "Kämmen"
      ],
      correct: 2,
      explanation: "“Färben” means to dye. You'll often hear “heller färben” (to dye it lighter) or “dunkler färben” (to dye it darker)."
    }
  ];
  var DUO_DATA = [
    {
      id: 1,
      ru: "I'd like an appointment for a haircut",
      de: "Ich möchte einen Termin zum Schneiden",
      words: ["möchte", "Termin", "Kuchen", "Ich", "zum", "laufen", "einen", "Schneiden"],
      correct: ["Ich", "möchte", "einen", "Termin", "zum", "Schneiden"]
    },
    {
      id: 2,
      ru: "Just the ends, please",
      de: "Nur die Spitzen bitte",
      words: ["bitte", "die", "Alles", "Nur", "waschen", "Spitzen", "und"],
      correct: ["Nur", "die", "Spitzen", "bitte"]
    },
    {
      id: 3,
      ru: "Do you have anything open?",
      de: "Haben Sie noch was frei",
      words: ["was", "Haben", "frei", "Sie", "noch", "Termin", "heute"],
      correct: ["Haben", "Sie", "noch", "was", "frei"]
    },
    {
      id: 4,
      ru: "I'd like to dye my hair",
      de: "Ich möchte die Haare färben",
      words: ["färben", "die", "Ich", "möchte", "Haare", "schneiden", "Sie"],
      correct: ["Ich", "möchte", "die", "Haare", "färben"]
    },
    {
      id: 5,
      ru: "How much is it?",
      de: "Was kostet das",
      words: ["kostet", "Wann", "das", "Was", "teuer", "ist"],
      correct: ["Was", "kostet", "das"]
    }
  ];
  var Navigation = ({ activeTab, setActiveTab }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-rose-100 px-4 py-2 z-50 shadow-lg pb-safe", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-between items-center max-w-md mx-auto", children: [
    { id: "vocab", icon: BookOpen, label: "Vocabulary" },
    { id: "story", icon: Sparkles, label: "Story" },
    { id: "dialogs", icon: MessageCircle, label: "Dialogs" },
    { id: "quiz", icon: CircleQuestionMark, label: "Quiz" },
    { id: "game", icon: Zap, label: "Practice" }
  ].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick: () => setActiveTab(item.id),
      className: `flex flex-col items-center p-2 transition-all duration-300 ${activeTab === item.id ? "text-rose-500 transform -translate-y-1" : "text-stone-400 hover:text-stone-600"}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 24, className: activeTab === item.id ? "fill-current" : "" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] mt-1 font-medium", children: item.label })
      ]
    },
    item.id
  )) }) });
  var VocabularySection = ({ playTTS, playingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 pb-24 animate-fade-in", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center space-y-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800", children: "Smart vocabulary" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500", children: "Tap a card to hear the pronunciation" })
    ] }),
    VOCAB_DATA.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold text-rose-800 ml-2", children: group.category }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 gap-4", children: group.items.map((word, wIdx) => {
        const id = `voc-${idx}-${wIdx}`;
        const isPlaying = playingAudio === id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playTTS(word.de, id),
            className: `relative p-4 rounded-[32px] text-left transition-all duration-300 border ${isPlaying ? "bg-rose-100 border-rose-300 shadow-md scale-[1.02]" : "bg-white border-white shadow-soft hover:shadow-lg hover:border-rose-100"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 text-stone-300", children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20, className: "text-rose-500 animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(word.icon, { size: 20 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-lg font-bold text-stone-800 leading-tight mb-1", children: word.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-rose-500 font-medium mb-2", children: word.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm text-stone-500", children: word.ru })
              ] })
            ]
          },
          wIdx
        );
      }) })
    ] }, idx))
  ] });
  var StorySection = ({ playTTS, playingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 pb-24 animate-fade-in max-w-2xl mx-auto", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800 mb-2", children: "Sprachmix story" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500", children: "Dive into the context. Tap the German phrases." })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white rounded-[40px] p-8 shadow-xl border border-rose-50/50", children: SPRACHMIX_DATA.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-6 text-lg leading-relaxed text-stone-600 last:mb-0", children: paragraph.text.map((part, tIdx) => {
      if (part.type === "text") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.content }, tIdx);
      const id = `story-${pIdx}-${tIdx}`;
      const isPlaying = playingAudio === id;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => playTTS(part.content, id),
          className: `mx-1 px-3 py-1 rounded-full font-medium transition-all duration-200 inline-block border ${isPlaying ? "bg-rose-500 text-white border-rose-500 shadow-md" : "bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100"}`,
          children: [
            part.content,
            isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "inline ml-1 animate-pulse" })
          ]
        },
        tIdx
      );
    }) }, pIdx)) })
  ] });
  var DialogsSection = ({ playTTS, playingAudio }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 pb-24 animate-fade-in max-w-2xl mx-auto", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800", children: "Real-life dialogs" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 mt-2", children: "From simple to advanced" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-12", children: DIALOGS_DATA.map((dialog, dIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] overflow-hidden shadow-soft border border-stone-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-rose-50/50 p-6 border-b border-rose-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-3 py-1 bg-white rounded-full text-xs font-bold text-rose-500 mb-2 uppercase tracking-wide", children: dialog.level }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-stone-800", children: dialog.title })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-2 rounded-full text-rose-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 24 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 text-sm mt-2", children: dialog.description })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-6 space-y-4", children: dialog.lines.map((line, lIdx) => {
        const id = `dial-${dIdx}-${lIdx}`;
        const isPlaying = playingAudio === id;
        const isUser = line.speaker === "Sie";
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isUser ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] ${isUser ? "items-end" : "items-start"} flex flex-col`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] text-stone-400 mb-1 px-2", children: line.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => playTTS(line.de, id),
              className: `p-4 rounded-2xl text-left transition-all relative group ${isUser ? "bg-rose-500 text-white rounded-tr-sm" : "bg-stone-100 text-stone-800 rounded-tl-sm"} ${isPlaying ? "ring-4 ring-rose-200" : ""}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg mb-1 pr-6", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${isUser ? "text-rose-100" : "text-stone-500"}`, children: line.ru }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-4 right-3 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? "text-white" : "text-stone-400"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 }) })
              ]
            }
          )
        ] }) }, lIdx);
      }) })
    ] }, dIdx)) })
  ] });
  var QuizSection = () => {
    const [quizAnswers, setQuizAnswers] = (0, import_react4.useState)({});
    const [quizResult, setQuizResult] = (0, import_react4.useState)({});
    const handleAnswer = (qIdx, optIdx) => {
      setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
      const isCorrect = QUIZ_DATA[qIdx].correct === optIdx;
      setQuizResult((prev) => ({ ...prev, [qIdx]: isCorrect }));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-24 animate-fade-in max-w-xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800", children: "Test your knowledge" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500", children: "Cultural details explained" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: QUIZ_DATA.map((q, qIdx) => {
        const answered = quizAnswers[qIdx] !== void 0;
        const isCorrect = quizResult[qIdx];
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[32px] shadow-soft border border-stone-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-lg font-bold text-stone-800 mb-4 flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-rose-100 text-rose-600 w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-sm font-bold", children: qIdx + 1 }),
            q.question
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 pl-11", children: q.options.map((opt, oIdx) => {
            let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all font-medium ";
            if (answered) {
              if (oIdx === q.correct) btnClass += "border-green-500 bg-green-50 text-green-800";
              else if (oIdx === quizAnswers[qIdx]) btnClass += "border-red-400 bg-red-50 text-red-800";
              else btnClass += "border-stone-100 text-stone-400 opacity-50";
            } else {
              btnClass += "border-stone-100 hover:border-rose-300 hover:bg-rose-50 text-stone-600";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                disabled: answered,
                onClick: () => handleAnswer(qIdx, oIdx),
                className: btnClass,
                children: opt
              },
              oIdx
            );
          }) }),
          answered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-6 ml-11 p-4 rounded-2xl text-sm leading-relaxed ${isCorrect ? "bg-green-100 text-green-900" : "bg-rose-50 text-rose-900"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-bold mb-1 flex items-center gap-2", children: [
              isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 16 }),
              isCorrect ? "Correct!" : "Take note:"
            ] }),
            q.explanation
          ] })
        ] }, qIdx);
      }) })
    ] });
  };
  var DuolingoExercise = ({ playTTS }) => {
    const [currentIdx, setCurrentIdx] = (0, import_react4.useState)(0);
    const [selectedWords, setSelectedWords] = (0, import_react4.useState)([]);
    const [availableWords, setAvailableWords] = (0, import_react4.useState)([]);
    const [status, setStatus] = (0, import_react4.useState)("idle");
    (0, import_react4.useEffect)(() => {
      if (currentIdx < DUO_DATA.length) {
        setAvailableWords([...DUO_DATA[currentIdx].words].sort(() => Math.random() - 0.5));
        setSelectedWords([]);
        setStatus("idle");
      } else {
        setStatus("completed");
      }
    }, [currentIdx]);
    const handleSelectWord = (word, index) => {
      if (status === "success" || status === "error") return;
      const newAvailable = [...availableWords];
      newAvailable.splice(index, 1);
      setAvailableWords(newAvailable);
      setSelectedWords([...selectedWords, word]);
      setStatus("idle");
    };
    const handleRemoveWord = (word, index) => {
      if (status === "success" || status === "error") return;
      const newSelected = [...selectedWords];
      newSelected.splice(index, 1);
      setSelectedWords(newSelected);
      setAvailableWords([...availableWords, word]);
      setStatus("idle");
    };
    const checkAnswer = () => {
      const correct = DUO_DATA[currentIdx].correct;
      const isCorrect = selectedWords.length === correct.length && selectedWords.every((val, index) => val === correct[index]);
      if (isCorrect) {
        setStatus("success");
        playTTS(DUO_DATA[currentIdx].de, `duo-${currentIdx}`);
      } else {
        setStatus("error");
      }
    };
    const nextQuestion = () => {
      setCurrentIdx((prev) => prev + 1);
    };
    if (status === "completed") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center justify-center h-[50vh] text-center p-8 animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mb-6 text-rose-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 48, fill: "currentColor" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-stone-800 mb-4", children: "Wunderbar!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-stone-500 mb-8", children: "You've finished all the exercises." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setCurrentIdx(0),
            className: "bg-rose-500 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-rose-600 transition-all flex items-center gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
              " Start over"
            ]
          }
        )
      ] });
    }
    const progress = currentIdx / DUO_DATA.length * 100;
    const currentQ = DUO_DATA[currentIdx];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-32 max-w-lg mx-auto min-h-[60vh] flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-full bg-stone-100 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "h-full bg-rose-400 transition-all duration-500 ease-out rounded-full",
            style: { width: `${progress}%` }
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center mt-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold text-stone-800", children: "Translate this sentence" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-grow flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-4 mb-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 flex-shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: "img/bfd463293e.svg", alt: "Character", className: "w-full h-full drop-shadow-lg" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border-2 border-stone-200 p-4 rounded-2xl rounded-tl-none relative mt-4 shadow-sm", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 -left-2 w-4 h-4 bg-white border-l-2 border-b-2 border-stone-200 transform rotate-45" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-stone-700 font-medium", children: currentQ.ru })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-[80px] border-b-2 border-stone-200 mb-8 flex flex-wrap gap-2 content-start pb-2", children: selectedWords.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleRemoveWord(word, idx),
            className: "bg-white border border-stone-200 text-stone-800 px-4 py-3 rounded-2xl shadow-sm font-medium animate-fade-in text-sm hover:bg-rose-50 hover:border-rose-200",
            children: word
          },
          `sel-${idx}`
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap justify-center gap-3", children: availableWords.map((word, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleSelectWord(word, idx),
            className: "bg-white border-b-4 border-stone-200 active:border-b-0 active:translate-y-1 text-stone-800 px-5 py-3 rounded-2xl shadow-sm font-medium transition-all text-sm hover:bg-stone-50",
            children: word
          },
          `avail-${idx}`
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `fixed bottom-20 left-0 w-full p-4 transition-transform duration-300 z-40 ${status !== "idle" ? "translate-y-0" : "translate-y-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-md mx-auto rounded-[32px] p-4 shadow-2xl border-2 ${status === "success" ? "bg-green-100 border-green-200" : status === "error" ? "bg-red-100 border-red-200" : "bg-white border-stone-100"}`, children: [
        status === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4 flex items-center gap-3 text-green-700 font-bold px-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 24, className: "fill-current text-green-200 stroke-green-700" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: "Excellent!" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-normal text-green-800", children: currentQ.de })
          ] })
        ] }),
        status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-4 flex items-center gap-3 text-red-700 font-bold px-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 24, className: "fill-current text-red-200 stroke-red-700" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg", children: "Try again" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: status === "success" ? nextQuestion : checkAnswer,
            className: `w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all active:scale-[0.98] ${status === "success" ? "bg-green-500 text-white hover:bg-green-600" : status === "error" ? "bg-red-500 text-white hover:bg-red-600" : "bg-rose-500 text-white hover:bg-rose-600"}`,
            children: status === "success" ? "Next" : status === "error" ? "Check" : "Check"
          }
        )
      ] }) })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroUrl, setHeroUrl] = (0, import_react4.useState)(null);
    const [loadingAudio, setLoadingAudio] = (0, import_react4.useState)(false);
    const [playingAudio, setPlayingAudio] = (0, import_react4.useState)(null);
    const [errorMsg, setErrorMsg] = (0, import_react4.useState)("");
    const audioRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      generateHeroImage();
    }, []);
    const generateHeroImage = async () => {
      try {
        if (heroUrl) return;
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: [{
                prompt: "Pixar style surrealism, 3d render. A serene, pastel-colored beauty salon in Germany. Elegant chairs, mirrors, soft pink and beige tones, flowers, peaceful atmosphere. High quality, cute, aesthetic."
              }],
              parameters: { sampleCount: 1 }
            })
          }
        );
        if (!response.ok) throw new Error("Image gen failed");
        const data = await response.json();
        const b64 = data.predictions?.[0]?.bytesBase64Encoded;
        if (b64) {
          setHeroUrl(`data:image/png;base64,${b64}`);
        }
      } catch (e) {
        console.error(e);
      }
    };
    const playTTS = async (text, id) => {
      if (loadingAudio) return;
      if (playingAudio === id) {
        audioRef.current?.pause();
        setPlayingAudio(null);
        return;
      }
      setLoadingAudio(true);
      setPlayingAudio(id);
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
        if (!response.ok) throw new Error("TTS failed");
        const data = await response.json();
        const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inlineData) {
          const pcmBuffer = base64ToArrayBuffer(inlineData.data);
          const wavBuffer = pcmToWav(pcmBuffer, 24e3);
          const blob = new Blob([wavBuffer], { type: "audio/wav" });
          const url = URL.createObjectURL(blob);
          if (audioRef.current) {
            audioRef.current.pause();
          }
          const audio = new Audio(url);
          audioRef.current = audio;
          audio.onended = () => {
            setPlayingAudio(null);
            setLoadingAudio(false);
          };
          await audio.play();
          setLoadingAudio(false);
        } else {
          throw new Error("No audio data");
        }
      } catch (e) {
        console.error(e);
        setErrorMsg("Audio error. Please try again later.");
        setLoadingAudio(false);
        setPlayingAudio(null);
        setTimeout(() => setErrorMsg(""), 3e3);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-stone-50 font-sans selection:bg-rose-200", children: [
      errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-full shadow-2xl z-[60] flex items-center gap-2 animate-bounce", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 20 }),
        " ",
        errorMsg
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-64 overflow-hidden rounded-b-[40px] shadow-2xl mb-8 bg-stone-200 group", children: [
        heroUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "img",
          {
            src: heroUrl,
            alt: "German Beauty Salon",
            className: "w-full h-full object-cover opacity-90 transition-transform duration-[20s] ease-in-out transform group-hover:scale-110"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-200 to-stone-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-stone-500 flex flex-col items-center gap-2 animate-pulse", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 32 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium tracking-widest uppercase", children: "Setting the mood..." })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent flex flex-col justify-end p-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl font-bold text-white mb-1 drop-shadow-md", children: "Schönheit & Sprache" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-rose-100 text-lg font-medium", children: "Booking beauty services" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "container mx-auto px-4 max-w-3xl min-h-[60vh]", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS, playingAudio }),
        activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorySection, { playTTS, playingAudio }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS, playingAudio }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "game" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DuolingoExercise, { playTTS })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center pb-32 pt-12 text-stone-400 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2025 by Stellas Deutsch" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { activeTab, setActiveTab }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom);
        }
      ` })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
