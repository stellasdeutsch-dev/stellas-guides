/* takeaway-order */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/award.mjs
  var __iconData = {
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
  __iconData.node;
  var Award = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/beer.mjs
  var __iconData2 = {
    name: "beer",
    size: 24,
    node: [
      ["path", { d: "M17 11h1a3 3 0 0 1 0 6h-1", key: "1yp76v" }],
      ["path", { d: "M9 12v6", key: "1u1cab" }],
      ["path", { d: "M13 12v6", key: "1sugkk" }],
      [
        "path",
        {
          d: "M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5",
          key: "1dgom0"
        }
      ],
      ["path", { d: "M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8", key: "19jb7n" }]
    ]
  };
  __iconData2.node;
  var Beer = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData4 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData4.node;
  var ChevronRight = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData7 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData7.node;
  var CircleQuestionMark = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData8 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData8.node;
  var Clock = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData9 = {
    name: "coffee",
    size: 24,
    node: [
      ["path", { d: "M10 2v2", key: "7u0qdc" }],
      ["path", { d: "M14 2v2", key: "6buw04" }],
      [
        "path",
        {
          d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
          key: "pwadti"
        }
      ],
      ["path", { d: "M6 2v2", key: "colzsn" }]
    ]
  };
  __iconData9.node;
  var Coffee = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/croissant.mjs
  var __iconData10 = {
    name: "croissant",
    size: 24,
    node: [
      ["path", { d: "M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487", key: "14kkz9" }],
      ["path", { d: "M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132", key: "1g7v07" }],
      ["path", { d: "M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42", key: "ratg6b" }],
      ["path", { d: "M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14", key: "4454f0" }],
      [
        "path",
        {
          d: "M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676",
          key: "qmemie"
        }
      ]
    ]
  };
  __iconData10.node;
  var Croissant = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/credit-card.mjs
  var __iconData11 = {
    name: "credit-card",
    size: 24,
    node: [
      ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
      ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ["path", { d: "M6 14h2", key: "mk7k0u" }]
    ]
  };
  __iconData11.node;
  var CreditCard = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-smiling.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var FaceSlightlySmiling = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/glass-water.mjs
  var __iconData13 = {
    name: "glass-water",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z",
          key: "p55z4y"
        }
      ],
      ["path", { d: "M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0", key: "mjntcy" }]
    ]
  };
  __iconData13.node;
  var GlassWater = createLucideIcon(__iconData13);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var MessageCircle = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pizza.mjs
  var __iconData16 = {
    name: "pizza",
    size: 24,
    node: [
      ["path", { d: "m12 14-1 1", key: "11onhr" }],
      ["path", { d: "m13.75 18.25-1.25 1.42", key: "1yisr3" }],
      ["path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12", key: "1qtqk6" }],
      ["path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7", key: "fbbbr2" }],
      [
        "path",
        {
          d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z",
          key: "1hyfdd"
        }
      ]
    ]
  };
  __iconData16.node;
  var Pizza = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Play = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/receipt.mjs
  var __iconData18 = {
    name: "receipt",
    size: 24,
    node: [
      ["path", { d: "M12 17V7", key: "pyj7ub" }],
      ["path", { d: "M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8", key: "1elt7d" }],
      [
        "path",
        {
          d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
          key: "ycz6yz"
        }
      ]
    ]
  };
  __iconData18.node;
  var Receipt = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData19 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData19.node;
  var RefreshCw = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sandwich.mjs
  var __iconData20 = {
    name: "sandwich",
    size: 24,
    node: [
      ["path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777", key: "f1wd0e" }],
      ["path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25", key: "1pfu07" }],
      ["path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9", key: "1oq9qw" }],
      ["path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2", key: "1fnwu5" }],
      ["rect", { width: "20", height: "4", x: "2", y: "11", rx: "1", key: "itshg" }]
    ]
  };
  __iconData20.node;
  var Sandwich = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var ShoppingBag = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/soup.mjs
  var __iconData22 = {
    name: "soup",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.248 3c.273.1.808.53.747 1.36-.05.83-.938 1.2-.989 2.02-.06.78.333 1.24.727 1.62",
          key: "1upgzp"
        }
      ],
      [
        "path",
        {
          d: "M16.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.725 1.62",
          key: "1cendu"
        }
      ],
      ["path", { d: "M19.5 12 22 6", key: "shfsr5" }],
      [
        "path",
        {
          d: "M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z",
          key: "rqve5"
        }
      ],
      [
        "path",
        {
          d: "M6.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.735 1.62",
          key: "q4b97x"
        }
      ],
      ["path", { d: "M7 21h10", key: "1b0cd5" }]
    ]
  };
  __iconData22.node;
  var Soup = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var Sparkles = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/utensils.mjs
  var __iconData24 = {
    name: "utensils",
    size: 24,
    node: [
      ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
      ["path", { d: "M7 2v20", key: "1473qp" }],
      ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7", key: "1kxujs" }]
    ],
    aliases: ["fork-knife"]
  };
  __iconData24.node;
  var Utensils = createLucideIcon(__iconData24);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wallet.mjs
  var __iconData26 = {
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
  __iconData26.node;
  var Wallet = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData27 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData27.node;
  var X = createLucideIcon(__iconData27);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const buffer = new ArrayBuffer(44 + pcmData.byteLength);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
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
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return buffer;
  };
  var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var VOCABULARY_GROUPS = [
    {
      title: "Essen (Food)",
      icon: Utensils,
      items: [
        { de: "das Gericht", tr: "dahs guh-RIKHT", ru: "dish", icon: Utensils },
        { de: "die Currywurst", tr: "dee KUR-ree-voorst", ru: "sausage with curry sauce", icon: Utensils },
        { de: "die Pommes frites", tr: "dee POM-mes FRIT", ru: "French fries", icon: Utensils },
        { de: "der Döner", tr: "dair DÖ-nah", ru: "doner kebab", icon: Sandwich },
        { de: "das Schnitzel", tr: "dahs SHNIT-sel", ru: "schnitzel", icon: Utensils },
        { de: "die Pizza", tr: "dee PI-tsah", ru: "pizza", icon: Pizza },
        { de: "der Burger", tr: "dair BÖR-gah", ru: "burger", icon: Sandwich },
        { de: "die Suppe", tr: "dee ZOO-puh", ru: "soup", icon: Soup },
        { de: "das Brötchen", tr: "dahs BRÖT-khyen", ru: "bread roll", icon: Croissant },
        { de: "vegetarisch", tr: "vay-guh-TAH-rish", ru: "vegetarian", icon: Sparkles },
        { de: "scharf", tr: "SHARF", ru: "spicy", icon: CircleExclamationPoint },
        { de: "die Soße", tr: "dee ZOH-suh", ru: "sauce", icon: Soup },
        { de: "die Beilage", tr: "dee BY-lah-guh", ru: "side dish", icon: Utensils }
      ]
    },
    {
      title: "Getränke (Drinks)",
      icon: Coffee,
      items: [
        { de: "das Getränk", tr: "dahs guh-TRENK", ru: "drink", icon: GlassWater },
        { de: "der Kaffee", tr: "dair KAH-fay", ru: "coffee", icon: Coffee },
        { de: "das Wasser", tr: "dahs VAHS-ah", ru: "water", icon: GlassWater },
        { de: "die Cola", tr: "dee KOH-lah", ru: "cola", icon: Beer },
        { de: "das Bier", tr: "dahs BEE-ah", ru: "beer", icon: Beer },
        { de: "der Saft", tr: "dair ZAHFT", ru: "juice", icon: GlassWater },
        { de: "mit Eis", tr: "mit ICE", ru: "with ice", icon: Sparkles },
        { de: "ohne Zucker", tr: "OH-nuh TSOO-kah", ru: "without sugar", icon: X }
      ]
    },
    {
      title: "Service & Ort (Service)",
      icon: MapPin,
      items: [
        { de: "die Bestellung", tr: "dee buh-SHTEL-oong", ru: "order", icon: Receipt },
        { de: "die Speisekarte", tr: "dee SHPY-zuh-kar-tuh", ru: "menu", icon: BookOpen },
        { de: "zum Mitnehmen", tr: "tsoom MIT-nay-men", ru: "to go", icon: ShoppingBag },
        { de: "die Rechnung", tr: "dee REKH-noong", ru: "check", icon: Receipt },
        { de: "das Bargeld", tr: "dahs BAR-gelt", ru: "cash", icon: Wallet },
        { de: "die Kartenzahlung", tr: "dee KAR-ten-tsah-loong", ru: "card payment", icon: CreditCard },
        { de: "die Serviette", tr: "dee zair-vee-ET-uh", ru: "napkin", icon: Sparkles },
        { de: "die Tüte", tr: "dee TÜ-tuh", ru: "bag", icon: ShoppingBag },
        { de: "der Imbiss", tr: "dair IM-bis", ru: "snack bar", icon: MapPin },
        { de: "die Öffnungszeiten", tr: "dee ÖF-noongs-tsy-ten", ru: "opening hours", icon: Clock }
      ]
    },
    {
      title: "Sätze (Phrases)",
      icon: MessageCircle,
      items: [
        { de: "Ich hätte gern...", tr: "ikh HET-uh gairn...", ru: "I'd like...", icon: FaceSlightlySmiling },
        { de: "Zum Hieressen oder zum Mitnehmen?", tr: "...", ru: "For here or to go?", icon: CircleQuestionMark },
        { de: "Die Rechnung, bitte.", tr: "dee REKH-noong, BI-tuh", ru: "The check, please.", icon: Receipt },
        { de: "Stimmt so.", tr: "SHTIMT zoh", ru: "Keep the change.", icon: CircleCheckBig },
        { de: "Haben Sie...", tr: "HAH-ben zee...", ru: "Do you have...?", icon: CircleQuestionMark },
        { de: "Ich nehme das.", tr: "ikh NAY-muh dahs", ru: "I'll take that.", icon: CircleCheckBig },
        { de: "Ohne Zwiebeln, bitte.", tr: "OH-nuh TSVEE-beln, BI-tuh", ru: "No onions, please.", icon: X },
        { de: "Einen Moment, bitte.", tr: "EYE-nen moh-MENT, BI-tuh", ru: "One moment, please.", icon: Clock },
        { de: "Guten Appetit!", tr: "GOO-ten ah-puh-TEET", ru: "Enjoy your meal!", icon: Utensils },
        { de: "Kann ich mit Karte zahlen?", tr: "kahn ikh mit KAR-tuh TSAH-len?", ru: "Can I pay by card?", icon: CreditCard },
        { de: "Dauert es lange?", tr: "DOW-ert es LAHNG-uh?", ru: "Will it take long?", icon: Clock }
      ]
    }
  ];
  var SPRACHMIX_STORY = [
    {
      text: "It was Friday evening, and I had zero desire to cook. I decided to stop by my favorite ",
      insert: { de: "Imbiss", ru: "snack bar" },
      tail: " on the corner. When I walked in, the place was packed, and everything smelled just "
    },
    {
      text: "",
      insert: { de: "lecker", ru: "delicious" },
      tail: ". I went up to the counter and started studying "
    },
    {
      text: "",
      insert: { de: "die Speisekarte", ru: "menu" },
      tail: ". The choice was huge, but I knew exactly what I needed."
    },
    {
      text: "The man behind the counter smiled and asked: 'Hallo! Was darf es sein?'. I answered confidently: '",
      insert: { de: "Ich hätte gern", ru: "I'd like" },
      tail: " eine Currywurst mit Pommes'."
    },
    {
      text: "He nodded and asked the standard question: '",
      insert: { de: "Zum Mitnehmen?", ru: "To go?" },
      tail: "'. 'Ja, bitte', I answered."
    },
    {
      text: "I also asked for ",
      insert: { de: "eine Cola", ru: "cola" },
      tail: " without ice. Five minutes later he handed me "
    },
    {
      text: "",
      insert: { de: "die Tüte", ru: "bag" },
      tail: " with my hot food. I took out "
    },
    {
      text: "",
      insert: { de: "das Bargeld", ru: "cash" },
      tail: ", paid and said: '"
    },
    {
      text: "",
      insert: { de: "Stimmt so", ru: "keep the change" },
      tail: "'. The evening was saved!"
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Der schnelle Kaffee",
      lines: [
        { speaker: "A", de: "Hallo! Einen Kaffee zum Mitnehmen, bitte.", ru: "Hi! One coffee to go, please." },
        { speaker: "B", de: "Gerne. Mit Milch und Zucker?", ru: "Sure. With milk and sugar?" },
        { speaker: "A", de: "Nur mit Milch, danke.", ru: "Just milk, thanks." },
        { speaker: "B", de: "Das macht 3 Euro.", ru: "That's 3 euros." }
      ]
    },
    {
      level: "Medium",
      title: "Bestellung am Imbiss",
      lines: [
        { speaker: "A", de: "Guten Tag! Ich nehme einen Döner mit allem.", ru: "Hello! I'll have a doner with everything." },
        { speaker: "B", de: "Mit allem? Auch mit scharfer Soße?", ru: "With everything? Spicy sauce too?" },
        { speaker: "A", de: "Nein, lieber Kräutersoße. Und ohne Zwiebeln.", ru: "No, I'd rather have herb sauce. And no onions." },
        { speaker: "B", de: "Alles klar. Zum Hieressen?", ru: "All right. Is that for here?" },
        { speaker: "A", de: "Nein, zum Mitnehmen bitte.", ru: "No, to go, please." }
      ]
    },
    {
      level: "Hard",
      title: "Ein kleines Problem",
      lines: [
        { speaker: "A", de: "Entschuldigung, ich glaube, das ist nicht meine Bestellung.", ru: "Excuse me, I don't think this is my order." },
        { speaker: "B", de: "Oh, wirklich? Was hatten Sie bestellt?", ru: "Oh, really? What did you order?" },
        { speaker: "A", de: "Ich hatte einen Burger ohne Käse bestellt, aber hier ist Käse drauf.", ru: "I ordered a burger without cheese, but this one has cheese on it." },
        { speaker: "B", de: "Das tut mir leid! Ich lasse sofort einen neuen machen.", ru: "I'm so sorry! I'll have them make you a new one right away." },
        { speaker: "A", de: "Danke, das ist sehr nett. Dauert es lange?", ru: "Thanks, that's very kind. Will it take long?" },
        { speaker: "B", de: "Nein, nur zwei Minuten. Möchten Sie ein Gratis-Getränk, während Sie warten?", ru: "No, just two minutes. Would you like a free drink while you wait?" }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "How do you politely say 'I'd like to order...'?",
      options: ["Ich will...", "Ich hätte gern...", "Gib mir...", "Ich muss..."],
      correct: 1,
      explanation: "'Ich hätte gern' (I'd like) is the standard polite way to order (Konjunktiv II). 'Ich will' sounds too blunt and a bit rude."
    },
    {
      question: "Which preposition do you need for 'without onions'?",
      options: ["mit Zwiebeln", "kein Zwiebeln", "ohne Zwiebeln", "nicht Zwiebeln"],
      correct: 2,
      explanation: "The preposition 'ohne' (without) always takes the accusative case (Akkusativ), but when you order food the article is usually dropped: 'ohne Zwiebeln'."
    },
    {
      question: "Someone asks you: 'Zum Mitnehmen?'. You want to eat in. What do you answer?",
      options: ["Ja, bitte.", "Zum Hieressen, bitte.", "Ich gehe weg.", "Nach Hause."],
      correct: 1,
      explanation: "'Zum Hieressen' (to eat here) is the standard opposite of 'Zum Mitnehmen' (to go)."
    },
    {
      question: "What gender is the word 'Burger' in German?",
      options: ["Der Burger", "Die Burger", "Das Burger", "Den Burger"],
      correct: 0,
      explanation: "Borrowed words ending in -er (people, jobs, dishes) are usually masculine: DER Burger."
    },
    {
      question: "How do you ask for the check?",
      options: ["Zahlen, bitte.", "Geld, bitte.", "Kosten, bitte.", "Kaufen, bitte."],
      correct: 0,
      explanation: "The most common way is to say 'Zahlen, bitte' (literally 'To pay, please') or 'Die Rechnung, bitte' (The check, please)."
    },
    {
      question: "What does 'Stimmt so' mean?",
      options: ["That's the truth.", "I agree.", "Keep the change.", "The voice is good."],
      correct: 2,
      explanation: "It's an idiom you use when paying. Literally it's 'That's right like this', but it means 'Keep the change'."
    }
  ];
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isImageLoading, setIsImageLoading] = (0, import_react4.useState)(false);
    const audioCache = (0, import_react4.useRef)(/* @__PURE__ */ new Map());
    const [audioPlaying, setAudioPlaying] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      const generateHeroImage = async () => {
        setIsImageLoading(true);
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                instances: [{ prompt: "Pixar style 3d render, surreal cute german food takeout scene, bratwurst flying into a backpack, pretzels floating, soft lighting, pastel colors, high quality, 4k" }],
                parameters: { sampleCount: 1 }
              })
            }
          );
          const data = await response.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImage(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image gen failed", e);
        } finally {
          setIsImageLoading(false);
        }
      };
      generateHeroImage();
    }, []);
    const playTTS = async (text, id) => {
      if (audioPlaying) return;
      if (audioCache.current.has(text)) {
        const audio = new Audio(audioCache.current.get(text));
        setAudioPlaying(id);
        audio.onended = () => setAudioPlaying(null);
        audio.play();
        return;
      }
      try {
        setAudioPlaying(id);
        const fetchTTS = async (attempt = 1) => {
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
                    speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
                  }
                })
              }
            );
            if (!response.ok) throw new Error("API Error");
            return await response.json();
          } catch (e) {
            if (attempt < 3) {
              await wait(1e3 * Math.pow(2, attempt));
              return fetchTTS(attempt + 1);
            }
            throw e;
          }
        };
        const result = await fetchTTS();
        const pcmData = result.candidates[0].content.parts[0].inlineData.data;
        const binaryString = atob(pcmData);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const wavBuffer = pcmToWav(bytes.buffer);
        const blob = new Blob([wavBuffer], { type: "audio/wav" });
        const url = URL.createObjectURL(blob);
        audioCache.current.set(text, url);
        const audio = new Audio(url);
        audio.onended = () => setAudioPlaying(null);
        audio.play();
      } catch (e) {
        console.error("TTS Error", e);
        setAudioPlaying(null);
      }
    };
    const renderContent = () => {
      switch (activeTab) {
        case "vocab":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS, playingId: audioPlaying });
        case "sprachmix":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, { playTTS, playingId: audioPlaying });
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS, playingId: audioPlaying });
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {});
        case "game":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimulatorGame, { playTTS });
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS });
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gray-50 font-sans text-slate-800 pb-28 selection:bg-orange-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full h-64 md:h-80 overflow-hidden rounded-b-[40px] shadow-lg bg-slate-200", children: [
        isImageLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex items-center justify-center flex-col gap-4 bg-orange-50 animate-pulse", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-12 h-12 text-orange-400 animate-spin-slow" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-orange-800 font-medium", children: "Loading…" })
        ] }) : heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "img",
          {
            src: heroImage,
            alt: "German Takeout Surrealism",
            className: "w-full h-full object-cover animate-fade-in"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-3 py-1 bg-orange-500/90 text-white text-xs font-bold rounded-full backdrop-blur-sm mb-2 inline-block", children: "TEIL 1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-4xl font-bold text-white tracking-tight", children: "Essen zum Mitnehmen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/90 text-sm mt-1", children: "Ordering takeout" })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-3xl mx-auto px-4 py-8 animate-slide-up", children: renderContent() }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center text-slate-400 text-xs py-4 mb-20", children: "Made in 2025 by Stellas Deutsch" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed bottom-6 left-0 right-0 flex justify-center z-50 pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "pointer-events-auto bg-white/90 backdrop-blur-xl border border-white/40 rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] p-2 flex items-center gap-1 sm:gap-2 transform transition-all duration-300", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { icon: BookOpen, label: "Vocabulary", active: activeTab === "vocab", onClick: () => setActiveTab("vocab") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { icon: MessageCircle, label: "Story", active: activeTab === "sprachmix", onClick: () => setActiveTab("sprachmix") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { icon: Utensils, label: "Dialogues", active: activeTab === "dialogs", onClick: () => setActiveTab("dialogs") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { icon: CircleCheckBig, label: "Quiz", active: activeTab === "quiz", onClick: () => setActiveTab("quiz") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-px h-8 bg-slate-200 mx-1" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { icon: Play, label: "Game", active: activeTab === "game", onClick: () => setActiveTab("game"), isSpecial: true })
      ] }) })
    ] });
  };
  var NavButton = ({ icon: Icon2, label, active, onClick, isSpecial }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `group relative flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full transition-all duration-300 ease-out hover:-translate-y-1 ${active ? isSpecial ? "bg-gradient-to-tr from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/40 scale-105" : "bg-slate-800 text-white shadow-lg scale-105" : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: isSpecial ? 22 : 20, strokeWidth: active ? 2.5 : 2, className: "transition-transform duration-300 group-hover:scale-110" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute -bottom-8 bg-slate-800 text-white text-[10px] py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none`, children: label })
      ]
    }
  );
  var SectionHeader = ({ title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-900", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: subtitle })
  ] });
  var VocabularySection = ({ playTTS, playingId }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-10", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Wortschatz", subtitle: "Tap a card to hear how it sounds" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-10", children: VOCABULARY_GROUPS.map((group, gIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-orange-100 text-orange-600 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(group.icon, { size: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-700", children: group.title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: group.items.map((item, idx) => {
        const id = `vocab-${gIdx}-${idx}`;
        const isPlaying = playingId === id;
        const ItemIcon = item.icon || Utensils;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => playTTS(item.de, id),
            className: `group relative bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-95 flex gap-4 items-center ${isPlaying ? "ring-2 ring-orange-400 bg-orange-50" : ""}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${isPlaying ? "bg-orange-200 text-orange-700" : "bg-slate-50 text-slate-400 group-hover:bg-orange-100 group-hover:text-orange-500"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIcon, { size: 24 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold text-slate-800 truncate group-hover:text-orange-600 transition-colors", children: item.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400 font-mono mb-0.5 truncate", children: item.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-600 font-medium truncate", children: item.ru })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full shrink-0 ${isPlaying ? "bg-orange-500 text-white" : "text-slate-300"}`, children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 }) })
            ]
          },
          idx
        );
      }) })
    ] }, gIdx)) })
  ] });
  var SprachmixSection = ({ playTTS, playingId }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-10", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Sprachmix Story", subtitle: "Read the text and tap the German words" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-6 md:p-8 rounded-[32px] shadow-sm border border-slate-100 leading-relaxed text-lg text-slate-700", children: SPRACHMIX_STORY.map((block, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
      block.text,
      block.insert && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => playTTS(block.insert.de, `story-${idx}`),
          className: `inline-flex items-center gap-1 mx-1 px-3 py-1 rounded-xl font-semibold transition-all ${playingId === `story-${idx}` ? "bg-orange-500 text-white shadow-md scale-105" : "bg-orange-100 text-orange-700 hover:bg-orange-200"}`,
          children: [
            playingId === `story-${idx}` && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 }),
            block.insert.de
          ]
        }
      ),
      block.tail
    ] }, idx)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-6 p-4 bg-blue-50 text-blue-800 rounded-2xl text-sm flex gap-3 items-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-200 p-2 rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 16 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This text mixes two languages. The English context does the explaining, and your brain picks up the German words along the way." })
    ] })
  ] });
  var DialogsSection = ({ playTTS, playingId }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Dialoge", subtitle: "Conversations at the counter" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar", children: DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeDialog === idx ? "bg-slate-800 text-white shadow-lg" : "bg-white text-slate-500 hover:bg-slate-100"}`,
          children: dialog.level
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-6 shadow-sm border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold mb-6 text-center text-orange-600", children: DIALOGS[activeDialog].title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[activeDialog].lines.map((line, lIdx) => {
          const id = `dialog-${activeDialog}-${lIdx}`;
          const isPlaying = playingId === id;
          const isMe = line.speaker === "A";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isMe ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              onClick: () => playTTS(line.de, id),
              className: `max-w-[85%] p-4 rounded-2xl cursor-pointer transition-all ${isMe ? `bg-orange-500 text-white rounded-tr-none ${isPlaying ? "bg-orange-600 ring-4 ring-orange-200" : ""}` : `bg-slate-100 text-slate-800 rounded-tl-none ${isPlaying ? "bg-slate-200 ring-4 ring-slate-100" : ""}`}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "font-medium text-lg mb-1 flex items-center gap-2", children: [
                  line.de,
                  isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16, className: "animate-pulse" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `text-sm ${isMe ? "text-orange-100" : "text-slate-500"}`, children: line.ru })
              ]
            }
          ) }, lIdx);
        }) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [isCorrect, setIsCorrect] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [finished, setFinished] = (0, import_react4.useState)(false);
    const handleAnswer = (idx) => {
      if (selected !== null) return;
      setSelected(idx);
      const correct = idx === QUIZ_DATA[currentQ].correct;
      setIsCorrect(correct);
      if (correct) setScore((s) => s + 1);
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setFinished(true);
      }
    };
    if (finished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-10 text-center shadow-lg animate-fade-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Great job!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-500 mb-6", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-orange-500 font-bold", children: score }),
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => {
              setFinished(false);
              setCurrentQ(0);
              setSelected(null);
              setIsCorrect(null);
              setScore(0);
            },
            className: "bg-slate-800 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2 mx-auto",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 18 }),
              " Try again"
            ]
          }
        )
      ] });
    }
    const question = QUIZ_DATA[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Quiz", subtitle: `Question ${currentQ + 1} of ${QUIZ_DATA.length}` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full bg-slate-200 h-2 rounded-full mb-8 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: "bg-orange-500 h-full transition-all duration-500 ease-out",
          style: { width: `${currentQ / QUIZ_DATA.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-[32px] shadow-sm mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-6", children: question.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => {
          let stateClass = "bg-slate-50 hover:bg-slate-100 border-transparent";
          if (selected !== null) {
            if (idx === question.correct) stateClass = "bg-green-100 border-green-500 text-green-800";
            else if (idx === selected) stateClass = "bg-red-100 border-red-500 text-red-800";
            else stateClass = "opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleAnswer(idx),
              className: `w-full p-4 rounded-2xl border-2 text-left font-medium transition-all duration-200 flex justify-between items-center ${stateClass}`,
              children: [
                opt,
                selected !== null && idx === question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 20, className: "text-green-600" }),
                selected === idx && idx !== question.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20, className: "text-red-600" })
              ]
            },
            idx
          );
        }) })
      ] }),
      selected !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-slide-up", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-5 rounded-2xl mb-6 ${isCorrect ? "bg-green-50 text-green-900" : "bg-red-50 text-red-900"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-bold mb-1", children: isCorrect ? "Correct!" : "Not quite..." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm opacity-90", children: question.explanation })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQuestion,
            className: "w-full bg-slate-800 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-700 transition-colors shadow-lg flex items-center justify-center gap-2",
            children: [
              currentQ < QUIZ_DATA.length - 1 ? "Next question" : "Finish",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 20 })
            ]
          }
        )
      ] })
    ] });
  };
  var SimulatorGame = ({ playTTS }) => {
    const [gameState, setGameState] = (0, import_react4.useState)("start");
    const [currentOrder, setCurrentOrder] = (0, import_react4.useState)(null);
    const [userSelection, setUserSelection] = (0, import_react4.useState)([]);
    const [feedback, setFeedback] = (0, import_react4.useState)(null);
    const ITEMS = [
      { id: "burger", icon: Sandwich, de: "einen Burger", name: "Burger" },
      { id: "fries", icon: Utensils, de: "Pommes", name: "Pommes" },
      { id: "pizza", icon: Pizza, de: "eine Pizza", name: "Pizza" },
      { id: "coffee", icon: Coffee, de: "einen Kaffee", name: "Kaffee" },
      { id: "cola", icon: Beer, de: "eine Cola", name: "Cola" },
      { id: "salad", icon: ShoppingBag, de: "einen Salat", name: "Salat" }
    ];
    const ORDERS = [
      { text: "Ich möchte einen Burger und eine Cola, bitte.", items: ["burger", "cola"] },
      { text: "Einmal Pommes und einen Kaffee zum Mitnehmen.", items: ["fries", "coffee"] },
      { text: "Für mich bitte eine Pizza und einen Salat.", items: ["pizza", "salad"] },
      { text: "Nur einen Kaffee, bitte.", items: ["coffee"] },
      { text: "Ich nehme Pommes, einen Burger und eine Cola.", items: ["fries", "burger", "cola"] }
    ];
    const startGame = () => {
      setGameState("playing");
      nextRound();
    };
    const nextRound = () => {
      setUserSelection([]);
      setFeedback(null);
      const randomOrder = ORDERS[Math.floor(Math.random() * ORDERS.length)];
      setCurrentOrder(randomOrder);
      setTimeout(() => playTTS(randomOrder.text, "game-audio"), 500);
    };
    const toggleItem = (id) => {
      if (feedback) return;
      setUserSelection(
        (prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    };
    const checkOrder = () => {
      const isCorrect = userSelection.length === currentOrder.items.length && userSelection.every((id) => currentOrder.items.includes(id));
      setFeedback(isCorrect ? "correct" : "wrong");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, { title: "Kellner Simulator", subtitle: "Listen to the order and put it together at the register!" }),
      gameState === "start" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gradient-to-br from-slate-800 to-slate-900 rounded-[32px] p-8 text-white text-center shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { size: 40, className: "text-orange-400" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold mb-2", children: "Ready for work?" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 mb-8", children: 'A customer says their order in German. Pick the right icons and press “Hand over the order”.' }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: startGame,
            className: "bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105",
            children: "Start your shift"
          }
        )
      ] }),
      gameState === "playing" && currentOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-[32px] p-6 shadow-sm border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playTTS(currentOrder.text, "game-audio"),
            className: "flex items-center gap-3 px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700 font-bold transition-colors",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 24, className: "text-orange-500" }),
              "Listen to the order"
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4 mb-8", children: ITEMS.map((item) => {
          const isSelected = userSelection.includes(item.id);
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => toggleItem(item.id),
              className: `flex flex-col items-center p-4 rounded-2xl border-2 transition-all ${isSelected ? "border-orange-500 bg-orange-50 text-orange-600 shadow-md transform scale-105" : "border-slate-100 bg-white text-slate-400 hover:bg-slate-50"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 32, strokeWidth: 1.5, className: "mb-2" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: item.name })
              ]
            },
            item.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center h-20", children: !feedback ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: checkOrder,
            disabled: userSelection.length === 0,
            className: "w-full bg-slate-800 disabled:opacity-50 text-white py-4 rounded-2xl font-bold shadow-lg",
            children: "Hand over the order"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-xl mb-4 font-bold ${feedback === "correct" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`, children: feedback === "correct" ? "Great! The order is right." : "Wrong! Listen again." }),
          feedback === "correct" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: nextRound, className: "bg-orange-500 text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600", children: "Next customer" }),
          feedback === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setFeedback(null), className: "text-slate-500 underline text-sm", children: "Try again" })
        ] }) })
      ] })
    ] });
  };
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
