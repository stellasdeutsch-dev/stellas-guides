/* cafe-and-restaurant */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/book-open.mjs
  var __iconData2 = {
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
  __iconData2.node;
  var BookOpen = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData3 = {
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
  __iconData3.node;
  var Bot = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/coffee.mjs
  var __iconData6 = {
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
  __iconData6.node;
  var Coffee = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/image.mjs
  var __iconData7 = {
    name: "image",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
      ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
      ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
    ]
  };
  __iconData7.node;
  var Image = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var MessageSquare = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/quote.mjs
  var __iconData11 = {
    name: "quote",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
          key: "rib7q0"
        }
      ],
      [
        "path",
        {
          d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
          key: "1ymkrd"
        }
      ]
    ]
  };
  __iconData11.node;
  var Quote = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/utensils.mjs
  var __iconData16 = {
    name: "utensils",
    size: 24,
    node: [
      ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
      ["path", { d: "M7 2v20", key: "1473qp" }],
      ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7", key: "1kxujs" }]
    ],
    aliases: ["fork-knife"]
  };
  __iconData16.node;
  var Utensils = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Volume2 = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wine.mjs
  var __iconData18 = {
    name: "wine",
    size: 24,
    node: [
      ["path", { d: "M8 22h8", key: "rmew8v" }],
      ["path", { d: "M7 10h10", key: "1101jm" }],
      ["path", { d: "M12 15v7", key: "t2xh3l" }],
      [
        "path",
        { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5", key: "yyk1i3" }
      ]
    ]
  };
  __iconData18.node;
  var Wine = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
  var __iconData19 = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  __iconData19.node;
  var X = createLucideIcon(__iconData19);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var fetchWithRetry = async (url, options, maxRetries = 3) => {
    let retries = 0;
    while (retries < maxRetries) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          if (response.status === 429) {
            throw new Error("Rate limited");
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response;
      } catch (error) {
        retries++;
        if (retries === maxRetries) throw error;
        const delay = Math.pow(2, retries) * 1e3 + Math.random() * 1e3;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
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
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const byteRate = sampleRate * numChannels * 2;
    const blockAlign = numChannels * 2;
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
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, "data");
    view.setUint32(40, pcmData.byteLength, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var vocabGroups = [
    {
      id: "place",
      title: "Place and people",
      icon: Store,
      items: [
        { de: "der Tisch", ru: "table", tr: "TISH", emoji: "🪑" },
        { de: "der Stuhl", ru: "chair", tr: "SHTOOL", emoji: "🪑" },
        { de: "die Speisekarte", ru: "menu", tr: "SHPY-zuh-kar-tuh", emoji: "📖" },
        { de: "der Kellner", ru: "waiter", tr: "KEL-nah", emoji: "🤵‍♂️" },
        { de: "die Kellnerin", ru: "waitress", tr: "KEL-nuh-rin", emoji: "🤵‍♀️" },
        { de: "die Rechnung", ru: "check", tr: "REKH-noong", emoji: "🧾" },
        { de: "das Trinkgeld", ru: "tip", tr: "TRINK-gelt", emoji: "🪙" }
      ]
    },
    {
      id: "meals",
      title: "Dishes",
      icon: Utensils,
      items: [
        { de: "das Frühstück", ru: "breakfast", tr: "FRÜ-shtük", emoji: "🥐" },
        { de: "das Mittagessen", ru: "lunch", tr: "MI-tahk-es-sen", emoji: "🍲" },
        { de: "das Abendessen", ru: "dinner", tr: "AH-bent-es-sen", emoji: "🍝" },
        { de: "die Vorspeise", ru: "appetizer", tr: "FOR-shpy-zuh", emoji: "🥗" },
        { de: "das Hauptgericht", ru: "main course", tr: "HOWPT-guh-rikht", emoji: "🥩" },
        { de: "das Dessert", ru: "dessert", tr: "deh-SAIR", emoji: "🍰" },
        { de: "die Suppe", ru: "soup", tr: "ZOO-puh", emoji: "🥣" },
        { de: "der Salat", ru: "salad", tr: "zah-LAHT", emoji: "🥗" }
      ]
    },
    {
      id: "food",
      title: "Food",
      icon: ShoppingBag,
      items: [
        { de: "das Fleisch", ru: "meat", tr: "FLYSH", emoji: "🥩" },
        { de: "das Hähnchen", ru: "chicken", tr: "HAYN-khyen", emoji: "🍗" },
        { de: "der Fisch", ru: "fish", tr: "FISH", emoji: "🐟" },
        { de: "das Gemüse", ru: "vegetables", tr: "guh-MÜ-zuh", emoji: "🥦" },
        { de: "das Brot", ru: "bread", tr: "BROHT", emoji: "🍞" },
        { de: "die Butter", ru: "butter", tr: "BOO-tah", emoji: "🧈" },
        { de: "der Käse", ru: "cheese", tr: "KAY-zuh", emoji: "🧀" },
        { de: "das Ei", ru: "egg", tr: "EYE", emoji: "🥚" }
      ]
    },
    {
      id: "drinks",
      title: "Drinks",
      icon: Coffee,
      items: [
        { de: "das Wasser", ru: "water", tr: "VAHS-ah", emoji: "💧" },
        { de: "der Kaffee", ru: "coffee", tr: "KAH-fay", emoji: "☕" },
        { de: "der Tee", ru: "tea", tr: "TAY", emoji: "🫖" },
        { de: "der Saft", ru: "juice", tr: "ZAHFT", emoji: "🧃" },
        { de: "das Bier", ru: "beer", tr: "BEE-ah", emoji: "🍺" },
        { de: "der Wein", ru: "wine", tr: "VINE", emoji: "🍷" }
      ]
    },
    {
      id: "tableware",
      title: "Tableware",
      icon: Wine,
      items: [
        { de: "das Glas", ru: "glass", tr: "GLAHS", emoji: "🥛" },
        { de: "die Tasse", ru: "cup", tr: "TAHS-uh", emoji: "☕" },
        { de: "der Teller", ru: "plate", tr: "TEL-ah", emoji: "🍽️" },
        { de: "die Gabel", ru: "fork", tr: "GAH-bel", emoji: "🍴" },
        { de: "das Messer", ru: "knife", tr: "MES-ah", emoji: "🔪" },
        { de: "der Löffel", ru: "spoon", tr: "LÖF-el", emoji: "🥄" }
      ]
    },
    {
      id: "adjectives",
      title: "Descriptions",
      icon: Star,
      items: [
        { de: "lecker", ru: "tasty", tr: "LEK-ah", emoji: "😋" },
        { de: "süß", ru: "sweet", tr: "ZÜS", emoji: "🍯" },
        { de: "salzig", ru: "salty", tr: "ZAHL-tsikh", emoji: "🧂" },
        { de: "scharf", ru: "spicy", tr: "SHARF", emoji: "🌶️" },
        { de: "warm", ru: "warm, hot", tr: "VARM", emoji: "🌡️" },
        { de: "kalt", ru: "cold", tr: "KAHLT", emoji: "❄️" }
      ]
    },
    {
      id: "verbs",
      title: "Actions",
      icon: Activity,
      items: [
        { de: "bestellen", ru: "to order", tr: "buh-SHTEL-en", emoji: "🙋‍♂️" },
        { de: "bezahlen", ru: "to pay", tr: "buh-TSAH-len", emoji: "💳" },
        { de: "essen", ru: "to eat", tr: "ES-sen", emoji: "🍽️" },
        { de: "trinken", ru: "to drink", tr: "TRING-ken", emoji: "🥤" }
      ]
    }
  ];
  var vocabPhrases = [
    { de: "Einen Tisch für zwei, bitte.", ru: "A table for two, please.", tr: "EYE-nen tish für TSVY, BI-tuh", emoji: "✌️" },
    { de: "Die Speisekarte, bitte.", ru: "The menu, please.", tr: "dee SHPY-zuh-kar-tuh, BI-tuh", emoji: "📖" },
    { de: "Was können Sie empfehlen?", ru: "What can you recommend?", tr: "vahs KÖ-nen zee em-PFAY-len?", emoji: "🤔" },
    { de: "Ich hätte gerne...", ru: "I'd like...", tr: "ikh HET-uh GAIR-nuh...", emoji: "💭" },
    { de: "Wir möchten bestellen.", ru: "We'd like to order.", tr: "veer MÖKH-ten buh-SHTEL-en", emoji: "🙋" },
    { de: "Noch ein Bier, bitte.", ru: "Another beer, please.", tr: "nokh eyen BEE-ah, BI-tuh", emoji: "🍺" },
    { de: "Guten Appetit!", ru: "Enjoy your meal!", tr: "GOO-ten ah-puh-TEET!", emoji: "😋" },
    { de: "Prost!", ru: "Cheers! (a toast)", tr: "PROHST!", emoji: "🥂" },
    { de: "Es schmeckt sehr gut.", ru: "It tastes very good.", tr: "es SHMEKT zair GOOT", emoji: "👍" },
    { de: "Die Rechnung, bitte.", ru: "The check, please.", tr: "dee REKH-noong, BI-tuh", emoji: "🧾" },
    { de: "Zusammen oder getrennt?", ru: "Together or separately? (when paying)", tr: "tsoo-ZAH-men OH-dah guh-TRENT?", emoji: "💳" },
    { de: "Stimmt so.", ru: "Keep the change.", tr: "SHTIMT zoh", emoji: "💵" },
    { de: "Entschuldigung, Herr Ober!", ru: "Excuse me, waiter!", tr: "ent-SHOOL-dee-goong, hair OH-bah!", emoji: "🤚" },
    { de: "Das habe ich nicht bestellt.", ru: "I didn't order that.", tr: "dahs HAH-buh ikh nikht buh-SHTELT", emoji: "🙅‍♂️" },
    { de: "Wo sind die Toiletten?", ru: "Where are the restrooms?", tr: "voh zint dee toh-ah-LET-en?", emoji: "🚻" }
  ];
  var storyParagraphs = [
    "Yesterday we decided to try a cozy new place downtown. I walked up to the friendly host and said confidently: <btn>Einen Tisch für zwei, bitte</btn>. We got a smile and a great table right by the big window. We made ourselves comfortable, and when the waiter came over, I said: <btn>Die Speisekarte, bitte</btn>.",
    "The choice of dishes was simply huge! My friend was a little lost and asked the waiter: <btn>Was können Sie empfehlen?</btn>. He was happy to suggest a local specialty. I nodded and said: <btn>Ich hätte gerne das Hauptgericht</btn>, and she decided not to overdo it and picked a light <btn>Salat</btn> and an interesting <btn>die Vorspeise</btn>.",
    "When the food came, it looked and smelled simply amazing! I tried my dish with great pleasure and praised the chef with my mouth full: <btn>Es schmeckt sehr gut</btn>. With dinner we also ordered <btn>zwei Glas Wein</btn> to celebrate getting together, and we happily clinked glasses and said: <btn>Prost!</btn>. For dessert we had a strong <btn>Kaffee</btn> and an unbelievably soft chocolate cake.",
    "The evening flew by, and when it was time to go home, I waved to our waiter and asked: <btn>Die Rechnung, bitte</btn>. He came over with the card reader and checked, very professionally: <btn>Zusammen oder getrennt?</btn>. I proudly said it was all on me, left a generous <btn>Trinkgeld</btn> for the excellent service and, picking up my jacket, added: <btn>Stimmt so</btn>."
  ];
  var dialogsData = [
    {
      level: "Basic",
      title: "Ordering coffee",
      lines: [
        { speaker: "Kellner", de: "Hallo! Was darf es sein?", ru: "Hello! What can I get you?" },
        { speaker: "Kunde", de: "Einen Kaffee und ein Stück Kuchen, bitte.", ru: "A coffee and a piece of cake, please." },
        { speaker: "Kellner", de: "Gerne. Kommt sofort!", ru: "Sure. Coming right up!" }
      ]
    },
    {
      level: "Medium",
      title: "Dinner at a restaurant",
      lines: [
        { speaker: "Kellnerin", de: "Guten Abend. Haben Sie schon gewählt?", ru: "Good evening. Have you decided yet?" },
        { speaker: "Kunde 1", de: "Ja, ich nehme die Tomatensuppe als Vorspeise und dann das Hähnchen mit Reis.", ru: "Yes, I'll have the tomato soup as an appetizer and then the chicken with rice." },
        { speaker: "Kunde 2", de: "Und für mich bitte nur einen großen Salat mit Fisch.", ru: "And for me just a large salad with fish, please." },
        { speaker: "Kellnerin", de: "Sehr gerne. Und was möchten Sie trinken?", ru: "Of course. And what would you like to drink?" },
        { speaker: "Kunde 1", de: "Zwei Wasser und ein Glas Rotwein, bitte.", ru: "Two waters and a glass of red wine, please." }
      ]
    },
    {
      level: "Advanced",
      title: "Fixing a problem with the order",
      lines: [
        { speaker: "Kunde", de: "Entschuldigung!", ru: "Excuse me!" },
        { speaker: "Kellner", de: "Ja, bitte? Ist alles in Ordnung?", ru: "Yes? Is everything all right?" },
        { speaker: "Kunde", de: "Leider nicht. Das habe ich nicht bestellt. Ich wollte das Rindersteak, aber das ist Schweinefleisch.", ru: "I'm afraid not. I didn't order this. I wanted the beef steak, but this is pork." },
        { speaker: "Kellner", de: "Oh, das tut mir sehr leid! Da ist wohl ein Fehler in der Küche passiert.", ru: "Oh, I'm so sorry! There must have been a mistake in the kitchen." },
        { speaker: "Kunde", de: "Und die Suppe ist leider auch schon kalt.", ru: "And I'm afraid the soup is cold too." },
        { speaker: "Kellner", de: "Ich nehme beides sofort zurück und bringe Ihnen das richtige Steak, natürlich heiß. Als Entschuldigung geht das Dessert auf Kosten des Hauses.", ru: "I'll take both back right away and bring you the right steak, hot, of course. As an apology, dessert is on the house." },
        { speaker: "Kunde", de: "Das ist sehr freundlich, danke.", ru: "That's very kind, thank you." }
      ]
    }
  ];
  var quizData = [
    {
      question: "What's the right way to ask the waiter for the check?",
      options: ["Die Karte, bitte.", "Die Rechnung, bitte.", "Das Geld, bitte."],
      correct: 1,
      explanation: "The right answer: 'Die Rechnung, bitte.' 'Die Rechnung' is the bill you pay. 'Die Karte' (or Speisekarte) is the menu you ask for at the start, and 'Geld' is simply money."
    },
    {
      question: "The waiter asks: 'Zusammen oder getrennt?'. What does he mean?",
      options: ["Are you paying by card or in cash?", "Are you paying together or separately?", "Should I wrap it up, or are you eating here?"],
      correct: 1,
      explanation: "The verb 'trennen' means to separate. In Germany, Austria and Switzerland it's very common to pay 'getrennt' (separately), so waiters always ask before they print the check."
    },
    {
      question: "What's the German word for a 'tip'?",
      options: ["Trinkgeld", "Speisegeld", "Extrageld"],
      correct: 0,
      explanation: "'Trinkgeld' literally means 'drinking money'. In German-speaking countries people usually leave about 5-10% of the bill if they liked the service."
    },
    {
      question: "You hand over a bill and want to say 'Keep the change'. Which phrase do you need?",
      options: ["Alles gut.", "Kein Rückgeld.", "Stimmt so."],
      correct: 2,
      explanation: "'Stimmt so' (literally 'that's right like this') is the standard and most natural way to let the waiter know the change is his tip."
    },
    {
      question: "You want to order a main course. Which word do you look for on the menu?",
      options: ["Vorspeise", "Hauptgericht", "Dessert"],
      correct: 1,
      explanation: "The word has two parts: 'Haupt' (main) and 'Gericht' (dish). 'Vorspeise' (vor - before, Speise - food) is the appetizer that comes before the main course."
    },
    {
      question: "Which verb do you use for 'to order food'?",
      options: ["bezahlen", "bestellen", "kochen"],
      correct: 1,
      explanation: "The verb 'bestellen' means 'to order'. 'Bezahlen' means to pay (the check at the end, for example), and 'kochen' means to cook (that's the chef's job in the kitchen)."
    }
  ];
  var Card = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `bg-white/80 backdrop-blur-xl border border-slate-100 shadow-xl shadow-slate-200/40 rounded-[32px] p-6 sm:p-8 ${className}`, children });
  var Button = ({ children, onClick, variant = "primary", className = "", disabled = false }) => {
    const baseStyle = "flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed";
    const variants = {
      primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200",
      secondary: "bg-white text-indigo-600 border-2 border-indigo-100 hover:border-indigo-200 hover:bg-indigo-50",
      ghost: "text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50"
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick, disabled, className: `${baseStyle} ${variants[variant]} ${className}`, children });
  };
  var useAudioTTS = () => {
    const [playingId, setPlayingId] = (0, import_react4.useState)(null);
    const playTTS = async (text, id) => {
      if (!API_KEY) {
        console.warn("API KEY is missing for TTS");
        return;
      }
      try {
        setPlayingId(id);
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } }
            }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const response = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        const part = result?.candidates?.[0]?.content?.parts?.[0];
        const audioData = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType;
        if (audioData && mimeType) {
          let sampleRate = 24e3;
          const match = mimeType.match(/rate=(\d+)/);
          if (match) sampleRate = parseInt(match[1], 10);
          const pcmData = base64ToArrayBuffer(audioData);
          const wavBlob = pcmToWav(pcmData, sampleRate);
          const audioUrl = URL.createObjectURL(wavBlob);
          const audio = new Audio(audioUrl);
          audio.onended = () => setPlayingId(null);
          audio.play();
        } else {
          setPlayingId(null);
        }
      } catch (error) {
        console.error("TTS Error:", error);
        setPlayingId(null);
      }
    };
    return { playTTS, playingId };
  };
  var VocabularySection = () => {
    const { playTTS, playingId } = useAudioTTS();
    const [filter, setFilter] = (0, import_react4.useState)("all");
    const getArticleStyles = (word) => {
      if (word.startsWith("der ")) return "bg-blue-50/80 border-blue-200 hover:border-blue-400";
      if (word.startsWith("die ")) return "bg-pink-50/80 border-pink-200 hover:border-pink-400";
      if (word.startsWith("das ")) return "bg-emerald-50/80 border-emerald-200 hover:border-emerald-400";
      return "bg-amber-50/80 border-amber-200 hover:border-amber-400";
    };
    const getArticleBadge = (word) => {
      if (word.startsWith("der ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-blue-600 font-bold mr-1", children: "der" });
      if (word.startsWith("die ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-pink-600 font-bold mr-1", children: "die" });
      if (word.startsWith("das ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-emerald-600 font-bold mr-1", children: "das" });
      return null;
    };
    const stripArticle = (word) => {
      return word.replace(/^(der |die |das )/, "");
    };
    const renderCard = (item, idx) => {
      const id = `vocab-${item.de}-${idx}`;
      const isPlaying = playingId === id;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `rounded-[32px] p-6 sm:p-8 border-2 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md ${getArticleStyles(item.de)}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-between items-start mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-4xl", children: item.emoji }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-2xl font-bold text-slate-800 mb-2", children: [
            getArticleBadge(item.de),
            stripArticle(item.de)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 font-medium text-sm mb-3", children: item.ru }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block bg-white/60 rounded-xl px-3 py-1.5 mb-6 backdrop-blur-sm border border-white/40 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-mono text-sm text-slate-700 tracking-wide", children: [
            "[",
            item.tr,
            "]"
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          Button,
          {
            variant: isPlaying ? "primary" : "secondary",
            className: "w-full mt-auto bg-white/80 hover:bg-white border-0 shadow-sm",
            onClick: () => playTTS(item.de, id),
            disabled: isPlaying,
            children: [
              isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" }),
              isPlaying ? "Playing..." : "Listen"
            ]
          }
        )
      ] }, idx);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center gap-4 mb-8", children: ["all", "words", "phrases"].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setFilter(f),
          className: `px-6 py-2 rounded-full font-medium transition-all ${filter === f ? "bg-indigo-600 text-white shadow-md" : "bg-white text-slate-500 hover:bg-slate-100"}`,
          children: f === "all" ? "All" : f === "words" ? "Words" : "Phrases"
        },
        f
      )) }),
      (filter === "all" || filter === "words") && vocabGroups.map((group, gIdx) => {
        const GroupIcon = group.icon;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 ml-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2.5 bg-indigo-100 text-indigo-600 rounded-2xl shadow-sm border border-indigo-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupIcon, { className: "w-6 h-6" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: group.title })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: group.items.map((item, idx) => renderCard(item, idx)) })
        ] }, gIdx);
      }),
      (filter === "all" || filter === "phrases") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 ml-2 mt-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2.5 bg-amber-100 text-amber-600 rounded-2xl shadow-sm border border-amber-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "w-6 h-6" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Useful phrases" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: vocabPhrases.map((item, idx) => renderCard(item, idx)) })
      ] })
    ] });
  };
  var StorySection = () => {
    const { playTTS, playingId } = useAudioTTS();
    const renderParagraph = (text, pIdx) => {
      const parts = text.split(/(<btn>.*?<\/btn>)/g);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg leading-relaxed text-slate-700 mb-6", children: parts.map((part, i) => {
        if (part.startsWith("<btn>")) {
          const germanText = part.replace(/<\/?btn>/g, "");
          const id = `story-${pIdx}-${i}`;
          const isPlaying = playingId === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => playTTS(germanText, id),
              className: `inline-flex items-center gap-1 px-3 py-1 mx-1 rounded-xl cursor-pointer font-medium transition-all border-b-2
                  ${isPlaying ? "bg-indigo-600 text-white border-indigo-700 shadow-md transform scale-105" : "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100 hover:border-indigo-300"}`,
              children: [
                isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }),
                germanText
              ]
            },
            i
          );
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, i);
      }) }, pIdx);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4 mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Sprachmix: A restaurant story" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Read the story and tap the German phrases to hear them." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50/50 rounded-3xl p-6 sm:p-10 border border-slate-100", children: storyParagraphs.map((p, idx) => renderParagraph(p, idx)) })
    ] });
  };
  var DialogsSection = () => {
    const { playTTS, playingId } = useAudioTTS();
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-4 justify-center", children: dialogsData.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex flex-col items-center
              ${activeDialog === idx ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105" : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs opacity-80 uppercase tracking-wider mb-1", children: d.level }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d.title })
          ]
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: dialogsData[activeDialog].lines.map((line, idx) => {
        const isCustomer = line.speaker.includes("Kunde");
        const id = `dialog-${activeDialog}-${idx}`;
        const isPlaying = playingId === id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isCustomer ? "items-end" : "items-start"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-400 font-medium mb-1 px-2 uppercase tracking-wide", children: line.speaker }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "div",
            {
              onClick: () => playTTS(line.de, id),
              className: `relative max-w-[85%] sm:max-w-[70%] p-4 rounded-3xl cursor-pointer transition-all hover:shadow-md
                    ${isCustomer ? "bg-indigo-600 text-white rounded-tr-sm hover:bg-indigo-700" : "bg-slate-100 text-slate-800 rounded-tl-sm hover:bg-slate-200"}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium mb-2", children: line.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm ${isCustomer ? "text-indigo-200" : "text-slate-500"}`, children: line.ru })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-1 flex-shrink-0 ${isPlaying ? "opacity-100" : "opacity-40"}`, children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" }) })
              ] })
            }
          )
        ] }, idx);
      }) }) })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedAns, setSelectedAns] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const q = quizData[currentQ];
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelectedAns(idx);
      setShowResult(true);
      if (idx === q.correct) setScore(score + 1);
    };
    const handleNext = () => {
      setSelectedAns(null);
      setShowResult(false);
      setCurrentQ(currentQ + 1);
    };
    const reset = () => {
      setCurrentQ(0);
      setScore(0);
      setSelectedAns(null);
      setShowResult(false);
    };
    if (currentQ >= quizData.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "max-w-2xl mx-auto text-center py-16 animate-in zoom-in-95 duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-12 h-12" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { className: "text-indigo-600", children: score }),
          " of ",
          quizData.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { onClick: reset, className: "mx-auto", children: "Try again" })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm font-bold text-indigo-500 bg-indigo-50 px-4 py-2 rounded-full uppercase tracking-wider", children: [
          "Question ",
          currentQ + 1,
          " / ",
          quizData.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-sm text-slate-400 font-medium", children: [
          "Score: ",
          score
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-8 leading-snug", children: q.question }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 mb-8", children: q.options.map((opt, idx) => {
        let btnClass = "w-full text-left p-5 rounded-2xl border-2 transition-all text-lg font-medium ";
        if (!showResult) {
          btnClass += "border-slate-100 bg-slate-50 hover:border-indigo-300 hover:bg-white text-slate-700";
        } else {
          if (idx === q.correct) {
            btnClass += "border-green-500 bg-green-50 text-green-700";
          } else if (idx === selectedAns) {
            btnClass += "border-red-500 bg-red-50 text-red-700";
          } else {
            btnClass += "border-slate-100 bg-slate-50 opacity-50 text-slate-400";
          }
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handleSelect(idx), disabled: showResult, className: btnClass, children: opt }, idx);
      }) }),
      showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-top-4 duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-6 rounded-3xl mb-8 ${selectedAns === q.correct ? "bg-green-50" : "bg-amber-50"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 text-lg leading-relaxed", children: q.explanation }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { onClick: handleNext, className: "w-full sm:w-auto", children: [
          currentQ < quizData.length - 1 ? "Next question" : "Finish the quiz",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
        ] })
      ] })
    ] });
  };
  var ChatSection = () => {
    const [messages, setMessages] = (0, import_react4.useState)([
      { role: "model", text: "Guten Tag! Willkommen in unserem Restaurant. Haben Sie schon gewählt oder möchten Sie die Speisekarte sehen? (Hello! Welcome to our restaurant. Have you decided yet, or would you like to see the menu?)" }
    ]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const endRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => endRef.current?.scrollIntoView({ behavior: "smooth" });
    (0, import_react4.useEffect)(() => scrollToBottom(), [messages]);
    const sendMessage = async () => {
      if (!input.trim() || isLoading) return;
      if (!API_KEY) {
        alert("The chat needs an API_KEY to work.");
        return;
      }
      const userText = input;
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userText }]);
      setIsLoading(true);
      try {
        const history = messages.map((m) => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
        history.push({ role: "user", parts: [{ text: userText }] });
        const payload = {
          contents: history,
          systemInstruction: {
            parts: [{ text: "You are a friendly waiter in a German restaurant. The user is your guest. Your task is to help them practice ordering food in German. Answer in German (level A2-B1). If the user writes in English or makes mistakes, gently translate into German or give short hints in English in parentheses. Keep up a natural conversation from the greeting to paying the check." }]
          }
        };
        const res = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        const modelText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (modelText) {
          setMessages((prev) => [...prev, { role: "model", text: modelText }]);
        }
      } catch (error) {
        console.error("Chat Error", error);
        setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, ich habe Sie nicht verstanden. (Sorry, there was a problem with the connection)." }]);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { className: "max-w-4xl mx-auto h-[600px] flex flex-col p-0 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-indigo-600 text-white p-6 flex items-center gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 bg-white/20 rounded-full flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-xl font-bold", children: "Waiter" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-indigo-200 text-sm", children: "Practice a restaurant conversation" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50", children: [
        messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${m.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `max-w-[80%] rounded-3xl p-4 shadow-sm ${m.role === "user" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-white text-slate-800 border border-slate-100 rounded-tl-sm"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "whitespace-pre-wrap leading-relaxed", children: m.text }) }) }, i)),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 rounded-3xl rounded-tl-sm p-4 flex gap-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-indigo-400 rounded-full animate-bounce" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-indigo-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-indigo-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && sendMessage(),
            placeholder: "Schreiben Sie etwas... (Write something...)",
            className: "flex-1 bg-slate-50 border border-slate-200 rounded-full px-6 py-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-slate-700"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: sendMessage,
            disabled: isLoading || !input.trim(),
            className: "absolute right-2 top-2 bottom-2 aspect-square bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 disabled:bg-slate-300 transition-colors",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5" })
          }
        )
      ] }) })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, import_react4.useState)(false);
    const [heroImgUrl, setHeroImgUrl] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      const fetchHeroImage = async () => {
        if (!API_KEY) return;
        try {
          const payload = {
            instances: { prompt: "A cozy, magical cafe interior in a beautiful european city, warm lighting, delicious food on tables, Pixar 3D animation style, highly detailed, inviting atmosphere" },
            parameters: { sampleCount: 1 }
          };
          const res = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImgUrl(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (e) {
          console.error("Image Gen Error", e);
        }
      };
      fetchHeroImage();
    }, []);
    const tabs = [
      { id: "vocab", label: "Vocabulary", icon: BookOpen },
      { id: "story", label: "Story", icon: Coffee },
      { id: "dialogs", label: "Dialogues", icon: MessageSquare },
      { id: "quiz", label: "Quiz", icon: CircleCheckBig },
      { id: "chat", label: "Chat practice", icon: Bot }
    ];
    const handleTabChange = (id) => {
      setActiveTab(id);
      setIsMobileMenuOpen(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center h-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center rotate-3 shadow-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { className: "w-6 h-6 text-white" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "text-2xl font-black tracking-tight text-slate-800", children: [
            "Stellas ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-600", children: "Deutsch" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:flex space-x-1 bg-slate-100/50 p-1 rounded-full border border-slate-200/50", children: tabs.map((tab) => {
          const Icon2 = tab.icon;
          const isActive = activeTab === tab.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleTabChange(tab.id),
              className: `flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300
                      ${isActive ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-4 h-4" }),
                tab.label
              ]
            },
            tab.id
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "md:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen), className: "p-2 text-slate-600", children: isMobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-6 h-6" }) }) })
      ] }) }) }),
      isMobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed inset-0 z-40 bg-white pt-24 px-4 md:hidden animate-in slide-in-from-top duration-300", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-2", children: tabs.map((tab) => {
        const Icon2 = tab.icon;
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleTabChange(tab.id),
            className: `flex items-center gap-4 p-4 rounded-3xl text-lg font-medium transition-all
                      ${isActive ? "bg-indigo-50 text-indigo-600" : "text-slate-600"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${isActive ? "bg-indigo-100" : "bg-slate-100"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-6 h-6" }) }),
              tab.label
            ]
          },
          tab.id
        );
      }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl sm:text-5xl font-black mb-4 tracking-tight", children: [
              "Vocabulary: ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600", children: "Café and restaurant" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-500 max-w-2xl mx-auto", children: "Learn the basic words and phrases. Tap the cards to hear how they sound." })
          ] }),
          activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl sm:text-5xl font-black mb-4 tracking-tight", children: "Sprachmix" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-500 max-w-2xl mx-auto", children: "Learn by intuition. Read the story in English and listen to the key phrases in German." })
          ] }),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl sm:text-5xl font-black mb-4 tracking-tight", children: [
              "Real-life ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-600", children: "Dialogues" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-500 max-w-2xl mx-auto", children: "Practice real situations, from ordering coffee to sending back the wrong dish." })
          ] }),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl sm:text-5xl font-black mb-4 tracking-tight", children: [
              "Test ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-600", children: "yourself" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-500 max-w-2xl mx-auto", children: "A short quiz on context and grammar, with detailed explanations." })
          ] }),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl sm:text-5xl font-black mb-4 tracking-tight", children: [
              "Restaurant ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-indigo-600", children: "Practice" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg text-slate-500 max-w-2xl mx-auto", children: "Chat with the waiter in German. The replies are written in advance: say your part out loud or type it." })
          ] })
        ] }),
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-16 rounded-[40px] overflow-hidden shadow-2xl shadow-indigo-900/10 relative w-full max-w-5xl mx-auto aspect-[21/9] bg-slate-200 animate-in fade-in zoom-in-95 duration-1000", children: [
          heroImgUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImgUrl, alt: "Cafe Atmosphere", className: "w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-slate-400 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-12 h-12 animate-pulse" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-medium", children: "Loading…" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
          activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorySection, {}),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
