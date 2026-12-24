/* online-shopping-vs-retail */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData2 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData2.node;
  var ChevronDown = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData3 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData3.node;
  var ChevronUp = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData4 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData4.node;
  var CircleCheckBig = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData6 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData6.node;
  var CircleX = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData7 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData7.node;
  var LoaderCircle = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/map.mjs
  var __iconData8 = {
    name: "map",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
          key: "169xi5"
        }
      ],
      ["path", { d: "M15 5.764v15", key: "1pn4in" }],
      ["path", { d: "M9 3.236v15", key: "1uimfh" }]
    ]
  };
  __iconData8.node;
  var Map = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData9 = {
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
  __iconData9.node;
  var MessageSquare = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/mic.mjs
  var __iconData10 = {
    name: "mic",
    size: 24,
    node: [
      ["path", { d: "M12 19v3", key: "npa21l" }],
      ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
      ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
    ]
  };
  __iconData10.node;
  var Mic = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/package-open.mjs
  var __iconData11 = {
    name: "package-open",
    size: 24,
    node: [
      ["path", { d: "M12 22v-9", key: "x3hkom" }],
      [
        "path",
        {
          d: "M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.66 1.66 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",
          key: "rbvs32"
        }
      ],
      [
        "path",
        {
          d: "M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",
          key: "1pmm1c"
        }
      ],
      [
        "path",
        {
          d: "M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.64 1.64 0 0 0 1.63 0z",
          key: "1wc3uk"
        }
      ]
    ]
  };
  __iconData11.node;
  var PackageOpen = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var Send = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var ShoppingBag = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData14 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData14.node;
  var Smartphone = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/store.mjs
  var __iconData15 = {
    name: "store",
    size: 24,
    node: [
      ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
      [
        "path",
        {
          d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
          key: "o0xfot"
        }
      ],
      ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
    ]
  };
  __iconData15.node;
  var Store = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData16 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData16.node;
  var TrendingUp = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData18 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData18.node;
  var User = createLucideIcon(__iconData18);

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

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, maxRetries = 5) => {
    let retries = 0;
    while (retries < maxRetries) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        retries++;
        if (retries >= maxRetries) throw error;
        const waitTime = Math.pow(2, retries) * 1e3;
        await delay(waitTime);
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
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, chunkSize, true);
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
    const dataView = new Uint8Array(buffer, 44);
    dataView.set(pcmBytes);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var synthesizeSpeech = async (text, voiceName = "Zephyr") => {
    if (!API_KEY) return null;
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
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName }
                }
              }
            }
          })
        }
      );
      const inlineData = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (inlineData && inlineData.data) {
        const binaryString = atob(inlineData.data);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const sampleRateMatch = inlineData.mimeType.match(/rate=(\d+)/);
        const sampleRate = sampleRateMatch ? parseInt(sampleRateMatch[1], 10) : 24e3;
        const wavBlob = pcmToWav(bytes.buffer, sampleRate);
        return URL.createObjectURL(wavBlob);
      }
    } catch (error) {
      console.error("TTS Error:", error);
    }
    return null;
  };
  var generateImage = async (prompt) => {
    if (!API_KEY) return null;
    try {
      const response = await fetchWithRetry(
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
      return `data:image/png;base64,${response?.predictions?.[0]?.bytesBase64Encoded}`;
    } catch (error) {
      console.error("Image Gen Error:", error);
      return null;
    }
  };
  var chatWithGemini = async (messages, systemInstruction) => {
    if (!API_KEY) return "API ключ не настроен.";
    try {
      const formattedMessages = messages.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      }));
      const response = await fetchWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: formattedMessages
          })
        }
      );
      return response?.candidates?.[0]?.content?.parts?.[0]?.text || "Извините, произошла ошибка генерации.";
    } catch (error) {
      console.error("Chat Error:", error);
      return "Ошибка соединения с сервером.";
    }
  };
  var VOCABULARY = [
    // Слова
    { type: "word", icon: Store, de: "der Einzelhandel", tr: "[deːɐ̯ ˈaɪ̯ntsl̩ˌhandl̩]", ru: "розничная торговля", examples: [{ de: "Der stationäre Einzelhandel kämpft ums Überleben.", ru: "Традиционная розничная торговля борется за выживание." }, { de: "Online-Giganten setzen den Einzelhandel unter Druck.", ru: "Онлайн-гиганты оказывают давление на розничную торговлю." }] },
    { type: "word", icon: Map, de: "das Innenstadtsterben", tr: "[das ˈɪnənʃtatˌʃtɛʁbn̩]", ru: "вымирание центров городов", examples: [{ de: "Das Innenstadtsterben ist eine direkte Folge des veränderten Konsumverhaltens.", ru: "Вымирание центров городов – это прямое следствие изменившегося поведения потребителей." }] },
    { type: "word", icon: TriangleExclamationPoint, de: "die Leerstandsquote", tr: "[diː ˈleːɐ̯ʃtantsˌkvoːtə]", ru: "доля пустующих помещений", examples: [{ de: "In vielen Kleinstädten hat die Leerstandsquote ein besorgniserregendes Niveau erreicht.", ru: "Во многих малых городах доля пустующих помещений достигла тревожного уровня." }] },
    { type: "word", icon: ShoppingBag, de: "das Konsumverhalten", tr: "[das kɔnˈzuːmfɛɐ̯ˌhaltn̩]", ru: "потребительское поведение", examples: [{ de: "Das Konsumverhalten hat sich durch die Pandemie nachhaltig digitalisiert.", ru: "Потребительское поведение устойчиво цифровизировалось из-за пандемии." }] },
    { type: "word", icon: TrendingUp, de: "verdrängen", tr: "[fɛɐ̯ˈdʁɛŋən]", ru: "вытеснять", examples: [{ de: "E-Commerce droht die traditionellen Familienbetriebe zu verdrängen.", ru: "Электронная коммерция угрожает вытеснить традиционные семейные предприятия." }] },
    { type: "word", icon: PackageOpen, de: "die Bequemlichkeit", tr: "[diː bəˈkveːmlɪçkaɪ̯t]", ru: "удобство, комфорт", examples: [{ de: "Für viele Kunden steht die Bequemlichkeit der Lieferung bis an die Haustür an erster Stelle.", ru: "Для многих клиентов удобство доставки до двери стоит на первом месте." }] },
    { type: "word", icon: User, de: "die Kundenbindung", tr: "[diː ˈkʊndn̩ˌbɪndʊŋ]", ru: "удержание клиентов, лояльность", examples: [{ de: "Persönliche Beratung ist ein wichtiges Instrument zur Kundenbindung.", ru: "Личная консультация – важный инструмент для удержания клиентов." }] },
    { type: "word", icon: Store, de: "das Fachgeschäft", tr: "[das ˈfaxɡəˌʃɛft]", ru: "специализированный магазин", examples: [{ de: "Spezialisierte Fachgeschäfte können sich oft besser gegen Online-Konkurrenz behaupten.", ru: "Специализированные магазины часто могут лучше противостоять онлайн-конкуренции." }] },
    { type: "word", icon: TriangleExclamationPoint, de: "veröden", tr: "[fɛɐ̯ˈʔøːdn̩]", ru: "пустеть, становиться безлюдным", examples: [{ de: "Wenn die letzten Geschäfte schließen, veröden die Fußgängerzonen.", ru: "Когда закрываются последние магазины, пешеходные зоны пустеют." }] },
    { type: "word", icon: Smartphone, de: "der Versandriese", tr: "[deːɐ̯ fɛɐ̯ˈzantˌʁiːzə]", ru: "гигант почтовой/онлайн торговли", examples: [{ de: "Versandriesen wie Amazon diktieren zunehmend die Marktbedingungen.", ru: "Гиганты онлайн-торговли, такие как Amazon, все больше диктуют условия рынка." }] },
    { type: "word", icon: TrendingUp, de: "florieren", tr: "[floˈʁiːʁən]", ru: "процветать", examples: [{ de: "Während der lokale Handel leidet, florieren die Paketzustelldienste.", ru: "В то время как местная торговля страдает, службы доставки посылок процветают." }] },
    { type: "word", icon: ShoppingBag, de: "das Rückgaberecht", tr: "[das ˈʁʏkɡaːbəˌʁɛçt]", ru: "право на возврат", examples: [{ de: "Ein großzügiges Rückgaberecht ist ein zentraler Vorteil des Online-Shoppings.", ru: "Щедрое право на возврат является главным преимуществом онлайн-шопинга." }] },
    { type: "word", icon: CircleCheckBig, de: "der Wettbewerbsvorteil", tr: "[deːɐ̯ ˈvɛtbəvɛʁpsˌfoːɐ̯taɪ̯l]", ru: "конкурентное преимущество", examples: [{ de: "Lokale Händler müssen neue Wettbewerbsvorteile gegenüber dem Internet finden.", ru: "Местные продавцы должны найти новые конкурентные преимущества перед интернетом." }] },
    { type: "word", icon: Map, de: "die Fluktuation", tr: "[diː flʊktuaˈt͡si̯oːn]", ru: "текучесть, колебание (напр. арендаторов)", examples: [{ de: "Die hohe Fluktuation von Geschäften mindert die Attraktivität der Innenstadt.", ru: "Высокая текучесть магазинов снижает привлекательность центра города." }] },
    { type: "word", icon: PackageOpen, de: "die Retoure", tr: "[diː ʁeˈtuːʁə]", ru: "возврат товара", examples: [{ de: "Die massenhaften Retouren sind ein großes ökologisches und ökonomisches Problem.", ru: "Массовые возвраты товаров – это большая экологическая и экономическая проблема." }] },
    { type: "word", icon: Store, de: "das Einkaufserlebnis", tr: "[das ˈaɪ̯nkaʊ̯fsʔɛɐ̯ˌleːpnɪs]", ru: "впечатление от покупок", examples: [{ de: "Der stationäre Handel muss ein einzigartiges Einkaufserlebnis bieten, das online nicht reproduzierbar ist.", ru: "Традиционная розница должна предлагать уникальный опыт покупок, который невозможно воспроизвести онлайн." }] },
    { type: "word", icon: TriangleExclamationPoint, de: "die Insolvenz", tr: "[diː ɪnzɔlˈvɛnt͡s]", ru: "банкротство", examples: [{ de: "Immer mehr Traditionsunternehmen müssen Insolvenz anmelden.", ru: "Все больше традиционных компаний вынуждены объявлять о банкротстве." }] },
    { type: "word", icon: CircleCheckBig, de: "die Sortimentsvielfalt", tr: "[diː zɔʁtiˈmɛnt͡sˌfiːlfalt]", ru: "разнообразие ассортимента", examples: [{ de: "Mit der Sortimentsvielfalt des Internets kann kein lokaler Laden mithalten.", ru: "Ни один местный магазин не может сравниться с разнообразием ассортимента в интернете." }] },
    { type: "word", icon: User, de: "die Haptik", tr: "[diː ˈhaptɪk]", ru: "осязание, тактильные ощущения", examples: [{ de: "Die Haptik der Produkte zu prüfen, ist ein Argument für den Ladenbesuch.", ru: "Возможность проверить товар на ощупь – аргумент в пользу посещения магазина." }] },
    { type: "word", icon: TrendingUp, de: "ankurbeln", tr: "[ˈanˌkʊʁbl̩n]", ru: "стимулировать, оживлять (экономику)", examples: [{ de: "Veranstaltungen sollen den Umsatz in der Innenstadt wieder ankurbeln.", ru: "Мероприятия призваны вновь стимулировать продажи в центре города." }] },
    // Фразы и идиомы
    { type: "phrase", icon: MessageSquare, de: "auf dem Vormarsch sein", tr: "[aʊ̯f deːm ˈfoːɐ̯maʁʃ zaɪ̯n]", ru: "наступать, распространяться", examples: [{ de: "Trotz einiger Gegeninitiativen ist der E-Commerce unaufhaltsam auf dem Vormarsch.", ru: "Несмотря на некоторые контринициативы, электронная коммерция неудержимо распространяется." }] },
    { type: "phrase", icon: CircleX, de: "dem Untergang geweiht sein", tr: "[deːm ˈʊntɐɡaŋ ɡəˈvaɪ̯t zaɪ̯n]", ru: "быть обреченным на гибель", examples: [{ de: "Viele Kritiker glauben, dass reine Offline-Geschäfte auf lange Sicht dem Untergang geweiht sind.", ru: "Многие критики считают, что сугубо офлайн-магазины в долгосрочной перспективе обречены." }] },
    { type: "phrase", icon: CircleCheckBig, de: "mit der Zeit gehen", tr: "[mɪt deːɐ̯ t͡saɪ̯t ˈɡeːən]", ru: "идти в ногу со временем", examples: [{ de: "Wer als Händler überleben will, muss zwingend mit der Zeit gehen und Omnichannel-Strategien nutzen.", ru: "Тот, кто хочет выжить как продавец, должен идти в ногу со временем и использовать омниканальные стратегии." }] },
    { type: "phrase", icon: TriangleExclamationPoint, de: "ein zweischneidiges Schwert", tr: "[aɪ̯n ˈt͡svaɪ̯ˌʃnaɪ̯dɪɡəs ʃveːɐ̯t]", ru: "палка о двух концах", examples: [{ de: "Die Digitalisierung des Handels ist ein zweischneidiges Schwert: mehr Komfort, aber weniger lokales Leben.", ru: "Цифровизация торговли – палка о двух концах: больше комфорта, но меньше локальной жизни." }] },
    { type: "phrase", icon: MessageSquare, de: "die persönliche Beratung schätzen", tr: "[diː pɛʁˈzøːnlɪçə bəˈʁaːtʊŋ ˈʃɛt͡sn̩]", ru: "ценить личную консультацию", examples: [{ de: "Ältere Zielgruppen schätzen oft noch die persönliche Beratung im Fachgeschäft.", ru: "Старшие целевые группы часто все еще ценят личную консультацию в специализированном магазине." }] },
    { type: "phrase", icon: ShoppingBag, de: "sich die Waage halten", tr: "[zɪç diː ˈvaːɡə ˈhaltn̩]", ru: "уравновешивать друг друга", examples: [{ de: "In manchen Branchen halten sich Online- und Offline-Umsätze noch die Waage.", ru: "В некоторых отраслях онлайн и офлайн продажи все еще уравновешивают друг друга." }] },
    { type: "phrase", icon: TrendingUp, de: "den Anschluss verpassen", tr: "[deːn ˈanʃlʊs fɛɐ̯ˈpasn̩]", ru: "отстать, упустить возможность", examples: [{ de: "Viele kleine Boutiquen haben den Anschluss an die digitale Entwicklung verpasst.", ru: "Многие небольшие бутики отстали от цифрового развития." }] },
    { type: "phrase", icon: CircleX, de: "vor dem Aus stehen", tr: "[foːɐ̯ deːm aʊ̯s ˈʃteːən]", ru: "находиться на грани закрытия", backend: true, examples: [{ de: "Nach zwei Jahren mit roten Zahlen steht das Kaufhaus nun endgültig vor dem Aus.", ru: "После двух лет убытков универмаг теперь окончательно находится на грани закрытия." }] },
    { type: "phrase", icon: CircleCheckBig, de: "aus dem Boden schießen", tr: "[aʊ̯s deːm ˈboːdn̩ ˈʃiːsn̩]", ru: "расти как грибы после дождя", examples: [{ de: "Während Boutiquen schließen, schießen Logistikzentren am Stadtrand aus dem Boden.", ru: "Пока бутики закрываются, логистические центры на окраинах городов растут как грибы." }] },
    { type: "phrase", icon: Map, de: "ein düsteres Bild zeichnen", tr: "[aɪ̯n ˈdyːstəʁəs bɪlt ˈt͡saɪ̯çnən]", ru: "рисовать мрачную картину", examples: [{ de: "Stadtplaner zeichnen ein düsteres Bild von der Zukunft unserer Innenstädte.", ru: "Градостроители рисуют мрачную картину будущего наших центров городов." }] },
    { type: "phrase", icon: Store, de: "auf etwas pochen", tr: "[aʊ̯f ˈɛtvas ˈpɔxn̩]", ru: "настаивать на чем-либо", examples: [{ de: "Verbraucherschützer pochen auf strengere Regeln für die Vernichtung von Retouren.", ru: "Защитники прав потребителей настаивают на более строгих правилах уничтожения возвратов." }] },
    { type: "phrase", icon: MessageSquare, de: "ins Gewicht fallen", tr: "[ɪns ɡəˈvɪçt ˈfalən]", ru: "иметь вес, значение", examples: [{ de: "Die Versandkosten fallen bei größeren Bestellungen kaum noch ins Gewicht.", ru: "При крупных заказах стоимость доставки уже почти не имеет значения." }] },
    { type: "phrase", icon: TriangleExclamationPoint, de: "den Kürzeren ziehen", tr: "[deːn ˈkʏʁt͡səʁən ˈt͡siːən]", ru: "остаться внакладе, проиграть", examples: [{ de: "Im Preiskampf mit den Online-Riesen zieht der lokale Handel oft den Kürzeren.", ru: "В ценовой войне с онлайн-гигантами местная торговля часто проигрывает." }] },
    { type: "phrase", icon: User, de: "ins Gespräch kommen", tr: "[ɪns ɡəˈʃpʁɛːç ˈkɔmən]", ru: "разговориться, вступить в беседу", examples: [{ de: "Auf dem Wochenmarkt oder im Tante-Emma-Laden kommt man leichter ins Gespräch.", ru: "На фермерском рынке или в маленьком магазинчике у дома легче завести беседу." }] },
    { type: "phrase", icon: TrendingUp, de: "sich ein zweites Standbein aufbauen", tr: "[zɪç aɪ̯n ˈt͡svaɪ̯təs ˈʃtantˌbaɪ̯n ˈaʊ̯fˌbaʊ̯ən]", ru: "создать второй источник дохода", examples: [{ de: "Um zu überleben, müssen sich viele stationäre Händler ein digitales Standbein aufbauen.", ru: "Чтобы выжить, многим традиционным продавцам приходится создавать цифровой источник дохода." }] }
  ];
  var READING_TEXT = [
    {
      paragraph: [
        { de: "Das Bild deutscher Innenstädte befindet sich in einem radikalen Wandel, der von Experten oft dramatisch als 'Innenstadtsterben' bezeichnet wird.", ru: "Облик немецких центров городов претерпевает радикальные изменения, которые эксперты часто драматично называют 'вымиранием центров городов'." },
        { de: "Wo früher prunkvolle Kaufhäuser und inhabergeführte Fachgeschäfte die Flanierenden anlockten, gähnen heute nicht selten leere Schaufenster.", ru: "Там, где раньше роскошные универмаги и специализированные магазины, управляемые владельцами, привлекали гуляющих, сегодня нередко зияют пустые витрины." },
        { de: "Die Ursachen für diese grassierende Verödung sind vielschichtig, doch unbestreitbar spielt der unaufhaltsame Siegeszug des Online-Shoppings die zentrale Rolle.", ru: "Причины этого распространяющегося запустения многослойны, но, бесспорно, центральную роль играет неудержимое триумфальное шествие онлайн-шопинга." }
      ]
    },
    {
      paragraph: [
        { de: "Für die Konsumenten überwiegen scheinbar die Argumente der digitalen Welt: grenzenlose Sortimentsvielfalt, bequeme Preisvergleiche per Mausklick und die komfortable Lieferung bis an die Haustür, oft schon am nächsten Tag.", ru: "Для потребителей, по-видимому, перевешивают аргументы цифрового мира: безграничное разнообразие ассортимента, удобное сравнение цен по клику мыши и комфортная доставка до двери, часто уже на следующий день." },
        { de: "Hinzu kommt ein oft sehr kulantes Rückgaberecht, das das Risiko eines Fehlkaufs minimiert.", ru: "К этому добавляется часто очень щедрое право на возврат, которое минимизирует риск неудачной покупки." },
        { de: "Diese unschlagbare Bequemlichkeit hat das Konsumverhalten nachhaltig geprägt und den stationären Handel stark marginalisiert.", ru: "Это непревзойденное удобство устойчиво сформировало потребительское поведение и сильно маргинализировало традиционную торговлю." }
      ]
    },
    {
      paragraph: [
        { de: "Dennoch warnen Soziologen und Stadtplaner vor den langfristigen gesellschaftlichen Konsequenzen, sollte der Trend ungebremst anhalten.", ru: "Тем не менее, социологи и градостроители предупреждают о долгосрочных социальных последствиях, если эта тенденция сохранится без тормозов." },
        { de: "Innenstädte sind nicht nur reine Konsumorte, sondern traditionell auch wichtige Räume der sozialen Interaktion und kulturellen Identität.", ru: "Центры городов – это не только исключительно места потребления, но и традиционно важные пространства социального взаимодействия и культурной идентичности." },
        { de: "Wenn sie ihre Funktion als lebendige Begegnungsstätten verlieren, droht eine gefährliche Atomisierung der Gesellschaft.", ru: "Если они потеряют свою функцию живых мест встреч, возникает угроза опасной атомизации общества." }
      ]
    },
    {
      paragraph: [
        { de: "Um dem entgegenzuwirken, sind innovative Konzepte gefragt, die über den reinen Warenverkauf hinausgehen.", ru: "Чтобы противодействовать этому, требуются инновационные концепции, выходящие за рамки чистой продажи товаров." },
        { de: "Der lokale Handel muss sich auf seine inhärenten Stärken besinnen: die Möglichkeit der Haptik, exzellente persönliche Beratung und die Schaffung eines einzigartigen, emotionalen Einkaufserlebnisses.", ru: "Местная торговля должна вспомнить о своих неотъемлемых сильных сторонах: возможности осязания, отличной личной консультации и создании уникального, эмоционального опыта покупок." },
        { de: "Nur durch die intelligente Verzahnung von digitaler Präsenz und einem attraktiven Erlebnis vor Ort kann die Vitalität unserer Stadtzentren bewahrt werden.", ru: "Только благодаря умному переплетению цифрового присутствия и привлекательного опыта на месте можно сохранить жизнеспособность центров наших городов." }
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Базовый",
      title: "Geschenk kaufen (Покупка подарка)",
      desc: "Обсуждение того, где лучше купить подарок на день рождения.",
      lines: [
        { speaker: "Anna", de: "Weißt du schon, was du Paul zum Geburtstag schenkst?", ru: "Ты уже знаешь, что подаришь Паулю на день рождения?" },
        { speaker: "Max", de: "Ich dachte an das neue Brettspiel. Ich bestelle es einfach schnell online.", ru: "Я думал о новой настольной игре. Я просто быстро закажу её онлайн." },
        { speaker: "Anna", de: "Aber sein Geburtstag ist schon übermorgen! Was ist, wenn die Lieferung sich verspätet?", ru: "Но его день рождения уже послезавтра! Что, если доставка опоздает?" },
        { speaker: "Max", de: "Stimmt, das ist ein Risiko. Vielleicht sollten wir doch in den Laden in der Stadt gehen.", ru: "Верно, это риск. Возможно, нам всё же стоит пойти в магазин в городе." },
        { speaker: "Anna", de: "Gute Idee. Dann haben wir das Geschenk sofort und können es auch gleich schön einpacken lassen.", ru: "Хорошая идея. Тогда подарок будет у нас сразу, и мы сможем его тут же красиво упаковать." }
      ]
    },
    {
      level: "Средний",
      title: "Die defekte Kamera (Сломанная камера)",
      desc: "Сравнение сервиса: возврат товара онлайн и офлайн.",
      lines: [
        { speaker: "Kunde", de: "Guten Tag, ich habe diese Kamera letzte Woche hier gekauft, aber der Autofokus funktioniert nicht.", ru: "Добрый день, я купил эту камеру здесь на прошлой неделе, но автофокус не работает." },
        { speaker: "Verkäufer", de: "Das tut mir leid. Haben Sie den Kassenbon dabei? Dann schicke ich sie sofort zur Reparatur ein.", ru: "Мне жаль. У вас с собой чек? Тогда я немедленно отправлю её в ремонт." },
        { speaker: "Kunde", de: "Einschicken? Das dauert doch Wochen! Bei einem Online-Kauf hätte ich sie einfach zurückgeschickt und sofort ein Ersatzgerät bekommen.", ru: "Отправить? Это же займет недели! При покупке онлайн я бы просто отправил её обратно и сразу получил замену." },
        { speaker: "Verkäufer", de: "Ich verstehe Ihren Ärger. Leider sind uns als stationärem Fachgeschäft bei solchen Defekten die Hände gebunden. Wir müssen die Vorgaben des Herstellers einhalten.", ru: "Я понимаю ваше недовольство. К сожалению, как традиционному специализированному магазину, при таких дефектах у нас связаны руки. Мы должны соблюдать предписания производителя." },
        { speaker: "Kunde", de: "Das ist genau der Grund, warum viele Leute lieber im Internet einkaufen. Der Service hier vor Ort muss flexibler werden, sonst verlieren Sie Ihre Kundenbindung.", ru: "Именно по этой причине многие люди предпочитают покупать в интернете. Сервис здесь, на месте, должен стать более гибким, иначе вы потеряете лояльность клиентов." }
      ]
    },
    {
      level: "Сложный",
      title: "Stadtentwicklung (Развитие города)",
      desc: "Дискуссия градостроителей о будущем центра города.",
      lines: [
        { speaker: "Herr Weber", de: "Die Leerstandsquote in der Fußgängerzone hat ein kritisches Niveau erreicht. Wir müssen dringend Gegenmaßnahmen ergreifen, um die Verödung zu stoppen.", ru: "Доля пустующих помещений в пешеходной зоне достигла критического уровня. Мы должны срочно принять контрмеры, чтобы остановить запустение." },
        { speaker: "Frau Klee", de: "Es reicht aber nicht aus, nur auf den Einzelhandel zu pochen. Der traditionelle Konsum allein wird die Innenstadt nicht mehr retten. Das Konsumverhalten hat sich irreversibel gewandelt.", ru: "Но недостаточно просто настаивать на розничной торговле. Традиционное потребление в одиночку больше не спасет центр города. Потребительское поведение изменилось необратимо." },
        { speaker: "Herr Weber", de: "Was schlagen Sie vor? Wir können doch nicht zusehen, wie Filialisten abwandern und nur noch 1-Euro-Shops übrig bleiben.", ru: "Что вы предлагаете? Мы же не можем наблюдать за тем, как уходят сетевые магазины и остаются только магазины фиксированных цен." },
        { speaker: "Frau Klee", de: "Wir müssen einen Nutzungsmix forcieren. Mehr Raum für Gastronomie, Kultur, Co-Working-Spaces und innerstädtisches Wohnen. Die Innenstadt muss von einem reinen Versorgungszentrum zu einem Erlebnisraum transformiert werden.", ru: "Мы должны форсировать смешанное использование. Больше пространства для гастрономии, культуры, коворкингов и проживания в центре города. Центр города должен быть трансформирован из чистого центра снабжения в пространство для впечатлений." },
        { speaker: "Herr Weber", de: "Das ist zweifellos ein hehres Ziel, erfordert aber massive Investitionen und eine enge Kooperation zwischen Kommune und den Immobilieneigentümern, die oft sehr renditeorientiert agieren.", ru: "Это, несомненно, благородная цель, но она требует огромных инвестиций и тесного сотрудничества между муниципалитетом и владельцами недвижимости, которые часто действуют очень ориентированно на доходность." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Was bedeutet der Begriff 'das Innenstadtsterben' im Kontext der Lektion?",
      options: [
        "Die Zunahme von Verkehrsunfällen in der Stadtmitte.",
        "Der architektonische Verfall von historischen Gebäuden.",
        "Der Prozess, bei dem immer mehr Geschäfte im Zentrum schließen und die Gegend verödet.",
        "Ein Streik der Mitarbeiter im Einzelhandel."
      ],
      correct: 2,
      explanation: "Правильно. 'Das Innenstadtsterben' (букв. вымирание центра города) описывает процесс закрытия магазинов и потери привлекательности городских центров, часто из-за конкуренции с онлайн-торговлей."
    },
    {
      question: "Welches Wort ist ein Synonym für 'bequem' im Sinne von fehlendem Aufwand beim Einkaufen?",
      options: ["florierend", "komfortabel", "zweischneidig", "düster"],
      correct: 1,
      explanation: "'Komfortabel' – отличный синоним для 'bequem'. Слово 'florierend' означает 'процветающий', 'zweischneidig' – 'обоюдоострый', а 'düster' – 'мрачный'."
    },
    {
      question: "Ergänzen Sie den Satz: 'Viele lokale Geschäfte können mit der _______ des Internets nicht mithalten.'",
      options: ["Insolvenz", "Haptik", "Sortimentsvielfalt", "Leerstandsquote"],
      correct: 2,
      explanation: "'Die Sortimentsvielfalt' (разнообразие ассортимента) – это то, в чем местные магазины не могут конкурировать с интернетом. 'Haptik' (тактильность), наоборот, является их преимуществом."
    },
    {
      question: "Was drückt die Redewendung 'ein zweischneidiges Schwert' aus?",
      options: [
        "Eine Situation, die nur Nachteile bringt.",
        "Eine Sache, die sowohl Vor- als auch Nachteile hat.",
        "Ein Konflikt zwischen zwei Konkurrenten.",
        "Ein sehr scharfes Argument in einer Diskussion."
      ],
      correct: 1,
      explanation: "'Ein zweischneidiges Schwert' (палка о двух концах) означает ситуацию или вещь, имеющую как положительные, так и отрицательные стороны."
    },
    {
      question: "Warum betonen Experten laut dem Text die Wichtigkeit von Innenstädten über den Konsum hinaus?",
      options: [
        "Weil sie wichtige Räume für soziale Interaktion und kulturelle Identität sind.",
        "Weil dort die meisten Steuern eingenommen werden.",
        "Weil nur dort hochwertige Produkte verkauft werden können.",
        "Weil Online-Shopping ökologisch schädlicher ist."
      ],
      correct: 0,
      explanation: "В тексте говорится: 'Innenstädte sind... traditionell auch wichtige Räume der sozialen Interaktion und kulturellen Identität'. Это подчеркивает их социальную, а не только экономическую роль."
    },
    {
      question: "Welche grammatikalische Struktur liegt im Satzteil vor: '...sollte der Trend ungebremst anhalten'?",
      options: [
        "Ein Relativsatz",
        "Ein Konditionalsatz ohne 'wenn' (Bedingungssatz)",
        "Ein Passivsatz",
        "Ein Konsekutivsatz"
      ],
      correct: 1,
      explanation: "Это условное придаточное предложение (Bedingungssatz), в котором опущен союз 'wenn' (если). В таких случаях глагол ставится на первое место. Аналог: 'Wenn der Trend ungebremst anhalten sollte...'."
    }
  ];
  var CHAT_PERSONAS = [
    { id: "mueller", name: "Herr Müller", role: "Владелец старого книжного магазина. Переживает из-за конкуренции с Amazon, ценит личный контакт. Общается формально (Sie).", avatar: "📚", prompt: 'Du bist Herr Müller, ein älterer, traditioneller Buchhändler. Du bist sehr besorgt über das "Innenstadtsterben" und den E-Commerce (wie Amazon). Du verteidigst den stationären Einzelhandel, persönliche Beratung und die Haptik von Büchern. Du bist höflich, aber wirkst manchmal etwas resigniert oder frustriert über die "Jugend, die nur noch online bestellt". Sprich auf Deutsch (Niveau B2-C1). Verwende formelle Anrede (Sie).' },
    { id: "lukas", name: "Lukas", role: "Студент, фанат технологий и онлайн-шопинга. Ищет удобство и низкие цены. Общается неформально (du).", avatar: "📱", prompt: 'Du bist Lukas, ein Student Anfang 20. Du liebst Online-Shopping wegen der Bequemlichkeit, der Auswahl und der Preise. Du findest den stationären Handel oft altmodisch, teuer und ineffizient. Du hast kein Problem damit, dass Innenstädte sich verändern, das sei eben "der Lauf der Zeit". Sprich auf Deutsch (Niveau B2-C1). Verwende informelle Anrede (du). Sei lebhaft und argumentiere für E-Commerce.' },
    { id: "schmidt", name: "Dr. Schmidt", role: "Градостроитель. Анализирует проблему объективно, ищет решения по трансформации центров городов. Общается формально (Sie).", avatar: "🏙️", prompt: 'Du bist Frau Dr. Schmidt, eine analytische und erfahrene Stadtplanerin. Du betrachtest das Thema "Online-Shopping vs. stationärer Handel" wissenschaftlich und sachlich. Du siehst die Gefahren der Verödung, plädierst aber für zukunftsorientierte Lösungen: Erlebnisgastronomie, Co-Working, Begrünung, Mischkonzepte. Du jammerst nicht, sondern suchst nach Konzepten. Sprich auf Deutsch (Niveau C1). Verwende formelle Anrede (Sie) und Fachvokabular.' }
  ];
  var AudioButton = ({ text, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const handlePlay = async (e) => {
      e.stopPropagation();
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
        return;
      }
      setIsLoading(true);
      try {
        const audioUrl = await synthesizeSpeech(text);
        if (audioUrl) {
          const audio = new Audio(audioUrl);
          audioRef.current = audio;
          audio.onended = () => setIsPlaying(false);
          setIsPlaying(true);
          audio.play();
        }
      } catch (error) {
        console.error("Audio playback failed", error);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        className: `p-2 rounded-full transition-all duration-200 ${isPlaying ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-600"} ${className}`,
        disabled: isLoading,
        title: "Прослушать",
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { size: 18 })
      }
    );
  };
  var VocabularySection = () => {
    const [openIndex, setOpenIndex] = (0, import_react4.useState)(null);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-slate-100 mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-slate-800 flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-blue-500" }),
          " Активный словарь"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Нажмите на карточку, чтобы посмотреть примеры использования (уровень B2-C1)." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid md:grid-cols-2 gap-4", children: VOCABULARY.map((item, idx) => {
        const isOpen = openIndex === idx;
        const Icon2 = item.icon;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? "border-blue-300 shadow-md ring-4 ring-blue-50" : "border-slate-200 hover:border-blue-200 hover:shadow-sm cursor-pointer"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className: "p-4 flex items-center justify-between",
              onClick: () => setOpenIndex(isOpen ? null : idx),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 flex-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-xl ${isOpen ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-lg text-slate-900", children: item.de }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-500 text-sm font-mono mt-1", children: item.tr }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-slate-600 mt-1", children: item.ru })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.de }),
                  isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "text-slate-400" })
                ] })
              ]
            }
          ),
          isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50 p-4 border-t border-slate-100 space-y-4", children: item.examples.map((ex, eIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pl-4 border-l-2 border-blue-300", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium", children: ex.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: ex.de, className: "shrink-0 scale-90" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-2", children: ex.ru })
          ] }, eIdx)) })
        ] }, idx);
      }) })
    ] });
  };
  var ReadingSection = () => {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const fullText = READING_TEXT.map((p) => p.paragraph.map((s) => s.de).join(" ")).join("\n\n");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-slate-100 mb-6 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-slate-800 flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-purple-500" }),
            " Аутентичное чтение"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Отрывок из статьи (стиль B2-C1). Нажмите на предложение для перевода." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: fullText, className: "bg-purple-100 text-purple-600 hover:bg-purple-200 w-12 h-12 flex items-center justify-center" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-500 mt-1 font-medium", children: "Весь текст" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-900 mb-6 font-serif", children: "Das Ende der Flanierkultur? E-Commerce und die Krise der Innenstädte" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-800 font-serif", children: READING_TEXT.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para.paragraph.map((sentence, sIdx) => {
          const id = `${pIdx}-${sIdx}`;
          const isActive = activeSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setActiveSentence(isActive ? null : id),
              className: `cursor-pointer transition-colors duration-200 ${isActive ? "bg-purple-100 text-purple-900 rounded-md py-1 px-1" : "hover:bg-slate-100 rounded-md py-1 px-1"}`,
              children: [
                sentence.de,
                " "
              ]
            },
            id
          );
        }) }, pIdx)) }),
        activeSentence && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 p-4 bg-purple-50 border-l-4 border-purple-500 rounded-r-xl animate-in slide-in-from-top-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-purple-800 mb-1", children: "Перевод:" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700", children: (() => {
              const [pIdx, sIdx] = activeSentence.split("-");
              return READING_TEXT[pIdx].paragraph[sIdx].ru;
            })() })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            AudioButton,
            {
              text: (() => {
                const [pIdx, sIdx] = activeSentence.split("-");
                return READING_TEXT[pIdx].paragraph[sIdx].de;
              })(),
              className: "scale-90"
            }
          )
        ] }) })
      ] })
    ] });
  };
  var DialogsSection = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-slate-100 mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-slate-800 flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "text-emerald-500" }),
          " Аудио-Диалоги"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Практика разговорной речи на разные темы и уровни." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-6 overflow-x-auto pb-2", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(idx),
          className: `px-6 py-3 rounded-2xl whitespace-nowrap font-medium transition-all ${activeTab === idx ? "bg-emerald-500 text-white shadow-md" : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"}`,
          children: [
            d.level,
            ": ",
            d.title
          ]
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-6 shadow-sm border border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 pb-4 border-b border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800", children: DIALOGS[activeTab].title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: DIALOGS[activeTab].desc })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[activeTab].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4 group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0", children: line.speaker[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-slate-50 p-4 rounded-2xl rounded-tl-none border border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-slate-700", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: line.de, className: "scale-90 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium text-lg mb-2", children: line.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm", children: line.ru })
          ] })
        ] }, idx)) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selected, setSelected] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelected(idx);
      setShowResult(true);
      if (idx === QUIZ[currentQ].correct) setScore(score + 1);
    };
    const nextQuestion = () => {
      setSelected(null);
      setShowResult(false);
      setCurrentQ(currentQ + 1);
    };
    const reset = () => {
      setCurrentQ(0);
      setSelected(null);
      setShowResult(false);
      setScore(0);
    };
    if (currentQ >= QUIZ.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-10 text-center border border-slate-200 animate-in zoom-in-95", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-20 h-20 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 40 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-4", children: "Тест завершен!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-amber-600", children: score }),
          " из ",
          QUIZ.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: reset, className: "bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-medium transition-colors", children: "Пройти заново" })
      ] });
    }
    const q = QUIZ[currentQ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-slate-100 mb-6 flex justify-between items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-slate-800 flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "text-amber-500" }),
            " Проверка знаний"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-600", children: [
            "Вопрос ",
            currentQ + 1,
            " из ",
            QUIZ.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-16 h-16 rounded-full border-4 border-amber-100 flex items-center justify-center relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-amber-600", children: currentQ + 1 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "absolute top-0 left-0 w-full h-full -rotate-90", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "32", cy: "32", r: "30", stroke: "currentColor", strokeWidth: "4", fill: "none", className: "text-amber-500", strokeDasharray: "188", strokeDashoffset: 188 - 188 * (currentQ + 1) / QUIZ.length, style: { transition: "stroke-dashoffset 0.5s ease" } }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-medium text-slate-800 mb-8", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 mb-8", children: q.options.map((opt, idx) => {
          let btnClass = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";
          if (showResult) {
            if (idx === q.correct) btnClass = "bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-200";
            else if (idx === selected) btnClass = "bg-rose-50 border-rose-500 text-rose-800";
            else btnClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
          } else if (selected === idx) {
            btnClass = "bg-amber-50 border-amber-500 text-amber-800";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: showResult,
              className: `w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 ${btnClass}`,
              children: opt
            },
            idx
          );
        }) }),
        showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 p-5 bg-slate-50 rounded-2xl border border-slate-200 animate-in fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-slate-800 mb-2", children: "Объяснение:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: q.explanation })
        ] }),
        showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: nextQuestion,
            className: "bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-medium transition-colors flex items-center gap-2",
            children: [
              "Следующий вопрос ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "-rotate-90" })
            ]
          }
        ) })
      ] })
    ] });
  };
  var ChatSection = () => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(CHAT_PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages, isLoading]);
    (0, import_react4.useEffect)(() => {
      setMessages([
        { role: "model", text: `Guten Tag! Ich bin ${activePersona.name}. Worüber ${activePersona.id === "lukas" ? "möchtest du" : "möchten Sie"} sprechen?`, isWelcome: true }
      ]);
    }, [activePersona]);
    const handleSend = async () => {
      if (!input.trim() || isLoading) return;
      const userMsg = input;
      setInput("");
      const newMessages = [...messages, { role: "user", text: userMsg }];
      setMessages(newMessages);
      setIsLoading(true);
      const apiMessages = newMessages.filter((m) => !m.isWelcome);
      const botResponseText = await chatWithGemini(apiMessages, activePersona.prompt);
      setMessages((prev) => [...prev, { role: "model", text: botResponseText }]);
      setIsLoading(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col h-[800px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-semibold text-slate-800 flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "text-indigo-500" }),
            " Практика диалога"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600", children: "Говорите по-немецки о покупках. Реплики собеседника написаны заранее: отвечайте вслух или письменно." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2", children: CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActivePersona(p),
            className: `px-4 py-2 rounded-xl flex items-center gap-2 transition-all ${activePersona.id === p.id ? "bg-indigo-500 text-white shadow-md" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xl", children: p.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium hidden md:inline", children: p.name })
            ]
          },
          p.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 flex flex-col overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-slate-50 p-4 border-b border-slate-100 flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-4xl bg-white p-2 rounded-2xl shadow-sm border border-slate-100", children: activePersona.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500", children: activePersona.role })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 p-6 overflow-y-auto space-y-6  bg-slate-50/50", children: [
          messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.role === "user" ? "justify-end" : "justify-start"} group`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] rounded-2xl p-4 flex gap-3 shadow-sm ${msg.role === "user" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-white border border-slate-200 text-slate-800 rounded-tl-sm"}`, children: [
            msg.role === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: msg.text, className: "shrink-0 mt-1 scale-90 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "leading-relaxed whitespace-pre-wrap", children: msg.text })
          ] }) }, idx)),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 flex gap-2 items-center shadow-sm text-slate-500", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }),
            " набирает сообщение..."
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50 transition-all", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              value: input,
              onChange: (e) => setInput(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleSend(),
              placeholder: `Ответьте ${activePersona.name} на немецком...`,
              className: "flex-1 bg-transparent px-4 py-2 outline-none text-slate-800 placeholder-slate-400",
              disabled: isLoading
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: handleSend,
              disabled: !input.trim() || isLoading,
              className: "bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-300 text-white p-3 rounded-xl transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20 })
            }
          )
        ] }) })
      ] })
    ] });
  };
  function App() {
    const [activeNav, setActiveNav] = (0, import_react4.useState)("vocab");
    const [heroImgUrl, setHeroImgUrl] = (0, import_react4.useState)(null);
    const [isImgLoading, setIsImgLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const loadHeroImage = async () => {
        const prompt = "Pixar style surrealism, a split scene. On the left side, a cozy, glowing traditional brick-and-mortar bookstore in a small town with warm lights. On the right side, a futuristic, glowing digital smartphone with flying shopping boxes coming out of it. Highly detailed, soft aesthetic lighting, clean Microsoft Fluent design colors, blue and purple hues.";
        const url = await generateImage(prompt);
        if (url) setHeroImgUrl(url);
        setIsImgLoading(false);
      };
      loadHeroImage();
    }, []);
    const navItems = [
      { id: "vocab", label: "Словарь", icon: BookOpen, color: "text-blue-500", bg: "bg-blue-500" },
      { id: "reading", label: "Чтение", icon: BookOpen, color: "text-purple-500", bg: "bg-purple-500" },
      { id: "dialogs", label: "Диалоги", icon: MessageSquare, color: "text-emerald-500", bg: "bg-emerald-500" },
      { id: "quiz", label: "Тест", icon: CircleQuestionMark, color: "text-amber-500", bg: "bg-amber-500" },
      { id: "chat", label: "Практика диалога", icon: User, color: "text-indigo-500", bg: "bg-indigo-500" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-slate-900", children: [
        isImgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 flex items-center justify-center bg-slate-800", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin text-white/50", size: 40 }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center transition-opacity duration-1000",
            style: { backgroundImage: `url(${heroImgUrl || "img/c084e5fdfa.webp"})`, opacity: 0.6 }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-4 max-w-4xl mx-auto animate-in slide-in-from-bottom-8 duration-1000", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white/90 text-sm font-medium mb-6", children: "B2-C1 Немецкий Язык" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg", children: [
            "Online-Shopping vs. ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden md:block" }),
            " Stationärer Einzelhandel"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-200 md:text-xl font-medium drop-shadow-md", children: "Удобство доставки против вымирания малого бизнеса" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 pb-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 backdrop-blur-xl p-2 rounded-2xl shadow-lg border border-white/50 flex overflow-x-auto gap-2 mb-10 mx-auto w-fit max-w-full", children: navItems.map((item) => {
          const Icon2 = item.icon;
          const isActive = activeNav === item.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveNav(item.id),
              className: `flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 whitespace-nowrap font-medium ${isActive ? `${item.bg} text-white shadow-md` : `text-slate-600 hover:bg-slate-100 ${item.color.replace("text-", "hover:text-")}`}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
                item.label
              ]
            },
            item.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[500px]", children: [
          activeNav === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
          activeNav === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
          activeNav === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
          activeNav === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeNav === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "bg-white border-t border-slate-200 py-8 text-center text-slate-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "flex items-center justify-center gap-2", children: [
        "Сделано 2026 Stellas Language",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" })
      ] }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
