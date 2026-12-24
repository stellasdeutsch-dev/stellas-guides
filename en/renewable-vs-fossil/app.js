/* renewable-vs-fossil */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/battery.mjs
  var __iconData2 = {
    name: "battery",
    size: 24,
    node: [
      ["path", { d: "M22 14v-4", key: "14q9d5" }],
      ["rect", { x: "2", y: "6", width: "16", height: "12", rx: "2", key: "13zb55" }]
    ]
  };
  __iconData2.node;
  var Battery = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bot.mjs
  var __iconData4 = {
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
  __iconData4.node;
  var Bot = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/dollar-sign.mjs
  var __iconData9 = {
    name: "dollar-sign",
    size: 24,
    node: [
      ["path", { d: "M12 3v18", key: "108xh3" }],
      ["path", { d: "M17 5H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6", key: "1q08p3" }]
    ]
  };
  __iconData9.node;
  var DollarSign = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/factory.mjs
  var __iconData10 = {
    name: "factory",
    size: 24,
    node: [
      ["path", { d: "M12 16h.01", key: "1drbdi" }],
      ["path", { d: "M16 16h.01", key: "1f9h7w" }],
      [
        "path",
        {
          d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
          key: "1iv0i2"
        }
      ],
      ["path", { d: "M8 16h.01", key: "18s6g9" }]
    ]
  };
  __iconData10.node;
  var Factory = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/globe.mjs
  var __iconData11 = {
    name: "globe",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
      ["path", { d: "M2 12h20", key: "9i4pu4" }]
    ]
  };
  __iconData11.node;
  var Globe = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData12 = {
    name: "graduation-cap",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
          key: "j76jl0"
        }
      ],
      ["path", { d: "M22 10v6", key: "1lu8f3" }],
      ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
    ]
  };
  __iconData12.node;
  var GraduationCap = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs
  var __iconData13 = {
    name: "leaf",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20",
          key: "fqyjic"
        }
      ],
      ["path", { d: "M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13", key: "ccekbv" }]
    ]
  };
  __iconData13.node;
  var Leaf = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/lightbulb.mjs
  var __iconData14 = {
    name: "lightbulb",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
          key: "1gvzjb"
        }
      ],
      ["path", { d: "M9 18h6", key: "x1upvd" }],
      ["path", { d: "M10 22h4", key: "ceow96" }]
    ]
  };
  __iconData14.node;
  var Lightbulb = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData15 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData15.node;
  var LoaderCircle = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/list.mjs
  var __iconData16 = {
    name: "list",
    size: 24,
    node: [
      ["path", { d: "M3 5h.01", key: "18ugdj" }],
      ["path", { d: "M3 12h.01", key: "nlz23k" }],
      ["path", { d: "M3 19h.01", key: "noohij" }],
      ["path", { d: "M8 5h13", key: "1pao27" }],
      ["path", { d: "M8 12h13", key: "1za7za" }],
      ["path", { d: "M8 19h13", key: "m83p4d" }]
    ]
  };
  __iconData16.node;
  var List = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var MessageCircle = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var Play = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData19 = {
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
  __iconData19.node;
  var Send = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var ShieldCheck = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
  var __iconData21 = {
    name: "sun",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
      ["path", { d: "M12 2v2", key: "tus03m" }],
      ["path", { d: "M12 20v2", key: "1lh1kg" }],
      ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
      ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
      ["path", { d: "M2 12h2", key: "1t8f8n" }],
      ["path", { d: "M20 12h2", key: "1q8mjw" }],
      ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
      ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
    ]
  };
  __iconData21.node;
  var Sun = createLucideIcon(__iconData21);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData24 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData24.node;
  var User = createLucideIcon(__iconData24);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wind.mjs
  var __iconData26 = {
    name: "wind",
    size: 24,
    node: [
      ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
      ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
      ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
    ]
  };
  __iconData26.node;
  var Wind = createLucideIcon(__iconData26);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData27 = {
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
  __iconData27.node;
  var Zap = createLucideIcon(__iconData27);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5) => {
    let delay = 1e3;
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          if (response.status === 429) {
            console.warn(`Rate limited. Retrying in ${delay}ms...`);
            await sleep(delay);
            delay *= 2;
            continue;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await sleep(delay);
        delay *= 2;
      }
    }
  };
  var pcmToWav = (pcmData, sampleRate) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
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
    const pcmView = new Uint8Array(pcmData);
    const targetView = new Uint8Array(buffer, 44);
    targetView.set(pcmView);
    return new Blob([buffer], { type: "audio/wav" });
  };
  var generateImage = async (prompt) => {
    if (!API_KEY) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    const payload = {
      instances: [{ prompt }],
      parameters: { sampleCount: 1 }
    };
    try {
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
    } catch (e) {
      console.error("Image generation failed:", e);
      return null;
    }
  };
  var generateSpeech = async (text, voiceName = "Kore") => {
    if (!API_KEY) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text: `Say in German: ${text}` }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
      }
    };
    try {
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (inlineData && inlineData.data) {
        const binaryString = window.atob(inlineData.data);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const wavBlob = pcmToWav(bytes.buffer, 24e3);
        return URL.createObjectURL(wavBlob);
      }
      return null;
    } catch (e) {
      console.error("TTS failed:", e);
      return null;
    }
  };
  var generateChatResponse = async (messages, systemPrompt) => {
    if (!API_KEY) return "The API key is not set. Please add a key to use the chat.";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;
    const formattedMessages = messages.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));
    const payload = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: formattedMessages
    };
    try {
      const data = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, something went wrong.";
    } catch (e) {
      console.error("Chat generation failed:", e);
      return "Connection error. Please try again.";
    }
  };
  var VOCAB_WORDS = [
    { word: "die Nachhaltigkeit", tr: "[ˈnaːxˌhaltɪçkaɪ̯t]", rus: "sustainability", icon: Leaf, examples: [{ de: "Die Nachhaltigkeit muss im Zentrum unserer langfristigen Energiestrategie stehen.", ru: "Sustainability has to be at the heart of our long-term energy strategy." }] },
    { word: "die Energieversorgung", tr: "[enɛʁˈɡiːfɛɐ̯ˌzɔʁɡʊŋ]", rus: "energy supply", icon: Zap, examples: [{ de: "Eine sichere Energieversorgung ist das Rückgrat einer funktionierenden Wirtschaft.", ru: "A secure energy supply is the backbone of a functioning economy." }] },
    { word: "die Einspeisevergütung", tr: "[ˈaɪ̯nʃpaɪ̯zəfɛɐ̯ˌɡyːtʊŋ]", rus: "feed-in tariff", icon: DollarSign, examples: [{ de: "Die Senkung der Einspeisevergütung hat zu einem Rückgang der Investitionen in Solaranlagen geführt.", ru: "The cut in the feed-in tariff has led to a drop in investment in solar installations." }] },
    { word: "der Ausstieg", tr: "[ˈaʊ̯sˌʃtiːk]", rus: "phase-out / exit (from a program)", icon: Activity, examples: [{ de: "Der schrittweise Ausstieg aus der Kohleverstromung ist gesetzlich verankert.", ru: "The gradual phase-out of coal-fired power is enshrined in law." }] },
    { word: "die Netzstabilität", tr: "[ˈnɛt͡sʃtabiliˌtɛːt]", rus: "grid stability", icon: ShieldCheck, examples: [{ de: "Um die Netzstabilität zu gewährleisten, bedarf es intelligenter Stromnetze (Smart Grids).", ru: "Smart grids are needed to guarantee grid stability." }] },
    { word: "fluktuierend", tr: "[flʊktuˈiːʁənt]", rus: "fluctuating / unstable", icon: TrendingUp, examples: [{ de: "Wind- und Sonnenenergie sind naturgemäß fluktuierende Energiequellen.", ru: "By their nature, wind and solar are fluctuating sources of energy." }] },
    { word: "die Grundlastfähigkeit", tr: "[ˈɡʁʊntlastˌfɛːɪçkaɪ̯t]", rus: "ability to supply baseload power", icon: Factory, examples: [{ de: "Atomkraftwerke wurden traditionell wegen ihrer hohen Grundlastfähigkeit geschätzt.", ru: "Nuclear power plants were traditionally valued for their high baseload capability." }] },
    { word: "der CO2-Fußabdruck", tr: "[t͡seːoːˈt͡svaɪ̯ ˈfuːsʔapˌdʁʊk]", rus: "carbon footprint", icon: Globe, examples: [{ de: "Unternehmen sind zunehmend bestrebt, ihren CO2-Fußabdruck drastisch zu reduzieren.", ru: "Companies are increasingly striving to cut their carbon footprint drastically." }] },
    { word: "die Energiewende", tr: "[enɛʁˈɡiːˌvɛndə]", rus: "energy transition", icon: Activity, examples: [{ de: "Die Energiewende ist eine gesamtgesellschaftliche Aufgabe von enormer Tragweite.", ru: "The energy transition is a task for society as a whole, and one of enormous importance." }] },
    { word: "der Wirkungsgrad", tr: "[ˈvɪʁkʊŋsˌɡʁaːt]", rus: "efficiency (ratio of output to input)", icon: Activity, examples: [{ de: "Moderne Gaskraftwerke weisen einen deutlich höheren Wirkungsgrad auf als alte Kohlekraftwerke.", ru: "Modern gas-fired power plants are considerably more efficient than old coal-fired ones." }] },
    { word: "die Windkraftanlage", tr: "[ˈvɪntkʁaftʔanˌlaːɡə]", rus: "wind turbine", icon: Wind, examples: [{ de: "Der Bau neuer Windkraftanlagen scheitert oft an langwierigen Genehmigungsverfahren.", ru: "The construction of new wind turbines often fails because of lengthy approval procedures." }] },
    { word: "die Photovoltaik", tr: "[fotovɔlˈtaːɪk]", rus: "photovoltaics / solar power", icon: Sun, examples: [{ de: "Die Preise für Photovoltaik-Module sind auf dem Weltmarkt drastisch gefallen.", ru: "Prices for photovoltaic modules have fallen drastically on the world market." }] },
    { word: "die Speicherkapazität", tr: "[ˈʃpaɪ̯çɐkapat͡siˌtɛːt]", rus: "storage capacity", icon: Battery, examples: [{ de: "Der Ausbau der Speicherkapazitäten hinkt dem Ausbau der Erneuerbaren hinterher.", ru: "The expansion of storage capacity is lagging behind the expansion of renewables." }] },
    { word: "die Subvention", tr: "[zʊpvɛnˈt͡si̯oːn]", rus: "subsidy", icon: DollarSign, examples: [{ de: "Die Streichung klimaschädlicher Subventionen wird von Experten vehement gefordert.", ru: "Experts are vehemently calling for an end to subsidies that harm the climate." }] },
    { word: "die Treibhausgasemission", tr: "[ˈtʁaɪ̯phaʊ̯sɡaːsʔɛmɪˌsi̯oːn]", rus: "greenhouse gas emissions", icon: TriangleExclamationPoint, examples: [{ de: "Um das 1,5-Grad-Ziel zu erreichen, müssen die Treibhausgasemissionen drastisch sinken.", ru: "To reach the 1.5-degree target, greenhouse gas emissions have to fall drastically." }] },
    { word: "der Versorgungsengpass", tr: "[fɛɐ̯ˈzɔʁɡʊŋsˌʔɛŋpas]", rus: "supply shortage / bottleneck", icon: TriangleExclamationPoint, examples: [{ de: "Im Winter befürchteten einige Industrievertreter schwerwiegende Versorgungsengpässe.", ru: "In the winter, some industry representatives feared serious supply shortages." }] },
    { word: "die Kosteneffizienz", tr: "[ˈkɔstn̩ʔɛfiˌt͡si̯ɛnt͡s]", rus: "cost efficiency", icon: TrendingUp, examples: [{ de: "Bei der Ausschreibung neuer Projekte ist die Kosteneffizienz ein entscheidendes Kriterium.", ru: "When new projects are put out to tender, cost efficiency is a decisive criterion." }] },
    { word: "die Wertschöpfungskette", tr: "[ˈveːɐ̯tʃœpfʊŋsˌkɛtə]", rus: "value chain", icon: List, examples: [{ de: "Die gesamte Wertschöpfungskette der Batterieproduktion soll nach Europa geholt werden.", ru: "The plan is to bring the entire value chain of battery production to Europe." }] },
    { word: "der Strommarkt", tr: "[ˈʃtʁoːmˌmaʁkt]", rus: "electricity market", icon: Activity, examples: [{ de: "Das Design des europäischen Strommarktes (Merit-Order-Prinzip) steht derzeit auf dem Prüfstand.", ru: "The design of the European electricity market (the merit order principle) is currently under review." }] },
    { word: "die Sektorenkopplung", tr: "[zɛkˈtoːʁənˌkɔplʊŋ]", rus: "sector coupling (linking energy, transport and industry)", icon: Activity, examples: [{ de: "Die Sektorenkopplung gilt als Schlüssel für eine erfolgreiche Dekarbonisierung.", ru: "Sector coupling is seen as the key to successful decarbonization." }] }
  ];
  var VOCAB_PHRASES = [
    { word: "auf erneuerbare Energien umsteigen", tr: "[aʊ̯f ɛɐ̯ˈnɔɪ̯ɐbaːʁə enɛʁˈɡiːən ˈʊmˌʃtaɪ̯ɡn̩]", rus: "to switch to renewable energy", icon: Zap, examples: [{ de: "Immer mehr private Haushalte entscheiden sich dafür, komplett auf erneuerbare Energien umzusteigen.", ru: "More and more private households are deciding to switch completely to renewable energy." }] },
    { word: "fossile Brennstoffe subventionieren", tr: "[fɔˈsiːlə ˈbʁɛnˌʃtɔfə zʊpvɛnt͡si̯oˈniːʁən]", rus: "to subsidize fossil fuels", icon: DollarSign, examples: [{ de: "Es ist ein Widerspruch, Klimaziele zu setzen und gleichzeitig fossile Brennstoffe zu subventionieren.", ru: "It's a contradiction to set climate targets and subsidize fossil fuels at the same time." }] },
    { word: "den Ausbau vorantreiben", tr: "[deːn ˈaʊ̯sbaʊ̯ foˈʁanˌtʁaɪ̯bn̩]", rus: "to push ahead with the expansion", icon: TrendingUp, examples: [{ de: "Die Regierung verspricht, den Ausbau der Windenergie massiv voranzutreiben.", ru: "The government promises to push ahead with the expansion of wind energy on a massive scale." }] },
    { word: "Abhängigkeiten verringern", tr: "[ˈapˌhɛŋɪçkaɪ̯tən fɛɐ̯ˈʁɪŋɐn]", rus: "to reduce dependencies", icon: ShieldCheck, examples: [{ de: "Durch die Förderung heimischer Energieträger sollen geopolitische Abhängigkeiten verringert werden.", ru: "Supporting domestic energy sources is meant to reduce geopolitical dependencies." }] },
    { word: "Klimaziele erreichen", tr: "[ˈkliːmaˌt͡siːlə ɛɐ̯ˈʁaɪ̯çn̩]", rus: "to reach climate targets", icon: Globe, examples: [{ de: "Um die gesteckten Klimaziele zu erreichen, sind drastische Maßnahmen unumgänglich.", ru: "Drastic measures are unavoidable if the climate targets are to be reached." }] },
    { word: "Schwankungen ausgleichen", tr: "[ˈʃvaŋkʊŋən ˈaʊ̯sˌɡlaɪ̯çn̩]", rus: "to balance out fluctuations", icon: Activity, examples: [{ de: "Gaskraftwerke können flexibel eingesetzt werden, um Schwankungen im Stromnetz auszugleichen.", ru: "Gas-fired power plants can be used flexibly to balance out fluctuations in the power grid." }] },
    { word: "wettbewerbsfähig bleiben", tr: "[ˈvɛtbəvɛʁpsˌfɛːɪç ˈblaɪ̯bn̩]", rus: "to stay competitive", icon: TrendingUp, examples: [{ de: "Die Industrie fordert einen günstigen Industriestrompreis, um international wettbewerbsfähig zu bleiben.", ru: "Industry is demanding a low electricity price for manufacturers so it can stay competitive internationally." }] },
    { word: "die Versorgungssicherheit gewährleisten", tr: "[diː fɛɐ̯ˈzɔʁɡʊŋsˌzɪçɐhaɪ̯t ɡəˈvɛːɐ̯ˌlaɪ̯stn̩]", rus: "to guarantee security of supply", icon: ShieldCheck, examples: [{ de: "Oberste Priorität hat es, die Versorgungssicherheit auch in strengen Wintern zu gewährleisten.", ru: "The top priority is to guarantee security of supply even in harsh winters." }] },
    { word: "den CO2-Ausstoß drosseln", tr: "[deːn t͡seːoːˈt͡svaɪ̯ ˈaʊ̯sˌʃtoːs ˈdʁɔsl̩n]", rus: "to curb CO2 emissions", icon: Leaf, examples: [{ de: "Die Einführung eines höheren CO2-Preises soll den Ausstoß maßgeblich drosseln.", ru: "The introduction of a higher CO2 price is meant to curb emissions significantly." }] },
    { word: "eine Übergangsphase gestalten", tr: "[ˈaɪ̯nə ˈyːbɐɡaŋsˌfaːzə ɡəˈʃtaltn̩]", rus: "to shape a transition phase", icon: Activity, examples: [{ de: "Erdgas wird oft als Brückentechnologie bezeichnet, um die Übergangsphase zu gestalten.", ru: "Natural gas is often described as a bridge technology for shaping the transition phase." }] },
    { word: "auf dem Vormarsch sein", tr: "[aʊ̯f deːm ˈfoːɐ̯maʁʃ zaɪ̯n]", rus: "to be on the rise / to be gaining ground", icon: TrendingUp, examples: [{ de: "Grüner Wasserstoff ist als Energieträger der Zukunft auf dem Vormarsch.", ru: "Green hydrogen is on the rise as the energy carrier of the future." }] },
    { word: "mit Herausforderungen verbunden sein", tr: "[mɪt hɛˈʁaʊ̯sfɔʁdəʁʊŋən fɛɐ̯ˈbʊndn̩ zaɪ̯n]", rus: "to involve challenges", icon: TriangleExclamationPoint, examples: [{ de: "Der Netzausbau ist mit erheblichen bürokratischen und finanziellen Herausforderungen verbunden.", ru: "Expanding the grid involves considerable bureaucratic and financial challenges." }] },
    { word: "den Strombedarf decken", tr: "[deːn ˈʃtʁoːmbeˌdaʁf ˈdɛkn̩]", rus: "to meet the demand for electricity", icon: Zap, examples: [{ de: "An sehr sonnigen Tagen können erneuerbare Energien teilweise den gesamten Strombedarf decken.", ru: "On very sunny days, renewables can sometimes meet the entire demand for electricity." }] },
    { word: "wirtschaftliche Anreize schaffen", tr: "[ˈvɪʁtʃaftlɪçə ˈanˌʁaɪ̯t͡sə ˈʃafn̩]", rus: "to create economic incentives", icon: DollarSign, examples: [{ de: "Der Staat muss wirtschaftliche Anreize schaffen, damit Hausbesitzer energetisch sanieren.", ru: "The state has to create economic incentives so that homeowners make their houses more energy-efficient." }] },
    { word: "Kosten auf die Verbraucher abwälzen", tr: "[ˈkɔstn̩ aʊ̯f diː fɛɐ̯ˈbʁaʊ̯xɐ ˈapˌvɛlt͡sn̩]", rus: "to pass costs on to consumers", icon: TriangleExclamationPoint, examples: [{ de: "Es besteht die Gefahr, dass die Energiekonzerne die gestiegenen Kosten auf die Endverbraucher abwälzen.", ru: "There is a risk that energy companies will pass the increased costs on to end consumers." }] }
  ];
  var READING_TEXT = [
    {
      paragraph: 1,
      sentences: [
        { de: "Die globale Energiewende markiert einen tiefgreifenden Paradigmenwechsel, der weit über den bloßen Austausch von Energiequellen hinausgeht.", ru: "The global energy transition marks a profound paradigm shift that goes far beyond simply swapping energy sources." },
        { de: "Es handelt sich um eine strukturelle Transformation der gesamten Volkswirtschaft, angetrieben von der zwingenden Notwendigkeit, den Klimawandel einzudämmen.", ru: "It is a structural transformation of the entire economy, driven by the pressing need to curb climate change." },
        { de: "Während fossile Brennstoffe wie Kohle, Erdöl und Erdgas das industrielle Zeitalter befeuerten, sind ihre negativen Externalitäten – allen voran massive Treibhausgasemissionen – heute nicht mehr tragbar.", ru: "While fossil fuels such as coal, oil and natural gas powered the industrial age, their negative externalities, above all massive greenhouse gas emissions, are no longer acceptable today." }
      ]
    },
    {
      paragraph: 2,
      sentences: [
        { de: "Eine der größten technischen Herausforderungen beim Ausbau erneuerbarer Energien liegt in der Aufrechterhaltung der Netzstabilität.", ru: "One of the greatest technical challenges in expanding renewable energy is maintaining grid stability." },
        { de: "Da Wind- und Solarenergie naturgemäß fluktuierend einspeisen – also stark wetter- und tageszeitabhängig sind –, fehlt ihnen die traditionelle Grundlastfähigkeit.", ru: "Since wind and solar energy naturally feed into the grid in a fluctuating way (that is, they depend heavily on the weather and the time of day), they lack traditional baseload capability." },
        { de: "Um Versorgungsausfälle, sogenannte Blackouts, zu verhindern, müssen intelligente Stromnetze (Smart Grids) implementiert und die Sektorenkopplung massiv vorangetrieben werden.", ru: "To prevent supply failures, so-called blackouts, smart grids have to be implemented and sector coupling has to be pushed forward on a massive scale." }
      ]
    },
    {
      paragraph: 3,
      sentences: [
        { de: "Ökonomisch betrachtet vollzieht sich derzeit ein bemerkenswerter Wandel in der Kosteneffizienz.", ru: "From an economic point of view, a remarkable shift in cost efficiency is currently taking place." },
        { de: "Noch vor einem Jahrzehnt waren Photovoltaik- und Windkraftanlagen stark auf staatliche Subventionen und Einspeisevergütungen angewiesen, um überhaupt rentabel zu wirtschaften.", ru: "Just a decade ago, solar and wind installations relied heavily on government subsidies and feed-in tariffs to be profitable at all." },
        { de: "Heute jedoch sind die Gestehungskosten für Ökostrom derart gesunken, dass sie fossile Energieträger auf dem freien Markt zunehmend unterbieten, was Investitionen aus dem Privatsektor in beispiellosem Ausmaß anzieht.", ru: "Today, however, the cost of producing green electricity has fallen so far that it increasingly undercuts fossil fuels on the open market, attracting private investment on an unprecedented scale." }
      ]
    },
    {
      paragraph: 4,
      sentences: [
        { de: "Trotz dieses Preisverfalls bleibt die Speicherung von überschüssiger Energie der kritische Flaschenhals der Transformation.", ru: "Despite this drop in prices, storing surplus energy remains the critical bottleneck of the transformation." },
        { de: "Kurzfristige Schwankungen können durch Batteriegroßspeicher gepuffert werden, für die saisonale Speicherung – etwa vom sonnenreichen Sommer in den sonnenarmen Winter – ruhen die Hoffnungen auf grünem Wasserstoff.", ru: "Short-term fluctuations can be buffered by large-scale batteries, but for seasonal storage, for example from the sunny summer into the winter with its lack of sun, hopes rest on green hydrogen." },
        { de: "Die Etablierung einer funktionierenden Wasserstoff-Wertschöpfungskette erfordert jedoch noch massive technologische Durchbrüche und gewaltige infrastrukturelle Investitionen.", ru: "However, setting up a working hydrogen value chain still requires massive technological breakthroughs and huge investments in infrastructure." }
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Basic: Neighbors chat about solar panels",
      lines: [
        { speaker: "Anna", de: "Sag mal, Thomas, lohnen sich eure neuen Solaranlagen auf dem Dach eigentlich?", ru: "Tell me, Thomas, are your new solar panels on the roof actually worth it?" },
        { speaker: "Thomas", de: "Absolut! Am Anfang waren die Investitionskosten natürlich hoch, aber wir sparen jetzt monatlich enorm viel bei der Stromrechnung.", ru: "Absolutely! The investment costs were high at first, of course, but now we save a huge amount on our electricity bill every month." },
        { speaker: "Anna", de: "Und was passiert, wenn die Sonne mal ein paar Tage nicht scheint?", ru: "And what happens when the sun doesn't shine for a few days?" },
        { speaker: "Thomas", de: "Wir haben einen Batteriespeicher im Keller installiert. Der puffert die Energie für die Nacht oder bewölkte Tage.", ru: "We've installed a battery storage unit in the basement. It stores the energy for the night or for cloudy days." },
        { speaker: "Anna", de: "Das klingt vernünftig. Bekommt ihr dafür noch eine Einspeisevergütung?", ru: "That sounds sensible. Do you still get a feed-in tariff for it?" },
        { speaker: "Thomas", de: "Ja, aber die ist nicht mehr so hoch wie früher. Der Eigenverbrauch ist heutzutage wesentlich lukrativer.", ru: "Yes, but it's not as high as it used to be. These days, using the power yourself is much more profitable." }
      ]
    },
    {
      level: "Intermediate: An energy-saving consultation",
      lines: [
        { speaker: "Beraterin", de: "Guten Tag Herr Meier. Wenn Sie Ihre alte Ölheizung austauschen, rate ich Ihnen dringend zu einer Wärmepumpe.", ru: "Hello, Mr. Meier. If you're replacing your old oil heating, I strongly recommend a heat pump." },
        { speaker: "Herr Meier", de: "Ich bin da noch skeptisch. Die Strompreise sind doch in letzter Zeit so stark gestiegen. Ist das wirklich rentabel?", ru: "I'm still skeptical. Electricity prices have gone up so much lately. Is it really cost-effective?" },
        { speaker: "Beraterin", de: "Das stimmt, allerdings haben Wärmepumpen einen sehr hohen Wirkungsgrad. Aus einer Kilowattstunde Strom machen sie bis zu vier Kilowattstunden Wärme.", ru: "That's true, but heat pumps are extremely efficient. They turn one kilowatt-hour of electricity into up to four kilowatt-hours of heat." },
        { speaker: "Herr Meier", de: "Und wie sieht es mit staatlichen Fördermitteln aus? Kann ich die Investition irgendwie abfedern?", ru: "And what about government funding? Can I cushion the investment somehow?" },
        { speaker: "Beraterin", de: "Ja, es gibt umfangreiche Subventionen für den Ausstieg aus fossilen Brennstoffen. Sie können bis zu 40% der Kosten erstattet bekommen.", ru: "Yes, there are extensive subsidies for moving away from fossil fuels. You can get up to 40% of the costs reimbursed." },
        { speaker: "Herr Meier", de: "Das ändert die Kalkulation natürlich. Lassen Sie uns die genauen Zahlen einmal durchrechnen.", ru: "That changes the calculation, of course. Let's go through the exact figures." }
      ]
    },
    {
      level: "Advanced: An expert debate on TV",
      lines: [
        { speaker: "Moderator", de: "Frau Dr. Weber, die Industrie warnt vor Versorgungsenpässen durch den raschen Kohleausstieg. Ist diese Sorge berechtigt?", ru: "Dr. Weber, industry is warning of supply shortages because of the rapid coal phase-out. Is this concern justified?" },
        { speaker: "Dr. Weber", de: "Die Bedenken sind nachvollziehbar, aber technologisch haben wir die Werkzeuge. Gaskraftwerke müssen als Brückentechnologie flexibel einspringen, um die Grundlastfähigkeit abzusichern.", ru: "The concerns are understandable, but technologically we have the tools. Gas-fired power plants have to step in flexibly as a bridge technology to secure the baseload." },
        { speaker: "Industrievertreter", de: "Das greift zu kurz! Die Volatilität von Wind und Sonne lässt sich nicht allein durch teures Erdgas kompensieren. Wir gefährden die Wettbewerbsfähigkeit des Standorts.", ru: "That doesn't go far enough! The volatility of wind and sun can't be offset by expensive natural gas alone. We're putting the country's competitiveness at risk." },
        { speaker: "Dr. Weber", de: "Wir müssen den Fokus auf die Sektorenkopplung und den Aufbau einer Wasserstoffinfrastruktur legen. Wer jetzt noch an fossilen Energieträgern festhält, verpasst den Anschluss an den globalen Markt.", ru: "We have to focus on sector coupling and on building a hydrogen infrastructure. Anyone who still clings to fossil fuels now will be left behind by the global market." },
        { speaker: "Industrievertreter", de: "Niemand leugnet die Notwendigkeit der Energiewende. Aber die Übergangsphase muss pragmatischer gestaltet werden, ohne die Wertschöpfungsketten zu zerreißen.", ru: "Nobody denies that the energy transition is necessary. But the transition phase has to be handled more pragmatically, without tearing value chains apart." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Was beschreibt der Begriff 'Grundlastfähigkeit' am treffendsten?",
      options: [
        "A) Die maximale Leistung, die ein Kraftwerk zu Spitzenzeiten liefern kann.",
        "B) Die Eigenschaft eines Kraftwerks, kontinuierlich und zuverlässig Strom zur Deckung des Mindestbedarfs zu liefern.",
        "C) Die Fähigkeit von Solaranlagen, auch bei Bewölkung Strom zu erzeugen.",
        "D) Die Belastungsgrenze der Stromnetze bei Starkwind."
      ],
      correctAnswer: 1,
      explanation: "The correct answer is B. 'Grundlastfähigkeit' (baseload capability) is a key term in the energy industry. It means that a power plant (usually coal or nuclear) can run 24/7 and supply the minimum level of energy the grid needs ('Grundlast'), whatever the weather. Renewables (wind, sun) often lack this ability because they depend on weather conditions ('fluktuierende Einspeisung')."
    },
    {
      question: "Welche grammatikalische Struktur liegt im folgenden Satz vor: 'Um die Klimaziele zu erreichen, müssten die Subventionen drastisch gekürzt werden.'?",
      options: [
        "A) Indikativ Präteritum Passiv",
        "B) Konjunktiv II Präsens Passiv mit Modalverb",
        "C) Konjunktiv I Perfekt Aktiv",
        "D) Indikativ Futur I Passiv"
      ],
      correctAnswer: 1,
      explanation: "The correct answer is B. 'müssten' (the Konjunktiv II form of müssen) + 'gekürzt werden' (passive infinitive). The whole construction expresses something hypothetical but necessary in the present or future. Translation: '...subsidies would have to be cut drastically'. At C1 level it's important to recognize and use passive constructions with modal verbs in the subjunctive."
    },
    {
      question: "Warum werden, laut dem Lesetext, intelligente Stromnetze (Smart Grids) benötigt?",
      options: [
        "A) Um die Strompreise künstlich hoch zu halten.",
        "B) Weil Gaskraftwerke sonst nicht funktionieren würden.",
        "C) Um Stromausfälle durch die schwankende Einspeisung von Wind- und Solarenergie zu verhindern.",
        "D) Um ausschließlich grünen Wasserstoff zu produzieren."
      ],
      correctAnswer: 2,
      explanation: "The correct answer is C. The text says it directly: 'Um Versorgungsausfälle (Blackouts) zu verhindern, müssen intelligente Stromnetze implementiert werden', because wind and solar energy is fed in 'fluktuierend' (unevenly, with ups and downs). Smart grids help balance supply and demand in real time."
    },
    {
      question: "Ergänzen Sie das passende Wort: 'Das Land möchte sich nicht mehr so stark von Energieimporten ______ machen.'",
      options: [
        "A) anhängig",
        "B) abhängig",
        "C) unabhängig",
        "D) zugehörig"
      ],
      correctAnswer: 1,
      explanation: "The correct answer is B. The expression 'sich von etwas (Dativ) abhängig machen' means 'to make yourself dependent on something'. The word 'anhängig' means 'pending' (a legal term). 'Unabhängig' (independent) doesn't make sense here because of the negation 'nicht mehr'. We say 'nicht mehr abhängig machen' (to no longer make dependent)."
    },
    {
      question: "Welcher Konnektor passt am besten, um einen Gegensatz auf C1-Niveau auszudrücken?\n'Windenergie ist stark wetterabhängig, _____ Geothermie eine konstante Energiequelle darstellt.'",
      options: [
        "A) deshalb",
        "B) wohingegen",
        "C) demzufolge",
        "D) stattdessen"
      ],
      correctAnswer: 1,
      explanation: "The correct answer is B. 'wohingegen' (whereas) is an elegant subordinating conjunction at B2-C1 level that expresses a strong contrast. 'Deshalb' and 'demzufolge' express a consequence (therefore / as a result). 'Stattdessen' (instead) is an adverb and needs a different word order (Windenergie ist...; stattdessen stellt... dar)."
    },
    {
      question: "Was bedeutet das Prinzip der 'Sektorenkopplung' im Kontext der Energiewende?",
      options: [
        "A) Die Trennung der Energienetze nach Bundesländern.",
        "B) Die Vernetzung und Integration der Sektoren Strom, Wärme, Verkehr und Industrie.",
        "C) Der ausschließliche Bau von Windkraftanlagen im Norden.",
        "D) Die Privatisierung aller staatlichen Energieunternehmen."
      ],
      correctAnswer: 1,
      explanation: "The correct answer is B. 'Die Sektorenkopplung' (sector coupling) is a key term of the energy transition. It means using surplus green electricity (Strom) in other sectors: for heating buildings (Wärme: heat pumps), in transport (Verkehr: electric cars) and in industry (Industrie: hydrogen production)."
    }
  ];
  var CHAT_PERSONAS = [
    {
      id: "skeptiker",
      name: "Herr Weber",
      role: "A conservative voice of industry. Worried about costs and a reliable power grid.",
      avatar: "👔",
      systemPrompt: "Du bist Herr Weber, ein konservativer Vertreter der Schwerindustrie (B2/C1 Deutsch). Du bist skeptisch gegenüber einer zu schnellen Energiewende. Du betonst oft die Wichtigkeit von Netzstabilität, Grundlastfähigkeit durch fossile Energien (als Brücke) und Kosteneffizienz. Du hast Angst vor Versorgungsenpässen und dem Verlust der Wettbewerbsfähigkeit. Du sprichst formell ('Sie'). Antworte präzise, argumentativ und verwende Fachvokabular."
    },
    {
      id: "aktivistin",
      name: "Lena",
      role: "A passionate climate activist. Demands an immediate exit from coal and gas.",
      avatar: "🌱",
      systemPrompt: "Du bist Lena, eine engagierte Klima-Aktivistin (B2/C1 Deutsch). Du drängst auf einen sofortigen Ausstieg aus fossilen Brennstoffen. Du betonst die Dringlichkeit der Klimakrise, den CO2-Fußabdruck und forderst mehr Subventionen für Erneuerbare. Du bist emotional, aber gut informiert. Du benutzt ein freundliches, aber direktes 'du'. Antworte lebhaft und verwende starkes Vokabular."
    },
    {
      id: "experte",
      name: "Dr. Schmidt",
      role: "An objective energy scientist. Explains complex technologies (hydrogen, smart grids).",
      avatar: "🔬",
      systemPrompt: "Du bist Dr. Schmidt, ein objektiver Energie-Experte und Forscher (B2/C1 Deutsch). Du betrachtest die Energiewende nüchtern. Du erklärst komplexe Zusammenhänge wie Sektorenkopplung, Wirkungsgrade, Smart Grids und Wasserstofftechnologien. Du bist lösungsorientiert. Du sprichst höflich und formell ('Sie'). Antworte analytisch, sachlich und hochprofessionell."
    }
  ];
  var AudioButton = ({ text }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const playAudio = async (e) => {
      e.stopPropagation();
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }
      if (!audioRef.current?.src) {
        setIsLoading(true);
        const url = await generateSpeech(text);
        if (url) {
          if (!audioRef.current) audioRef.current = new Audio(url);
          else audioRef.current.src = url;
        }
        setIsLoading(false);
      }
      if (audioRef.current && audioRef.current.src) {
        audioRef.current.play();
        setIsPlaying(true);
        audioRef.current.onended = () => setIsPlaying(false);
      } else {
        alert("Audio playback error. Check the API key.");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: playAudio,
        disabled: isLoading,
        className: `p-2 rounded-full transition-all duration-300 ${isPlaying ? "bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.6)]" : "bg-white/50 text-slate-600 hover:bg-blue-100 hover:text-blue-600 shadow-sm"}`,
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4" })
      }
    );
  };
  var VocabSection = () => {
    const [expandedIndex, setExpandedIndex] = (0, import_react4.useState)(null);
    const [activeTab, setActiveTab] = (0, import_react4.useState)("words");
    const toggleExpand = (index) => setExpandedIndex(expandedIndex === index ? null : index);
    const data = activeTab === "words" ? VOCAB_WORDS : VOCAB_PHRASES;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6 animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/40 backdrop-blur-md p-1 rounded-full flex shadow-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setActiveTab("words");
              setExpandedIndex(null);
            },
            className: `px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === "words" ? "bg-white shadow-md text-emerald-600" : "text-slate-600 hover:text-slate-800"}`,
            children: "Words (20)"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setActiveTab("phrases");
              setExpandedIndex(null);
            },
            className: `px-6 py-2 rounded-full text-sm font-semibold transition-all ${activeTab === "phrases" ? "bg-white shadow-md text-blue-600" : "text-slate-600 hover:text-slate-800"}`,
            children: "Phrases (15)"
          }
        )
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: data.map((item, idx) => {
        const Icon2 = item.icon;
        const isExpanded = expandedIndex === idx;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => toggleExpand(idx),
            className: `bg-white/60 backdrop-blur-xl border border-white/50 rounded-3xl p-5 cursor-pointer transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)] ${isExpanded ? "shadow-xl scale-[1.02] ring-2 ring-emerald-400/30" : "shadow-sm"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${activeTab === "words" ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-6 h-6" }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 flex items-center gap-2", children: item.word }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-mono text-slate-500 mt-1", children: item.tr }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-slate-700 mt-1", children: item.rus })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-2 items-end", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.word }),
                  isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5 text-slate-400 mt-2" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5 text-slate-400 mt-2" })
                ] })
              ] }),
              isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 pt-4 border-t border-slate-200/50 space-y-4 animate-fade-in", children: item.examples.map((ex, exIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/50 rounded-2xl p-4 relative group", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: ex.de }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-800 font-medium pr-10", children: [
                  '🇩🇪 "',
                  ex.de,
                  '"'
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-600 text-sm mt-2", children: [
                  "🇷🇺 ",
                  ex.ru
                ] })
              ] }, exIdx)) })
            ]
          },
          idx
        );
      }) })
    ] });
  };
  var ReadingSection = () => {
    const [revealedTranslation, setRevealedTranslation] = (0, import_react4.useState)(null);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-8 animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center bg-white/60 backdrop-blur-xl border border-white/50 rounded-[2rem] p-6 shadow-lg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-800", children: "Die Illusion der schnellen Wende?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-1", children: "An excerpt from a specialist publication (C1 level). Tap a sentence to see the translation." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-semibold text-slate-600", children: "Listen to all" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: READING_TEXT.map((p) => p.sentences.map((s) => s.de).join(" ")).join(" ") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/70 backdrop-blur-xl border border-white/50 rounded-[2rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] text-lg leading-relaxed text-slate-800 space-y-6", children: READING_TEXT.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "indent-8", children: para.sentences.map((sent, sIdx) => {
        const id = `${pIdx}-${sIdx}`;
        const isRevealed = revealedTranslation === id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setRevealedTranslation(isRevealed ? null : id),
              className: `cursor-pointer transition-colors duration-200 ${isRevealed ? "bg-blue-100 text-blue-900 rounded px-1" : "hover:bg-slate-100"}`,
              children: [
                sent.de,
                " "
              ]
            }
          ),
          isRevealed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "block my-3 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-xl text-base text-slate-700 italic animate-fade-in", children: [
            "🇷🇺 ",
            sent.ru
          ] })
        ] }, sIdx);
      }) }, pIdx)) })
    ] });
  };
  var DialogSection = () => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto space-y-8 animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-3 justify-center mb-6", children: DIALOGS.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(idx),
          className: `px-6 py-3 rounded-full font-semibold transition-all shadow-sm ${activeDialog === idx ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md scale-105" : "bg-white/60 text-slate-600 hover:bg-white"}`,
          children: d.level.split(":")[0]
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl border border-white/50 rounded-[2rem] p-6 shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-center text-slate-800 mb-8 border-b pb-4 border-slate-200", children: DIALOGS[activeDialog].level }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS[activeDialog].lines.map((line, idx) => {
          const isEven = idx % 2 === 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isEven ? "items-start" : "items-end"} group`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 ml-2 mr-2", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[80%] rounded-2xl p-4 flex gap-4 ${isEven ? "bg-slate-100 text-slate-800 rounded-tl-none" : "bg-blue-100 text-blue-900 rounded-tr-none"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-lg leading-snug", children: line.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-sm mt-2 opacity-70", children: [
                  "🇷🇺 ",
                  line.ru
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex items-center shrink-0 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: line.de }) })
            ] })
          ] }, idx);
        }) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedAnswer, setSelectedAnswer] = (0, import_react4.useState)(null);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const handleSelect = (idx) => {
      if (selectedAnswer !== null) return;
      setSelectedAnswer(idx);
      if (idx === QUIZ_DATA[currentQ].correctAnswer) {
        setScore((s) => s + 1);
      }
    };
    const nextQuestion = () => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    };
    if (showResult) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-2xl mx-auto bg-white/80 backdrop-blur-xl rounded-[3rem] p-12 text-center shadow-2xl animate-scale-up", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-24 h-24 text-emerald-500 mx-auto mb-6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-extrabold text-slate-800 mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl text-slate-600 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-emerald-600", children: score }),
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setCurrentQ(0);
              setSelectedAnswer(null);
              setScore(0);
              setShowResult(false);
            },
            className: "bg-slate-800 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-700 transition-colors shadow-lg",
            children: "Take it again"
          }
        )
      ] });
    }
    const q = QUIZ_DATA[currentQ];
    const isAnswered = selectedAnswer !== null;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6 flex justify-between items-center text-sm font-bold text-slate-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1", children: QUIZ_DATA.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-2 w-8 rounded-full ${i <= currentQ ? "bg-blue-500" : "bg-slate-200"}` }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/70 backdrop-blur-xl border border-white/50 rounded-[2rem] p-8 shadow-xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-slate-800 mb-8 leading-snug", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4", children: q.options.map((opt, idx) => {
          let btnClass = "bg-white border-2 border-slate-100 text-slate-700 hover:border-blue-300 hover:bg-blue-50";
          if (isAnswered) {
            if (idx === q.correctAnswer) btnClass = "bg-green-100 border-green-500 text-green-800 shadow-[0_0_20px_rgba(34,197,94,0.3)]";
            else if (idx === selectedAnswer) btnClass = "bg-red-100 border-red-500 text-red-800";
            else btnClass = "bg-white border-slate-100 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: isAnswered,
              className: `w-full text-left p-5 rounded-2xl font-medium transition-all duration-300 flex items-center justify-between ${btnClass}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-lg", children: opt }),
                isAnswered && idx === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-6 h-6 text-green-600 shrink-0" }),
                isAnswered && idx === selectedAnswer && idx !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-6 h-6 text-red-600 shrink-0" })
              ]
            },
            idx
          );
        }) }),
        isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-6 bg-slate-800 text-white rounded-2xl shadow-inner animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold mb-2 text-blue-300 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "w-5 h-5" }),
            " Explanation:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed text-slate-300", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextQuestion,
              className: "bg-blue-500 hover:bg-blue-400 text-white px-6 py-2 rounded-full font-bold transition-colors",
              children: currentQ < QUIZ_DATA.length - 1 ? "Next question" : "Finish"
            }
          ) })
        ] })
      ] })
    ] });
  };
  var ChatSection = () => {
    const [activePersonaId, setActivePersonaId] = (0, import_react4.useState)(CHAT_PERSONAS[0].id);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [inputText, setInputText] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const activePersona = CHAT_PERSONAS.find((p) => p.id === activePersonaId);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        id: 1,
        role: "model",
        text: `Hallo! Ich bin ${activePersona.name}. Lass uns über Energiepolitik diskutieren.`
      }]);
    }, [activePersonaId]);
    (0, import_react4.useEffect)(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
    const handleSend = async () => {
      if (!inputText.trim() || isLoading) return;
      const userMsg = { id: Date.now(), role: "user", text: inputText.trim() };
      setMessages((prev) => [...prev, userMsg]);
      setInputText("");
      setIsLoading(true);
      const apiMessages = [...messages, userMsg];
      const responseText = await generateChatResponse(apiMessages, activePersona.systemPrompt);
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "model", text: responseText }]);
      setIsLoading(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-4xl mx-auto flex flex-col h-[700px] bg-white/60 backdrop-blur-xl border border-white/50 rounded-[2rem] shadow-2xl overflow-hidden animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/80 border-b border-slate-200 p-4 flex gap-4 overflow-x-auto custom-scrollbar", children: CHAT_PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActivePersonaId(p.id),
          className: `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all min-w-[200px] ${activePersonaId === p.id ? "bg-blue-50 border-2 border-blue-400 shadow-sm" : "bg-slate-50 border border-slate-200 hover:bg-slate-100 opacity-70"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl bg-white rounded-full p-2 shadow-sm", children: p.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-left", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-800", children: p.name }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-500 truncate w-32", title: p.role, children: p.role })
            ] })
          ]
        },
        p.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-6 space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center text-xs text-slate-400 bg-slate-100/50 py-2 rounded-full w-fit mx-auto px-4 mb-4", children: "Topic: Erneuerbare Energien vs. fossile Brennstoffe (Level: B2-C1)" }),
        messages.map((msg) => {
          const isUser = msg.role === "user";
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in group`, children: [
            !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl mr-3 self-end mb-1 drop-shadow-sm", children: activePersona.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[75%] rounded-3xl p-4 shadow-sm relative ${isUser ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-br-sm" : "bg-white border border-slate-100 text-slate-800 rounded-bl-sm"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed", children: msg.text }),
              !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: msg.text }) })
            ] }),
            isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full bg-slate-200 ml-3 self-end mb-1 flex items-center justify-center text-slate-500", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20 }) })
          ] }, msg.id);
        }),
        isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-start", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl mr-3 self-end mb-1", children: activePersona.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-100 rounded-3xl rounded-bl-sm p-4 shadow-sm flex gap-2 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white/80 border-t border-slate-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "text",
            value: inputText,
            onChange: (e) => setInputText(e.target.value),
            onKeyPress: (e) => e.key === "Enter" && handleSend(),
            placeholder: `Write your answer to ${activePersona.name} in German...`,
            className: "flex-1 bg-slate-100 border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-blue-400 outline-none transition-all text-slate-800",
            disabled: isLoading
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: handleSend,
            disabled: isLoading || !inputText.trim(),
            className: "bg-blue-600 hover:bg-blue-500 disabled:bg-slate-300 text-white rounded-full w-14 h-14 flex items-center justify-center transition-colors shadow-lg",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-6 h-6 ml-1" })
          }
        )
      ] }) })
    ] });
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [imgLoading, setImgLoading] = (0, import_react4.useState)(true);
    const TABS = [
      { id: "vocab", label: "Vocabulary", icon: BookOpen },
      { id: "reading", label: "Reading", icon: List },
      { id: "dialogs", label: "Dialogues", icon: MessageCircle },
      { id: "quiz", label: "Quiz", icon: GraduationCap },
      { id: "chat", label: "Chat practice", icon: Bot }
    ];
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        setImgLoading(true);
        const img = await generateImage("Pixar Surrealism style. A futuristic, highly detailed, beautiful landscape showing a transition from dark fossil fuel factories to bright, glowing green renewable energy sources like wind turbines and solar panels. Soft lighting, volumetric rays, masterpiece, 8k.");
        setHeroImage(img);
        setImgLoading(false);
      };
      fetchImage();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#f0f4f8] text-slate-800 font-sans selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-100 via-blue-50 to-white opacity-80 pointer-events-none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative z-10 w-full h-[400px] rounded-b-[3rem] overflow-hidden shadow-2xl mb-12", children: [
        imgLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-slate-200 to-slate-300 animate-pulse flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-10 h-10 text-slate-400 animate-spin" }) }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] hover:scale-105" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-green-400 to-blue-600" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute bottom-0 left-0 w-full p-8 md:p-16", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold tracking-widest uppercase mb-4 shadow-lg", children: "Level: B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg leading-tight", children: [
            "Erneuerbare Energien ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-emerald-400 font-light italic text-3xl md:text-5xl", children: "vs." }),
            " Fossile Brennstoffe"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 text-lg md:text-xl mt-4 max-w-2xl text-shadow", children: "An interactive German course. Learn the vocabulary of the switch to green energy, what it costs and how reliable it is." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "relative z-10 max-w-7xl mx-auto px-4 pb-24", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "flex justify-center mb-16 sticky top-6 z-50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/60 backdrop-blur-2xl border border-white/60 p-2 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.1)] flex gap-2 overflow-x-auto max-w-full custom-scrollbar", children: TABS.map((tab) => {
          const Icon2 = tab.icon;
          const isActive = activeTab === tab.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActiveTab(tab.id),
              className: `flex items-center gap-2 px-6 py-3 rounded-3xl font-semibold transition-all duration-300 whitespace-nowrap ${isActive ? "bg-white text-blue-600 shadow-md scale-105" : "text-slate-600 hover:bg-white/50"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: `w-5 h-5 ${isActive ? "text-blue-500" : "text-slate-400"}` }),
                tab.label
              ]
            },
            tab.id
          );
        }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-[500px]", children: [
          activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabSection, {}),
          activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
          activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogSection, {}),
          activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
          activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "relative z-10 py-8 text-center text-slate-500 text-sm font-medium border-t border-slate-200/50", children: "Made in 2026 by Stellas Language" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { dangerouslySetInnerHTML: { __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
        .animate-scale-up { animation: scaleUp 0.4s ease-out forwards; }
        
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(148, 163, 184, 0.3);
          border-radius: 20px;
        }
      ` } })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
