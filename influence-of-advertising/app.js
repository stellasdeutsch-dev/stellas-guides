/* influence-of-advertising */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData4 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData4.node;
  var ChevronDown = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
  var __iconData5 = {
    name: "chevron-up",
    size: 24,
    node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
  };
  __iconData5.node;
  var ChevronUp = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.mjs
  var __iconData7 = {
    name: "eye-off",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
          key: "sschsj"
        }
      ],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
      [
        "path",
        {
          d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
          key: "13bj9a"
        }
      ],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }]
    ]
  };
  __iconData7.node;
  var EyeOff = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData8 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData8.node;
  var LoaderCircle = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/megaphone.mjs
  var __iconData9 = {
    name: "megaphone",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
          key: "q8bfy3"
        }
      ],
      ["path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14", key: "1853fq" }],
      ["path", { d: "M8 6v8", key: "15ugcq" }]
    ]
  };
  __iconData9.node;
  var Megaphone = createLucideIcon(__iconData9);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData11 = {
    name: "scale",
    size: 24,
    node: [
      ["path", { d: "M12 3v18", key: "108xh3" }],
      ["path", { d: "m19 8 3 8a5 5 0 0 1-6 0zV7", key: "zcdpyk" }],
      ["path", { d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1", key: "1yorad" }],
      ["path", { d: "m5 8 3 8a5 5 0 0 1-6 0zV7", key: "eua70x" }],
      ["path", { d: "M7 21h10", key: "1b0cd5" }]
    ]
  };
  __iconData11.node;
  var Scale = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData12 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData12.node;
  var Search = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Send = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-exclamation-point.mjs
  var __iconData14 = {
    name: "shield-exclamation-point",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ],
      ["path", { d: "M12 8v4", key: "1got3b" }],
      ["path", { d: "M12 16h.01", key: "1drbdi" }]
    ],
    aliases: ["shield-alert"]
  };
  __iconData14.node;
  var ShieldExclamationPoint = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs
  var __iconData15 = {
    name: "shopping-cart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",
          key: "uebgi3"
        }
      ],
      [
        "path",
        {
          d: "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",
          key: "1j7c9p"
        }
      ],
      ["circle", { cx: "18", cy: "20", r: "2", key: "t9985n" }],
      ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
    ]
  };
  __iconData15.node;
  var ShoppingCart = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
  var __iconData16 = {
    name: "smartphone",
    size: 24,
    node: [
      ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
      ["path", { d: "M12 18h.01", key: "mhygvu" }]
    ]
  };
  __iconData16.node;
  var Smartphone = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-check-big.mjs
  var __iconData17 = {
    name: "square-check-big",
    size: 24,
    node: [
      [
        "path",
        { d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344", key: "2acyp4" }
      ],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-square"]
  };
  __iconData17.node;
  var SquareCheckBig = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-square.mjs
  var __iconData18 = {
    name: "square-square",
    size: 24,
    node: [
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
    ]
  };
  __iconData18.node;
  var SquareSquare = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData19 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData19.node;
  var Target = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData20 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData20.node;
  var TrendingUp = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user-check.mjs
  var __iconData21 = {
    name: "user-check",
    size: 24,
    node: [
      ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData21.node;
  var UserCheck = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var Volume2 = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData23 = {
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
  __iconData23.node;
  var Zap = createLucideIcon(__iconData23);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5, backoff = 1e3) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(`HTTP error! status: ${response.status}, message: ${JSON.stringify(errorData)}`);
        }
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await sleep(backoff * Math.pow(2, i));
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const blockAlign = numChannels * (bitsPerSample / 8);
    const byteRate = sampleRate * blockAlign;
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
    const pcmBytes = new Uint8Array(pcmData);
    new Uint8Array(buffer, 44).set(pcmBytes);
    return new Blob([buffer], { type: "audio/wav" });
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
  var generateText = async (prompt, systemInstruction) => {
    if (!API_KEY) throw new Error("API ключ не установлен");
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;
    const payload = {
      contents: prompt,
      systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : void 0
    };
    const data = await fetchWithRetry(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return data.candidates[0].content.parts[0].text;
  };
  var generateHeroImage = async () => {
    if (!API_KEY) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    const prompt = "Pixar style 3d illustration, soft cinematic lighting. A colorful surreal representation of targeted digital advertising, influencers and social media icons floating in a modern, slightly abstract space. Microsoft fluent design aesthetics, blue and purple tones, glassmorphism elements.";
    try {
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instances: [{ prompt }],
          parameters: { sampleCount: 1, aspectRatio: "16:9" }
        })
      }, 2);
      return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
    } catch (error) {
      console.error("Image generation failed:", error);
      return null;
    }
  };
  var generateAudio = async (text, voice = "Zephyr") => {
    if (!API_KEY) throw new Error("API ключ не установлен");
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
      },
      model: "gemini-2.5-flash-preview-tts"
    };
    const data = await fetchWithRetry(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const base64Audio = data.candidates[0].content.parts[0].inlineData.data;
    const pcmData = base64ToArrayBuffer(base64Audio);
    const wavBlob = pcmToWav(pcmData, 24e3);
    return URL.createObjectURL(wavBlob);
  };
  var VOCABULARY_DATA = {
    words: [
      { word: "zielgruppengerecht", tr: "[ˈt͡siːlɡʁʊpn̩ɡəˌʁɛçt]", icon: Target, translation: "ориентированный на целевую группу", examples: [{ de: "Die Kampagne wurde zielgruppengerecht auf Jugendliche zugeschnitten.", ru: "Кампания была адаптирована специально для подростков." }] },
      { word: "die Schleichwerbung", tr: "[ˈʃlaɪ̯çˌvɛʁbʊŋ]", icon: EyeOff, translation: "скрытая реклама (джинса)", examples: [{ de: "Viele Influencer stehen wegen mutmaßlicher Schleichwerbung in der Kritik.", ru: "Многие инфлюенсеры подвергаются критике из-за предполагаемой скрытой рекламы." }] },
      { word: "manipulativ", tr: "[manipulaˈtiːf]", icon: BrainCircuit, translation: "манипулятивный", examples: [{ de: "Werbung für ungesunde Lebensmittel nutzt oft manipulative Taktiken.", ru: "Реклама нездоровой пищи часто использует манипулятивные тактики." }] },
      { word: "das Konsumverhalten", tr: "[kɔnˈzuːmfɛɐ̯ˌhaltn̩]", icon: ShoppingCart, translation: "потребительское поведение", examples: [{ de: "Soziale Medien haben das Konsumverhalten der Generation Z drastisch verändert.", ru: "Социальные сети кардинально изменили потребительское поведение поколения Z." }] },
      { word: "die Reichweite", tr: "[ˈʁaɪ̯çˌvaɪ̯tə]", icon: TrendingUp, translation: "охват (аудитории)", examples: [{ de: "Unternehmen zahlen viel Geld für die enorme Reichweite bekannter YouTuber.", ru: "Компании платят большие деньги за огромный охват известных ютуберов." }] },
      { word: "die Glaubwürdigkeit", tr: "[ˈɡlaʊ̯pˌvʏʁdɪçkaɪ̯t]", icon: UserCheck, translation: "достоверность, надежность", examples: [{ de: "Die Glaubwürdigkeit eines Influencers ist sein wichtigstes Kapital.", ru: "Доверие аудитории к инфлюенсеру – его самый важный капитал." }] },
      { word: "die Regulierung", tr: "[ʁeɡuˈliːʁʊŋ]", icon: Scale, translation: "регулирование, контроль", examples: [{ de: "Experten fordern eine strengere Regulierung von personalisierter Werbung.", ru: "Эксперты требуют более строгого регулирования таргетированной рекламы." }] },
      { word: "das Werbeverbot", tr: "[ˈvɛʁbəfɛɐ̯ˌboːt]", icon: ShieldExclamationPoint, translation: "запрет на рекламу", examples: [{ de: "Ein Werbeverbot für Tabakwaren existiert bereits seit langem.", ru: "Запрет на рекламу табачных изделий существует уже давно." }] },
      { word: "minderjährig", tr: "[ˈmɪndɐˌjɛːʁɪç]", icon: UserCheck, translation: "несовершеннолетний", examples: [{ de: "Minderjährige sind besonders anfällig für subtile Marketingstrategien.", ru: "Несовершеннолетние особенно уязвимы к тонким маркетинговым стратегиям." }] },
      { word: "verleiten", tr: "[fɛɐ̯ˈlaɪ̯tn̩]", icon: Zap, translation: "склонять, соблазнять", examples: [{ de: "Bunte Verpackungen sollen Kinder zum Kauf ungesunder Snacks verleiten.", ru: "Яркие упаковки призваны склонить детей к покупке нездоровых снеков." }] },
      { word: "suggerieren", tr: "[zʊɡəˈʁiːʁən]", icon: MessageSquare, translation: "внушать, намекать", indicator: "verb", examples: [{ de: "Der Spot suggeriert, dass der Konsum des Getränks glücklich macht.", ru: "Ролик внушает, что употребление этого напитка делает человека счастливым." }] },
      { word: "umstritten", tr: "[ʊmˈʃtʁɪtn̩]", icon: CircleExclamationPoint, translation: "спорный, дискуссионный", examples: [{ de: "Das geplante Gesetz zum Schutz vor Junkfood-Werbung bleibt umstritten.", ru: "Запланированный закон о защите от рекламы джанк-фуда остается спорным." }] },
      { word: "die Markenbindung", tr: "[ˈmaʁkn̩ˌbɪndʊŋ]", icon: Target, translation: "привязанность к бренду", examples: [{ de: "Unternehmen versuchen schon früh, eine emotionale Markenbindung aufzubauen.", ru: "Компании стараются с раннего возраста выстроить эмоциональную привязанность к бренду." }] },
      { word: "der Algorithmus", tr: "[alɡoˈʁɪtmʊs]", icon: BrainCircuit, translation: "алгоритм", examples: [{ de: "Der Algorithmus analysiert Nutzerdaten, um passgenaue Werbung auszuspielen.", ru: "Алгоритм анализирует данные пользователей, чтобы показывать релевантную рекламу." }] },
      { word: "das Product-Placement", tr: "[ˈpʁɔdakt ˈplɛɪ̯smənt]", icon: Search, translation: "продакт-плейсмент", examples: [{ de: "Geschicktes Product-Placement in Filmen wird oft gar nicht als Werbung wahrgenommen.", ru: "Умелый продакт-плейсмент в фильмах часто вообще не воспринимается как реклама." }] },
      { word: "die Altersfreigabe", tr: "[ˈaltɐsfʁaɪ̯ˌɡaːbə]", icon: ShieldExclamationPoint, translation: "возрастное ограничение", examples: [{ de: "Für Werbespots zu bestimmten Produkten wird eine Altersfreigabe diskutiert.", ru: "Обсуждается введение возрастных ограничений для рекламных роликов определенных товаров." }] },
      { word: "die Kaufentscheidung", tr: "[ˈkaʊ̯fʔɛntˌʃaɪ̯dʊŋ]", icon: ShoppingCart, translation: "решение о покупке", examples: [{ de: "Influencer haben einen maßgeblichen Einfluss auf die Kaufentscheidung ihrer Follower.", ru: "Инфлюенсеры оказывают значительное влияние на решение о покупке своих подписчиков." }] },
      { word: "die Werbestrategie", tr: "[ˈvɛʁbəʃtʁateˌɡiː]", icon: Target, translation: "рекламная стратегия", examples: [{ de: "Die neue Werbestrategie zielt darauf ab, ein jüngeres Publikum anzusprechen.", ru: "Новая рекламная стратегия нацелена на привлечение более молодой аудитории." }] },
      { word: "die Zielgruppe", tr: "[ˈt͡siːlˌɡʁʊpə]", icon: Target, translation: "целевая аудитория", examples: [{ de: "Werbung verfehlt ihre Wirkung, wenn sie nicht auf die richtige Zielgruppe abgestimmt ist.", ru: "Реклама не достигает цели, если она не адаптирована под правильную целевую аудиторию." }] },
      { word: "die Werbebotschaft", tr: "[ˈvɛʁbəˌboːtʃaft]", icon: Megaphone, translation: "рекламное сообщение (посыл)", examples: [{ de: "Die Werbebotschaft muss klar, prägnant und einprägsam sein.", ru: "Рекламный посыл должен быть ясным, кратким и запоминающимся." }] }
    ],
    phrases: [
      { phrase: "einen starken Einfluss ausüben auf (+ Akk)", tr: "...", icon: Zap, translation: "оказывать сильное влияние на", examples: [{ de: "Influencer üben einen starken Einfluss auf die Meinungsbildung aus.", ru: "Инфлюенсеры оказывают сильное влияние на формирование мнения." }] },
      { phrase: "zum Kauf verführen", tr: "...", icon: ShoppingCart, translation: "соблазнять на покупку", examples: [{ de: "Aggressive Rabattaktionen sollen Kunden zum Kauf verführen.", ru: "Агрессивные скидочные акции призваны соблазнить клиентов на покупку." }] },
      { phrase: "rechtliche Rahmenbedingungen schaffen", tr: "...", icon: Scale, translation: "создать правовые рамки/условия", examples: [{ de: "Der Staat muss rechtliche Rahmenbedingungen schaffen, um Verbraucher zu schützen.", ru: "Государство должно создать правовые рамки для защиты потребителей." }] },
      { phrase: "in die Irre führen", tr: "...", icon: EyeOff, translation: "вводить в заблуждение", examples: [{ de: "Falsche gesundheitsbezogene Angaben auf Lebensmitteln führen Verbraucher in die Irre.", ru: "Ложные заявления о пользе для здоровья на продуктах питания вводят потребителей в заблуждение." }] },
      { phrase: "sich einer Sache bewusst sein", tr: "...", icon: BrainCircuit, translation: "осознавать что-либо", examples: [{ de: "Viele Nutzer sind sich nicht bewusst, wie viele Daten sie preisgeben.", ru: "Многие пользователи не осознают, как много данных они раскрывают." }] },
      { phrase: "die Grenzen verschwimmen lassen", tr: "...", icon: CircleExclamationPoint, translation: "размывать границы", examples: [{ de: "Native Advertising lässt die Grenzen zwischen redaktionellem Inhalt und Werbung verschwimmen.", ru: "Нативная реклама размывает границы между редакционным контентом и рекламой." }] },
      { phrase: "eine Debatte entfachen", tr: "...", icon: MessageSquare, translation: "разжечь дебаты/дискуссию", examples: [{ de: "Der Gesetzesentwurf hat eine hitzige Debatte entfacht.", ru: "Законопроект разжег жаркие дебаты." }] },
      { phrase: "Kritik üben an (+ Dat)", tr: "...", icon: CircleExclamationPoint, translation: "критиковать что-либо", examples: [{ de: "Verbraucherschützer üben scharfe Kritik an der Marketingpraxis des Unternehmens.", ru: "Защитники прав потребителей подвергают резкой критике маркетинговую практику компании." }] },
      { phrase: "Maßnahmen ergreifen", tr: "...", icon: ShieldExclamationPoint, translation: "принимать меры", examples: [{ de: "Die Regierung plant, strengere Maßnahmen gegen irreführende Werbung zu ergreifen.", ru: "Правительство планирует принять более строгие меры против вводящей в заблуждение рекламы." }] },
      { phrase: "ein Produkt anpreisen", tr: "...", icon: Megaphone, translation: "расхваливать/рекламировать продукт", examples: [{ de: "In dem Video preist sie ein neues Wundermittel gegen Akne an.", ru: "В этом видео она расхваливает новое чудо-средство от акне." }] },
      { phrase: "auf die Bedürfnisse zuschneiden", tr: "...", icon: Target, translation: "адаптировать под потребности", examples: [{ de: "Personalisierte Werbung wird exakt auf die individuellen Bedürfnisse zugeschnitten.", ru: "Таргетированная реклама точно адаптируется под индивидуальные потребности." }] },
      { phrase: "Verantwortung übernehmen", tr: "...", icon: UserCheck, translation: "брать на себя ответственность", examples: [{ de: "Unternehmen müssen mehr gesellschaftliche Verantwortung übernehmen.", ru: "Компании должны брать на себя больше социальной ответственности." }] },
      { phrase: "ein falsches Bild vermitteln", tr: "...", icon: EyeOff, translation: "создавать ложное представление", examples: [{ de: "Stark bearbeitete Fotos auf Instagram vermitteln ein falsches Bild von Realität.", ru: "Сильно отретушированные фото в Instagram создают ложное представление о реальности." }] },
      { phrase: "einer Regulierung unterliegen", tr: "...", icon: Scale, translation: "подлежать регулированию", examples: [{ de: "Werbung für Alkohol unterliegt strengen gesetzlichen Regulierungen.", ru: "Реклама алкоголя подлежит строгому законодательному регулированию." }] },
      { phrase: "in den sozialen Medien präsent sein", tr: "...", icon: Smartphone, translation: "присутствовать в соцсетях", examples: [{ de: "Heutzutage muss jede Marke in den sozialen Medien präsent sein, um wettbewerbsfähig zu bleiben.", ru: "Сегодня любой бренд должен присутствовать в соцсетях, чтобы оставаться конкурентоспособным." }] }
    ]
  };
  var READING_DATA = {
    title: "Der unsichtbare Einfluss: Wie Werbung und Influencer unser Konsumverhalten lenken",
    fullText: "Die Werbebranche hat in den letzten Jahren einen dramatischen Paradigmenwechsel vollzogen. Weg von plumpen Werbeplakaten und hin zu hochgradig personalisierten, datengetriebenen Strategien. Besonders brisant ist diese Entwicklung, wenn es um minderjährige Konsumenten geht. Die Diskussion um ein Werbeverbot für ungesunde Lebensmittel, sogenanntes Junkfood, das sich an Kinder richtet, gewinnt zunehmend an Fahrt. Befürworter argumentieren, dass die omnipräsente Vermarktung von stark zucker- und fetthaltigen Produkten maßgeblich zur steigenden Rate von Fettleibigkeit bei Kindern beiträgt. Sie fordern, dass der Staat schützend eingreifen und rechtliche Rahmenbedingungen schaffen muss, da die Eigenverantwortung der Industrie nachweislich versagt hat.\n\nErschwerend kommt hinzu, dass klassische Werbung zunehmend von Influencer-Marketing abgelöst wird. Influencer gelten als authentisch und nahbar; sie genießen ein immenses Vertrauen bei ihrer Zielgruppe. Genau diese Glaubwürdigkeit macht sie für Unternehmen so attraktiv. Wenn ein bewunderter YouTube-Star scheinbar beiläufig einen Energy-Drink in die Kamera hält, wird dies von jungen Followern oft nicht als Werbung, sondern als persönliche Empfehlung wahrgenommen. Die Grenzen zwischen redaktionellem Inhalt und bezahltem Product-Placement verschwimmen dabei zusehends.\n\nZwar gibt es Richtlinien zur Kennzeichnungspflicht von Werbung, doch in der Praxis erweist sich die Schleichwerbung in den sozialen Medien als schwer fassbares Phänomen. Die Algorithmen von Plattformen wie TikTok oder Instagram verstärken diesen Effekt, indem sie Nutzern präzise das ausspielen, was sie am längsten auf der Plattform hält. Dies führt zu einer Filterblase, in der sich manipulative Werbebotschaften ungestört entfalten können. Kritiker warnen davor, dass diese ständige Konfrontation mit idealisierten Lebensentwürfen und dem damit verknüpften Konsumzwang nicht nur das Kaufverhalten, sondern auch die psychische Gesundheit der Heranwachsenden negativ beeinflusst.\n\nLetztlich stehen wir vor einer fundamentalen ethischen Herausforderung. Wie viel Manipulation darf eine Gesellschaft im Namen der freien Marktwirtschaft tolerieren? Während die Werbeindustrie auf Selbstregulierung und Medienkompetenz der Verbraucher pocht, verweisen Verbraucherschützer auf die strukturelle Unterlegenheit der Konsumenten gegenüber hochkomplexen Marketingstrategien. Ein ausgewogener Kompromiss, der sowohl wirtschaftliche Interessen als auch den Schutz vulnerabler Gruppen berücksichtigt, bleibt eine der drängendsten medienpolitischen Aufgaben unserer Zeit.",
    sentences: [
      { de: "Die Werbebranche hat in den letzten Jahren einen dramatischen Paradigmenwechsel vollzogen.", ru: "Рекламная индустрия за последние годы претерпела драматическую смену парадигмы." },
      { de: "Weg von plumpen Werbeplakaten und hin zu hochgradig personalisierten, datengetriebenen Strategien.", ru: "Отошла от неуклюжих рекламных плакатов к высоко персонализированным, управляемым данными стратегиям." },
      { de: "Besonders brisant ist diese Entwicklung, wenn es um minderjährige Konsumenten geht.", ru: "Особенно острой эта тенденция становится, когда речь идет о несовершеннолетних потребителях." },
      { de: "Die Diskussion um ein Werbeverbot für ungesunde Lebensmittel, sogenanntes Junkfood, das sich an Kinder richtet, gewinnt zunehmend an Fahrt.", ru: "Дискуссия о запрете рекламы нездоровой пищи, так называемого джанк-фуда, направленной на детей, набирает обороты." },
      { de: "Befürworter argumentieren, dass die omnipräsente Vermarktung von stark zucker- und fetthaltigen Produkten maßgeblich zur steigenden Rate von Fettleibigkeit bei Kindern beiträgt.", ru: "Сторонники утверждают, что вездесущий маркетинг продуктов с высоким содержанием сахара и жира в значительной степени способствует росту уровня ожирения среди детей." },
      { de: "Sie fordern, dass der Staat schützend eingreifen und rechtliche Rahmenbedingungen schaffen muss, da die Eigenverantwortung der Industrie nachweislich versagt hat.", ru: "Они требуют, чтобы государство вмешалось в целях защиты и создало правовые рамки, поскольку личная ответственность индустрии, как доказано, потерпела неудачу." },
      { de: "Erschwerend kommt hinzu, dass klassische Werbung zunehmend von Influencer-Marketing abgelöst wird.", ru: "Ситуация усугубляется тем, что классическая реклама все чаще вытесняется инфлюенсер-маркетингом." },
      { de: "Influencer gelten als authentisch und nahbar; sie genießen ein immenses Vertrauen bei ihrer Zielgruppe.", ru: "Инфлюенсеры считаются аутентичными и доступными; они пользуются огромным доверием у своей целевой аудитории." },
      { de: "Genau diese Glaubwürdigkeit macht sie für Unternehmen so attraktiv.", ru: "Именно эта достоверность делает их такими привлекательными для компаний." },
      { de: "Wenn ein bewunderter YouTube-Star scheinbar beiläufig einen Energy-Drink in die Kamera hält, wird dies von jungen Followern oft nicht als Werbung, sondern als persönliche Empfehlung wahrgenommen.", ru: "Когда обожаемая звезда YouTube как бы невзначай держит в камеру энергетический напиток, юными подписчиками это часто воспринимается не как реклама, а как личная рекомендация." },
      { de: "Die Grenzen zwischen redaktionellem Inhalt und bezahltem Product-Placement verschwimmen dabei zusehends.", ru: "Границы между редакционным контентом и оплаченным продакт-плейсментом при этом заметно размываются." },
      { de: "Zwar gibt es Richtlinien zur Kennzeichnungspflicht von Werbung, doch in der Praxis erweist sich die Schleichwerbung in den sozialen Medien als schwer fassbares Phänomen.", ru: "Хотя и существуют директивы об обязательной маркировке рекламы, на практике скрытая реклама в социальных сетях оказывается трудноуловимым феноменом." },
      { de: "Die Algorithmen von Plattformen wie TikTok oder Instagram verstärken diesen Effekt, indem sie Nutzern präzise das ausspielen, was sie am längsten auf der Plattform hält.", ru: "Алгоритмы платформ вроде TikTok или Instagram усиливают этот эффект, точно подсовывая пользователям то, что дольше всего удерживает их на платформе." },
      { de: "Dies führt zu einer Filterblase, in der sich manipulative Werbebotschaften ungestört entfalten können.", ru: "Это приводит к появлению “пузыря фильтров”, в котором манипулятивные рекламные сообщения могут беспрепятственно разворачиваться." },
      { de: "Kritiker warnen davor, dass diese ständige Konfrontation mit idealisierten Lebensentwürfen und dem damit verknüpften Konsumzwang nicht nur das Kaufverhalten, sondern auch die psychische Gesundheit der Heranwachsenden negativ beeinflusst.", ru: "Критики предупреждают о том, что это постоянное столкновение с идеализированными моделями жизни и связанным с ними принуждением к потреблению негативно влияет не только на покупательское поведение, но и на психическое здоровье подростков." },
      { de: "Letztlich stehen wir vor einer fundamentalen ethischen Herausforderung.", ru: "В конечном счете мы стоим перед фундаментальным этическим вызовом." },
      { de: "Wie viel Manipulation darf eine Gesellschaft im Namen der freien Marktwirtschaft tolerieren?", ru: "Сколько манипуляций может терпеть общество во имя свободной рыночной экономики?" },
      { de: "Während die Werbeindustrie auf Selbstregulierung und Medienkompetenz der Verbraucher pocht, verweisen Verbraucherschützer auf die strukturelle Unterlegenheit der Konsumenten gegenüber hochkomplexen Marketingstrategien.", ru: "В то время как рекламная индустрия настаивает на саморегулировании и медиаграмотности потребителей, защитники прав потребителей указывают на структурную подчиненность потребителей высокосложным маркетинговым стратегиям." },
      { de: "Ein ausgewogener Kompromiss, der sowohl wirtschaftliche Interessen als auch den Schutz vulnerabler Gruppen berücksichtigt, bleibt eine der drängendsten medienpolitischen Aufgaben unserer Zeit.", ru: "Сбалансированный компромисс, учитывающий как экономические интересы, так и защиту уязвимых групп, остается одной из самых насущных задач медиаполитики нашего времени." }
    ]
  };
  var DIALOGS_DATA = [
    {
      level: "Basic",
      title: "Alltägliche Beobachtungen",
      description: "Два друга обсуждают назойливую рекламу в Instagram.",
      lines: [
        { speaker: "Anna", de: "Sag mal, ist dir auch aufgefallen, dass fast jeder Post von Fitness-Influencern mittlerweile Werbung ist?", ru: "Скажи, ты тоже заметил, что почти каждый пост фитнес-инфлюенсеров теперь – это реклама?" },
        { speaker: "Ben", de: "Ja, total nervig. Früher gab es wenigstens noch echte Trainingstipps. Heute preisen sie nur noch Proteinshakes an.", ru: "Да, абсолютно бесит. Раньше хотя бы были настоящие советы по тренировкам. Сегодня они только расхваливают протеиновые коктейли." },
        { speaker: "Anna", de: "Am schlimmsten finde ich, wenn sie so tun, als wäre es keine Werbung. 'Hab dieses neue Produkt für euch entdeckt...' - ja klar.", ru: "Хуже всего, на мой взгляд, когда они делают вид, будто это не реклама. 'Открыла для вас этот новый продукт...' – ну да, конечно." },
        { speaker: "Ben", de: "Zum Glück gibt es jetzt die Kennzeichnungspflicht. Wenn 'Anzeige' nicht drübersteht, können sie Ärger bekommen.", ru: "К счастью, сейчас есть обязательная маркировка. Если сверху не написано 'реклама', у них могут быть проблемы." },
        { speaker: "Anna", de: "Stimmt, aber viele verstecken den Hinweis irgendwo ganz unten in den Hashtags. Das führt doch in die Irre.", ru: "Верно, но многие прячут эту пометку где-то в самом низу в хэштегах. Это же вводит в заблуждение." }
      ]
    },
    {
      level: "Medium",
      title: "Elterliche Sorge",
      description: "Отец и сын-подросток спорят о покупке энергетического напитка, который рекламирует ютубер.",
      lines: [
        { speaker: "Vater", de: "Lukas, warum hast du schon wieder drei Dosen von diesem Energy-Drink gekauft? Du weißt, wie ungesund das Zeug ist.", ru: "Лукас, почему ты опять купил три банки этого энергетика? Ты же знаешь, какая это вредная штука." },
        { speaker: "Lukas", de: "Papa, entspann dich. Mein Lieblings-YouTuber trinkt das auch vor jedem Stream. Das gibt richtig Fokus.", ru: "Папа, расслабься. Мой любимый ютубер тоже пьет это перед каждым стримом. Это дает отличную концентрацию." },
        { speaker: "Vater", de: "Dir ist aber schon bewusst, dass er dafür bezahlt wird, dir genau das zu suggerieren? Das ist reines Product-Placement.", ru: "Ты хоть осознаешь, что ему платят за то, чтобы он внушал тебе именно это? Это чистой воды продакт-плейсмент." },
        { speaker: "Lukas", de: "Nein, er meint das ernst! Er sagt immer, er würde nur Sachen empfehlen, hinter denen er zu hundert Prozent steht.", ru: "Нет, он это серьезно! Он всегда говорит, что рекомендует только те вещи, в которых уверен на сто процентов." },
        { speaker: "Vater", de: "Das nennt man Markenbindung, Lukas. Sie nutzen seine Glaubwürdigkeit aus, um an dein Taschengeld zu kommen. Lass dich nicht verleiten.", ru: "Это называется привязанность к бренду, Лукас. Они используют его авторитет, чтобы добраться до твоих карманных денег. Не дай себя соблазнить." }
      ]
    },
    {
      level: "Advanced",
      title: "Fachliche Debatte",
      description: "Два эксперта по маркетингу обсуждают грядущий запрет на рекламу сладостей для детей.",
      lines: [
        { speaker: "Frau Weber", de: "Wie beurteilen Sie den neuen Gesetzesentwurf zum weitreichenden Werbeverbot für stark zuckerhaltige Produkte im Kinderprogramm?", ru: "Как вы оцениваете новый законопроект о масштабном запрете рекламы продуктов с высоким содержанием сахара в детских программах?" },
        { speaker: "Herr Klein", de: "Aus ökonomischer Sicht ist das ein massiver Eingriff in die freie Marktwirtschaft. Die Lebensmittelindustrie befürchtet immense Umsatzeinbußen.", ru: "С экономической точки зрения это масштабное вмешательство в свободную рыночную экономику. Пищевая промышленность опасается колоссального падения продаж." },
        { speaker: "Frau Weber", de: "Allerdings müssen wir unserer gesellschaftlichen Verantwortung gerecht werden. Die bisherigen Maßnahmen der Selbstregulierung haben nachweislich versagt.", ru: "Тем не менее, мы должны соответствовать нашей социальной ответственности. Прежние меры саморегулирования, как доказано, потерпели неудачу." },
        { speaker: "Herr Klein", de: "Ich bestreite nicht die Notwendigkeit von Prävention. Aber ein pauschales Verbot verschiebt das Problem lediglich ins Internet, wo Influencer-Marketing viel schwerer einer Regulierung unterliegt.", ru: "Я не отрицаю необходимости профилактики. Но огульный запрет лишь смещает проблему в интернет, где инфлюенсер-маркетинг гораздо сложнее поддается регулированию." },
        { speaker: "Frau Weber", de: "Da stimme ich Ihnen teilweise zu. Die Herausforderung besteht darin, rechtliche Rahmenbedingungen zu schaffen, die medienübergreifend greifen und Grauzonen wie Schleichwerbung auf TikTok eliminieren.", ru: "Здесь я с вами частично согласна. Вызов заключается в том, чтобы создать правовые рамки, которые действовали бы во всех медиа и ликвидировали серые зоны вроде скрытой рекламы в TikTok." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Welches Wort beschreibt am besten die Eigenschaft einer Werbung, die darauf abzielt, die Grenzen zwischen Wahrheit und Täuschung verschwimmen zu lassen?",
      options: ["authentisch", "manipulativ", "zielgruppengerecht", "transparent"],
      correctAnswer: 1,
      explanation: "Правильный ответ: 'manipulativ' (манипулятивный). Это слово описывает скрытое влияние. 'Authentisch' (подлинный) и 'transparent' (прозрачный) – антонимы в данном контексте, а 'zielgruppengerecht' означает лишь то, что реклама направлена на нужную аудиторию, но не обязательно обманывает."
    },
    {
      question: "Ergänzen Sie den Satz korrekt: 'Viele Influencer _____ einen starken Einfluss auf die Kaufentscheidungen von Jugendlichen ____.'",
      options: ["machen ... aus", "nehmen ... auf", "üben ... aus", "geben ... ab"],
      correctAnswer: 2,
      explanation: "Правильный ответ: 'üben ... aus'. Это устойчивое выражение (Funktionsverbgefüge): 'einen Einfluss ausüben auf + Akkusativ' (оказывать влияние на)."
    },
    {
      question: "Was bedeutet das Wort 'Schleichwerbung' im Kontext sozialer Medien?",
      options: ["Werbung, die sehr langsam abgespielt wird.", "Werbung, die als redaktioneller oder persönlicher Inhalt getarnt ist.", "Werbung für Schuhe, mit denen man leise gehen kann.", "Offiziell gekennzeichnete Werbespots."],
      correctAnswer: 1,
      explanation: "Правильный ответ: реклама, замаскированная под редакционный или личный контент ('джинса', скрытая реклама). Корень 'schleichen' (красться) указывает на ее незаметный, скрытый характер."
    },
    {
      question: "Welche Präposition und welcher Fall folgen auf das Verb 'suggerieren' im Sinne von 'jemandem etwas einreden'?",
      options: ["suggerieren + Akkusativ", "suggerieren + Dativ", "jemandem (Dat.) etwas (Akk.) suggerieren", "für jemanden etwas suggerieren"],
      correctAnswer: 2,
      explanation: "Правильный ответ: 'jemandem (Dativ) etwas (Akkusativ) suggerieren' (внушать кому-то что-то). Например: 'Die Werbung suggeriert den Kindern (Dat.), dass sie cool sind (Akk.-Satz).'"
    },
    {
      question: "Laut dem Lesetext: Warum fordern Befürworter ein Werbeverbot für Junkfood bei Kindern?",
      options: ["Weil Kinder keine Kaufkraft haben.", "Weil die Industrie selbst nicht ausreichend Verantwortung übernimmt und Fettleibigkeit steigt.", "Weil das Fernsehen sonst zu wenig andere Sendungen zeigen kann.", "Weil Influencer diese Produkte nicht mögen."],
      correctAnswer: 1,
      explanation: "Правильный ответ: потому что индустрия не берет на себя ответственность (Eigenverantwortung der Industrie hat versagt), что ведет к росту ожирения (Fettleibigkeit) среди детей."
    },
    {
      question: "Welche grammatikalische Form liegt vor? '...dass der Konsumzwang die Gesundheit negativ beeinflusst.'",
      options: ["Passiv Präteritum", "Aktiv Präsens, Nebensatz", "Konjunktiv II", "Relativsatz"],
      correctAnswer: 1,
      explanation: "Правильный ответ: Aktiv Präsens, Nebensatz (Активный залог, настоящее время, придаточное предложение). Союз 'dass' вводит придаточное, поэтому спрягаемый глагол 'beeinflusst' стоит в самом конце."
    }
  ];
  var CHAT_PERSONAS = [
    { id: "politician", name: "Dr. Klaus Mertens", role: "Experte für Verbraucherschutz. Ist streng, formell (Sie) und fordert strenge Regulierungen für Werbung.", avatar: "🏛️", color: "bg-blue-600" },
    { id: "influencer", name: "Lena @LifestyleLena", role: "Erfolgreiche Influencerin (2 Mio Follower). Informell (du), verteidigt ihren Beruf, spricht über Authentizität und Community.", avatar: "✨", color: "bg-pink-500" },
    { id: "marketer", name: "Marc Weber", role: "Marketing-Direktor einer Werbeagentur. Formell (Sie), fokussiert auf Zahlen, ROI, Zielgruppen und freie Marktwirtschaft.", avatar: "📈", color: "bg-emerald-600" }
  ];
  var AudioButton = ({ text, voice, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const handlePlay = async () => {
      if (isPlaying && audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }
      setIsLoading(true);
      try {
        if (!audioRef.current || audioRef.current.src === "") {
          const audioUrl = await generateAudio(text, voice);
          audioRef.current = new Audio(audioUrl);
          audioRef.current.onended = () => setIsPlaying(false);
        }
        audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio error:", error);
        alert("Ошибка воспроизведения аудио. Проверьте API ключ.");
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handlePlay,
        disabled: isLoading,
        className: `p-2 rounded-full transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 ${className} ${isPlaying ? "text-blue-500" : "text-slate-400"}`,
        title: "Прослушать",
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin text-blue-500" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareSquare, { size: 18, className: "text-blue-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
      }
    );
  };
  var VocabCard = ({ item, isPhrase }) => {
    const [isExpanded, setIsExpanded] = (0, import_react4.useState)(false);
    const Icon2 = item.icon || BookOpen;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-white/40 dark:border-slate-600/40 shadow-sm hover:shadow-lg rounded-2xl overflow-hidden transition-all duration-300", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: "p-4 flex items-center justify-between cursor-pointer",
          onClick: () => setIsExpanded(!isExpanded),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24, strokeWidth: 1.5 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-800 dark:text-white", children: item.word || item.phrase }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.word || item.phrase, className: "ml-2 scale-90" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-center gap-2 mt-1", children: [
                  item.tr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-slate-500 dark:text-slate-400 font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md", children: item.tr }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-slate-600 dark:text-slate-300", children: item.translation })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "text-slate-400 hover:text-slate-600 transition-colors", children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20 }) })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 pt-0 border-t border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-900/30", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 mt-3", children: "Примеры употребления" }),
        item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-3 last:mb-0 bg-white/50 dark:bg-slate-800/50 p-3 rounded-xl border border-white/20 dark:border-slate-600/20", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 dark:text-slate-200 text-sm flex-1 leading-relaxed", children: ex.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: ex.de, className: "mt-[-4px]" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 dark:text-slate-400 text-sm mt-2 italic border-l-2 border-blue-200 dark:border-blue-800 pl-2", children: ex.ru })
        ] }, idx))
      ] }) })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [imgLoading, setImgLoading] = (0, import_react4.useState)(true);
    (0, import_react4.useEffect)(() => {
      const fetchImg = async () => {
        const imgUrl = await generateHeroImage();
        if (imgUrl) setHeroImage(imgUrl);
        setImgLoading(false);
      };
      fetchImg();
    }, []);
    const TABS = [
      { id: "vocabulary", label: "Словарь", icon: BookOpen },
      { id: "reading", label: "Текст", icon: FileTextIcon },
      { id: "dialogs", label: "Диалоги", icon: MessageSquare },
      { id: "quiz", label: "Тест", icon: SquareCheckBig },
      { id: "chat", label: "Практика диалога", icon: Bot }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[40vh] md:h-[50vh] overflow-hidden flex items-end justify-center pb-12 rounded-b-[3rem] shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-900 to-indigo-800 z-0", children: imgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-10 h-10 text-white/50 animate-spin" }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "w-full h-full object-cover opacity-60 mix-blend-overlay" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-slate-800 opacity-60" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-20 text-center px-4 max-w-4xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 mb-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white/90 text-sm font-semibold tracking-wider uppercase", children: "Уровень B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight", children: "Einfluss von Werbung" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl text-blue-100 font-light drop-shadow-md max-w-2xl mx-auto", children: "Изучаем язык через призму таргетинга, инфлюенсеров и маркетинга для детей." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-4 z-50 px-4 mt-8 flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl rounded-full p-1.5 flex flex-wrap justify-center gap-1", children: TABS.map((tab) => {
        const Icon2 = tab.icon;
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${isActive ? "bg-blue-600 text-white shadow-md scale-100" : "text-slate-600 hover:bg-white/50 hover:text-blue-600 scale-95 hover:scale-100"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 18 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden md:inline", children: tab.label })
            ]
          },
          tab.id
        );
      }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-12 min-h-[60vh]", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-12 text-slate-400 text-sm mt-12 bg-white/50 border-t border-slate-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сделано 2026 Stellas Language" }) })
    ] });
  }
  function VocabularySection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Глубокий Словарь" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Ключевая лексика для обсуждения рекламы и маркетинга (B2-C1)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY_DATA.words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Полезные Фразы" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Устойчивые выражения и клише для аргументации" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY_DATA.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item, isPhrase: true }, idx)) })
      ] })
    ] });
  }
  function ReadingSection() {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto bg-white/80 backdrop-blur-lg border border-white/50 shadow-2xl rounded-[2.5rem] p-8 md:p-12 animate-in fade-in zoom-in-95 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full mb-3 uppercase tracking-wide", children: "Аутентичная статья" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl md:text-4xl font-bold text-slate-800 leading-tight", children: READING_DATA.title })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-shrink-0 bg-slate-50 p-2 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3 pr-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: READING_DATA.fullText, className: "bg-blue-100 hover:bg-blue-200 text-blue-600 w-12 h-12 flex items-center justify-center" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-slate-600", children: "Слушать статью" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "prose prose-lg max-w-none text-slate-700", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bg-blue-50/50 p-6 rounded-2xl border border-blue-100/50 text-base text-slate-500 mb-8 italic", children: "💡 Инструкция: Кликайте на любое предложение в тексте, чтобы увидеть его профессиональный перевод на русский язык." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2 text-lg leading-relaxed", children: READING_DATA.sentences.map((item, idx) => {
          const isActive = activeSentence === idx;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "span",
              {
                onClick: () => setActiveSentence(isActive ? null : idx),
                className: `cursor-pointer transition-colors duration-200 ${isActive ? "bg-blue-200/50 text-blue-900 rounded-md px-1" : "hover:bg-slate-100 rounded-sm"}`,
                children: [
                  item.de,
                  " "
                ]
              }
            ),
            isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "block mt-2 mb-4 p-4 bg-slate-800 text-blue-50 rounded-2xl shadow-lg relative animate-in slide-in-from-top-2 fade-in duration-200", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-2 left-4 w-4 h-4 bg-slate-800 rotate-45" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3 relative z-10", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20, className: "text-blue-400 mt-1 flex-shrink-0" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-base font-medium leading-relaxed", children: item.ru })
              ] })
            ] })
          ] }, idx);
        }) })
      ] })
    ] });
  }
  function DialogsSection() {
    const [activeLevel, setActiveLevel] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 mb-2", children: "Аутентичные Диалоги" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: "Погружение в разговорную практику разных уровней сложности" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/50 backdrop-blur-md p-1.5 rounded-2xl shadow-sm border border-slate-200/50 flex gap-2", children: DIALOGS_DATA.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveLevel(idx),
          className: `px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${activeLevel === idx ? "bg-blue-600 text-white shadow-md" : "text-slate-500 hover:bg-slate-100"}`,
          children: dialog.level
        },
        idx
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl border border-white/60 shadow-xl rounded-[2.5rem] p-6 md:p-10 relative overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50 pointer-events-none" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 mb-8 pb-6 border-b border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800", children: DIALOGS_DATA[activeLevel].title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: DIALOGS_DATA[activeLevel].description })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 relative z-10", children: DIALOGS_DATA[activeLevel].lines.map((line, idx) => {
          const isSpeaker1 = line.speaker === DIALOGS_DATA[activeLevel].lines[0].speaker;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isSpeaker1 ? "items-start" : "items-end"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 uppercase mb-1 ml-2 mr-2", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] md:max-w-[75%] rounded-2xl p-4 md:p-5 relative group ${isSpeaker1 ? "bg-blue-50/80 text-slate-800 rounded-tl-sm border border-blue-100/50 shadow-sm" : "bg-indigo-50/80 text-slate-800 rounded-tr-sm border border-indigo-100/50 shadow-sm"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-3 items-start", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-base md:text-lg leading-relaxed flex-1", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: line.de, className: "mt-[-4px] opacity-0 group-hover:opacity-100 transition-opacity bg-white/50" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 pt-3 border-t border-slate-200/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500 italic", children: line.ru }) })
            ] })
          ] }, idx);
        }) })
      ] })
    ] });
  }
  function QuizSection() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedAnswer, setSelectedAnswer] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const q = QUIZ_DATA[currentQ];
    const handleAnswer = (index) => {
      if (showResult) return;
      setSelectedAnswer(index);
      setShowResult(true);
      if (index === q.correctAnswer) {
        setScore((s) => s + 1);
      }
    };
    const nextQuestion = () => {
      setCurrentQ((c) => c + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowResult(false);
    };
    if (currentQ >= QUIZ_DATA.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white border border-slate-100 shadow-2xl rounded-[3rem] p-12 text-center animate-in zoom-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { size: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold mb-4 text-slate-800", children: "Тест Завершен!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-blue-600 text-2xl", children: score }),
          " из ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: resetQuiz, className: "bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all", children: "Пройти снова" })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6 flex justify-between items-center px-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Проверка знаний" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bg-white px-4 py-1.5 rounded-full shadow-sm text-sm font-semibold text-blue-600", children: [
          "Вопрос ",
          currentQ + 1,
          " / ",
          QUIZ_DATA.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl border border-white/60 shadow-xl rounded-[2.5rem] p-8 md:p-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl md:text-2xl font-semibold text-slate-800 mb-8 leading-relaxed", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
          let btnClass = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300";
          if (showResult) {
            if (idx === q.correctAnswer) btnClass = "bg-green-50 border-green-400 text-green-800 shadow-sm";
            else if (idx === selectedAnswer) btnClass = "bg-red-50 border-red-300 text-red-700";
            else btnClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
          } else if (selectedAnswer === idx) {
            btnClass = "bg-blue-50 border-blue-400 text-blue-800";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleAnswer(idx),
              disabled: showResult,
              className: `w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 font-medium ${btnClass}`,
              children: opt
            },
            idx
          );
        }) }),
        showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 animate-in slide-in-from-top-4 fade-in duration-300", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-6 rounded-2xl border ${selectedAnswer === q.correctAnswer ? "bg-green-50/50 border-green-200" : "bg-red-50/50 border-red-200"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1", children: selectedAnswer === q.correctAnswer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "text-green-600", size: 24 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "text-red-500", size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: `font-bold mb-2 ${selectedAnswer === q.correctAnswer ? "text-green-700" : "text-red-700"}`, children: selectedAnswer === q.correctAnswer ? "Правильно!" : "Неправильно" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 leading-relaxed text-sm md:text-base", children: q.explanation })
            ] })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextQuestion,
              className: "bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-8 rounded-full shadow-md transition-all",
              children: "Следующий вопрос"
            }
          ) })
        ] })
      ] })
    ] });
  }
  function ChatSection() {
    const [selectedPersona, setSelectedPersona] = (0, import_react4.useState)(CHAT_PERSONAS[1]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        role: "model",
        text: `Hallo! Ich bin ${selectedPersona.name}. Unser Thema heute: Werbung und Influencer-Marketing. (Напиши мне что-нибудь по-немецки на эту тему!)`
      }]);
    }, [selectedPersona]);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);
    const handleSend = async (e) => {
      e?.preventDefault();
      if (!input.trim() || isTyping) return;
      const userText = input.trim();
      setInput("");
      setMessages((prev) => [...prev, { role: "user", text: userText }]);
      setIsTyping(true);
      try {
        const apiHistory = messages.slice(1).map((m) => ({
          // skip initial hardcoded greeting
          role: m.role,
          parts: [{ text: m.text }]
        }));
        apiHistory.push({ role: "user", parts: [{ text: userText }] });
        const systemInstruction = `Du bist ${selectedPersona.name}. ${selectedPersona.role}
Dein Sprachniveau ist C1. Du diskutierst über: Einfluss von Werbung, Influencer-Marketing, Werbeverbot für Kinder.
Antworte IMMER auf Deutsch. Halte deine Antworten prägnant (max 3-4 Sätze pro Nachricht), aber sprachlich anspruchsvoll. Verwende branchenspezifisches Vokabular. Sei in deiner Rolle konsistent.`;
        const responseText = await generateText(apiHistory, systemInstruction);
        setMessages((prev) => [...prev, { role: "model", text: responseText }]);
      } catch (error) {
        console.error(error);
        setMessages((prev) => [...prev, { role: "model", text: "Entschuldigung, es gab einen technischen Fehler bei der Verbindung (API Error). Bitte versuche es noch einmal." }]);
      } finally {
        setIsTyping(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto h-[80vh] flex flex-col md:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-1/3 bg-white/80 backdrop-blur-xl border border-white/60 shadow-xl rounded-[2.5rem] p-6 flex flex-col gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-2 px-2", children: "Выберите собеседника:" }),
        CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setSelectedPersona(p),
            className: `flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 text-left border ${selectedPersona.id === p.id ? "bg-blue-50 border-blue-200 shadow-sm" : "bg-white border-transparent hover:bg-slate-50 hover:border-slate-200"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-12 h-12 rounded-full ${p.color} flex items-center justify-center text-xl shadow-inner flex-shrink-0`, children: p.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-slate-800", children: p.name }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mt-1 line-clamp-2", children: p.role })
              ] })
            ]
          },
          p.id
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/90 backdrop-blur-xl border border-white/60 shadow-2xl rounded-[2.5rem] flex flex-col overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex items-center gap-4 backdrop-blur-md", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-10 h-10 rounded-full ${selectedPersona.color} flex items-center justify-center text-lg shadow-inner`, children: selectedPersona.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "font-bold text-slate-800", children: selectedPersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-green-500 animate-pulse" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-medium text-slate-500 uppercase tracking-wider", children: "Online" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-slate-50/30", children: [
          messages.map((msg, idx) => {
            const isModel = msg.role === "model";
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isModel ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex flex-col ${isModel ? "items-start" : "items-end"} max-w-[85%]`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `p-4 rounded-3xl relative group ${isModel ? "bg-white border border-slate-200 text-slate-800 rounded-tl-sm shadow-sm" : "bg-blue-600 text-white rounded-tr-sm shadow-md"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-[15px] leading-relaxed whitespace-pre-wrap", children: msg.text }),
              isModel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-12 top-2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: msg.text, voice: selectedPersona.id === "influencer" ? "Kore" : "Fenrir", className: "bg-white shadow-sm border border-slate-100" }) })
            ] }) }) }, idx);
          }),
          isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-200 p-4 rounded-3xl rounded-tl-sm shadow-sm flex gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { onSubmit: handleSend, className: "p-4 bg-white border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "text",
                value: input,
                onChange: (e) => setInput(e.target.value),
                placeholder: "Schreibe eine Nachricht auf Deutsch...",
                className: "w-full bg-slate-100 text-slate-800 placeholder-slate-400 border-none rounded-full py-4 pl-6 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner",
                disabled: isTyping
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "submit",
                disabled: !input.trim() || isTyping,
                className: "absolute right-2 p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors shadow-sm",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-xs text-slate-400 mt-2", children: "Реплики собеседника написаны заранее." })
        ] })
      ] })
    ] });
  }
  var FileTextIcon = ({ size, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "14 2 14 8 20 8" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "16", y1: "13", x2: "8", y2: "13" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "16", y1: "17", x2: "8", y2: "17" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "10", y1: "9", x2: "8", y2: "9" })
  ] });

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
