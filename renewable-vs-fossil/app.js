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
    if (!API_KEY) return "API ключ не настроен. Пожалуйста, добавьте ключ для работы чата.";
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
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Извините, произошла ошибка генерации.";
    } catch (e) {
      console.error("Chat generation failed:", e);
      return "Ошибка соединения с сервером. Попробуйте еще раз.";
    }
  };
  var VOCAB_WORDS = [
    { word: "die Nachhaltigkeit", tr: "[ˈnaːxˌhaltɪçkaɪ̯t]", rus: "устойчивое развитие / экологичность", icon: Leaf, examples: [{ de: "Die Nachhaltigkeit muss im Zentrum unserer langfristigen Energiestrategie stehen.", ru: "Устойчивое развитие должно находиться в центре нашей долгосрочной энергетической стратегии." }] },
    { word: "die Energieversorgung", tr: "[enɛʁˈɡiːfɛɐ̯ˌzɔʁɡʊŋ]", rus: "энергоснабжение", icon: Zap, examples: [{ de: "Eine sichere Energieversorgung ist das Rückgrat einer funktionierenden Wirtschaft.", ru: "Надежное энергоснабжение является основой функционирующей экономики." }] },
    { word: "die Einspeisevergütung", tr: "[ˈaɪ̯nʃpaɪ̯zəfɛɐ̯ˌɡyːtʊŋ]", rus: "тариф на поставку электроэнергии в сеть", icon: DollarSign, examples: [{ de: "Die Senkung der Einspeisevergütung hat zu einem Rückgang der Investitionen in Solaranlagen geführt.", ru: "Снижение тарифа на поставку электроэнергии в сеть привело к спаду инвестиций в солнечные установки." }] },
    { word: "der Ausstieg", tr: "[ˈaʊ̯sˌʃtiːk]", rus: "отказ / выход (из программы)", icon: Activity, examples: [{ de: "Der schrittweise Ausstieg aus der Kohleverstromung ist gesetzlich verankert.", ru: "Постепенный отказ от угольной генерации закреплен законодательно." }] },
    { word: "die Netzstabilität", tr: "[ˈnɛt͡sʃtabiliˌtɛːt]", rus: "стабильность электросети", icon: ShieldCheck, examples: [{ de: "Um die Netzstabilität zu gewährleisten, bedarf es intelligenter Stromnetze (Smart Grids).", ru: "Для обеспечения стабильности сети требуются интеллектуальные электросети." }] },
    { word: "fluktuierend", tr: "[flʊktuˈiːʁənt]", rus: "колеблющийся / нестабильный", icon: TrendingUp, examples: [{ de: "Wind- und Sonnenenergie sind naturgemäß fluktuierende Energiequellen.", ru: "Энергия ветра и солнца по своей природе являются нестабильными источниками энергии." }] },
    { word: "die Grundlastfähigkeit", tr: "[ˈɡʁʊntlastˌfɛːɪçkaɪ̯t]", rus: "способность нести базовую нагрузку", icon: Factory, examples: [{ de: "Atomkraftwerke wurden traditionell wegen ihrer hohen Grundlastfähigkeit geschätzt.", ru: "Атомные электростанции традиционно ценились за их высокую способность обеспечивать базовую нагрузку." }] },
    { word: "der CO2-Fußabdruck", tr: "[t͡seːoːˈt͡svaɪ̯ ˈfuːsʔapˌdʁʊk]", rus: "углеродный след", icon: Globe, examples: [{ de: "Unternehmen sind zunehmend bestrebt, ihren CO2-Fußabdruck drastisch zu reduzieren.", ru: "Компании все больше стремятся к радикальному сокращению своего углеродного следа." }] },
    { word: "die Energiewende", tr: "[enɛʁˈɡiːˌvɛndə]", rus: "энергетический переход", icon: Activity, examples: [{ de: "Die Energiewende ist eine gesamtgesellschaftliche Aufgabe von enormer Tragweite.", ru: "Энергетический переход – это задача всего общества, имеющая колоссальное значение." }] },
    { word: "der Wirkungsgrad", tr: "[ˈvɪʁkʊŋsˌɡʁaːt]", rus: "коэффициент полезного действия (КПД)", icon: Activity, examples: [{ de: "Moderne Gaskraftwerke weisen einen deutlich höheren Wirkungsgrad auf als alte Kohlekraftwerke.", ru: "Современные газовые электростанции демонстрируют значительно более высокий КПД, чем старые угольные." }] },
    { word: "die Windkraftanlage", tr: "[ˈvɪntkʁaftʔanˌlaːɡə]", rus: "ветряная установка", icon: Wind, examples: [{ de: "Der Bau neuer Windkraftanlagen scheitert oft an langwierigen Genehmigungsverfahren.", ru: "Строительство новых ветроустановок часто срывается из-за затяжных процедур согласования." }] },
    { word: "die Photovoltaik", tr: "[fotovɔlˈtaːɪk]", rus: "фотовольтаика / солнечная энергетика", icon: Sun, examples: [{ de: "Die Preise für Photovoltaik-Module sind auf dem Weltmarkt drastisch gefallen.", ru: "Цены на фотоэлектрические модули на мировом рынке резко упали." }] },
    { word: "die Speicherkapazität", tr: "[ˈʃpaɪ̯çɐkapat͡siˌtɛːt]", rus: "емкость накопителей", icon: Battery, examples: [{ de: "Der Ausbau der Speicherkapazitäten hinkt dem Ausbau der Erneuerbaren hinterher.", ru: "Развитие мощностей по хранению энергии отстает от развития возобновляемых источников." }] },
    { word: "die Subvention", tr: "[zʊpvɛnˈt͡si̯oːn]", rus: "субсидия / дотация", icon: DollarSign, examples: [{ de: "Die Streichung klimaschädlicher Subventionen wird von Experten vehement gefordert.", ru: "Эксперты настойчиво требуют отмены субсидий, наносящих вред климату." }] },
    { word: "die Treibhausgasemission", tr: "[ˈtʁaɪ̯phaʊ̯sɡaːsʔɛmɪˌsi̯oːn]", rus: "выбросы парниковых газов", icon: TriangleExclamationPoint, examples: [{ de: "Um das 1,5-Grad-Ziel zu erreichen, müssen die Treibhausgasemissionen drastisch sinken.", ru: "Для достижения цели в 1,5 градуса выбросы парниковых газов должны резко сократиться." }] },
    { word: "der Versorgungsengpass", tr: "[fɛɐ̯ˈzɔʁɡʊŋsˌʔɛŋpas]", rus: "дефицит снабжения / перебои", icon: TriangleExclamationPoint, examples: [{ de: "Im Winter befürchteten einige Industrievertreter schwerwiegende Versorgungsengpässe.", ru: "Зимой некоторые представители промышленности опасались серьезных перебоев в снабжении." }] },
    { word: "die Kosteneffizienz", tr: "[ˈkɔstn̩ʔɛfiˌt͡si̯ɛnt͡s]", rus: "экономическая эффективность", icon: TrendingUp, examples: [{ de: "Bei der Ausschreibung neuer Projekte ist die Kosteneffizienz ein entscheidendes Kriterium.", ru: "При проведении тендеров на новые проекты экономическая эффективность является решающим критерием." }] },
    { word: "die Wertschöpfungskette", tr: "[ˈveːɐ̯tʃœpfʊŋsˌkɛtə]", rus: "цепочка создания стоимости", icon: List, examples: [{ de: "Die gesamte Wertschöpfungskette der Batterieproduktion soll nach Europa geholt werden.", ru: "Всю цепочку создания стоимости производства батарей планируется перенести в Европу." }] },
    { word: "der Strommarkt", tr: "[ˈʃtʁoːmˌmaʁkt]", rus: "рынок электроэнергии", icon: Activity, examples: [{ de: "Das Design des europäischen Strommarktes (Merit-Order-Prinzip) steht derzeit auf dem Prüfstand.", ru: "Дизайн европейского рынка электроэнергии (принцип merit-order) в настоящее время пересматривается." }] },
    { word: "die Sektorenkopplung", tr: "[zɛkˈtoːʁənˌkɔplʊŋ]", rus: "объединение секторов (энергетики, транспорта, промышленности)", icon: Activity, examples: [{ de: "Die Sektorenkopplung gilt als Schlüssel für eine erfolgreiche Dekarbonisierung.", ru: "Объединение секторов считается ключом к успешной декарбонизации." }] }
  ];
  var VOCAB_PHRASES = [
    { word: "auf erneuerbare Energien umsteigen", tr: "[aʊ̯f ɛɐ̯ˈnɔɪ̯ɐbaːʁə enɛʁˈɡiːən ˈʊmˌʃtaɪ̯ɡn̩]", rus: "перейти на возобновляемые источники энергии", icon: Zap, examples: [{ de: "Immer mehr private Haushalte entscheiden sich dafür, komplett auf erneuerbare Energien umzusteigen.", ru: "Все больше частных домохозяйств решают полностью перейти на возобновляемые источники энергии." }] },
    { word: "fossile Brennstoffe subventionieren", tr: "[fɔˈsiːlə ˈbʁɛnˌʃtɔfə zʊpvɛnt͡si̯oˈniːʁən]", rus: "субсидировать ископаемое топливо", icon: DollarSign, examples: [{ de: "Es ist ein Widerspruch, Klimaziele zu setzen und gleichzeitig fossile Brennstoffe zu subventionieren.", ru: "Ставить климатические цели и одновременно субсидировать ископаемое топливо – это противоречие." }] },
    { word: "den Ausbau vorantreiben", tr: "[deːn ˈaʊ̯sbaʊ̯ foˈʁanˌtʁaɪ̯bn̩]", rus: "форсировать/ускорять развитие", icon: TrendingUp, examples: [{ de: "Die Regierung verspricht, den Ausbau der Windenergie massiv voranzutreiben.", ru: "Правительство обещает масштабно форсировать развитие ветроэнергетики." }] },
    { word: "Abhängigkeiten verringern", tr: "[ˈapˌhɛŋɪçkaɪ̯tən fɛɐ̯ˈʁɪŋɐn]", rus: "снижать зависимости", icon: ShieldCheck, examples: [{ de: "Durch die Förderung heimischer Energieträger sollen geopolitische Abhängigkeiten verringert werden.", ru: "За счет поддержки отечественных энергоносителей планируется снизить геополитические зависимости." }] },
    { word: "Klimaziele erreichen", tr: "[ˈkliːmaˌt͡siːlə ɛɐ̯ˈʁaɪ̯çn̩]", rus: "достигать климатических целей", icon: Globe, examples: [{ de: "Um die gesteckten Klimaziele zu erreichen, sind drastische Maßnahmen unumgänglich.", ru: "Чтобы достичь поставленных климатических целей, радикальные меры неизбежны." }] },
    { word: "Schwankungen ausgleichen", tr: "[ˈʃvaŋkʊŋən ˈaʊ̯sˌɡlaɪ̯çn̩]", rus: "сглаживать колебания", icon: Activity, examples: [{ de: "Gaskraftwerke können flexibel eingesetzt werden, um Schwankungen im Stromnetz auszugleichen.", ru: "Газовые электростанции могут гибко использоваться для сглаживания колебаний в электросети." }] },
    { word: "wettbewerbsfähig bleiben", tr: "[ˈvɛtbəvɛʁpsˌfɛːɪç ˈblaɪ̯bn̩]", rus: "оставаться конкурентоспособным", icon: TrendingUp, examples: [{ de: "Die Industrie fordert einen günstigen Industriestrompreis, um international wettbewerbsfähig zu bleiben.", ru: "Промышленность требует льготной цены на электроэнергию для предприятий, чтобы оставаться конкурентоспособной на международном уровне." }] },
    { word: "die Versorgungssicherheit gewährleisten", tr: "[diː fɛɐ̯ˈzɔʁɡʊŋsˌzɪçɐhaɪ̯t ɡəˈvɛːɐ̯ˌlaɪ̯stn̩]", rus: "обеспечивать надежность снабжения", icon: ShieldCheck, examples: [{ de: "Oberste Priorität hat es, die Versorgungssicherheit auch in strengen Wintern zu gewährleisten.", ru: "Главный приоритет – обеспечить надежность снабжения даже суровыми зимами." }] },
    { word: "den CO2-Ausstoß drosseln", tr: "[deːn t͡seːoːˈt͡svaɪ̯ ˈaʊ̯sˌʃtoːs ˈdʁɔsl̩n]", rus: "сокращать выбросы CO2", icon: Leaf, examples: [{ de: "Die Einführung eines höheren CO2-Preises soll den Ausstoß maßgeblich drosseln.", ru: "Введение более высокой цены на CO2 призвано существенно сократить выбросы." }] },
    { word: "eine Übergangsphase gestalten", tr: "[ˈaɪ̯nə ˈyːbɐɡaŋsˌfaːzə ɡəˈʃtaltn̩]", rus: "организовать переходный период", icon: Activity, examples: [{ de: "Erdgas wird oft als Brückentechnologie bezeichnet, um die Übergangsphase zu gestalten.", ru: "Природный газ часто называют переходной технологией для организации переходного периода." }] },
    { word: "auf dem Vormarsch sein", tr: "[aʊ̯f deːm ˈfoːɐ̯maʁʃ zaɪ̯n]", rus: "быть на подъеме / набирать популярность", icon: TrendingUp, examples: [{ de: "Grüner Wasserstoff ist als Energieträger der Zukunft auf dem Vormarsch.", ru: "Зеленый водород набирает популярность как энергоноситель будущего." }] },
    { word: "mit Herausforderungen verbunden sein", tr: "[mɪt hɛˈʁaʊ̯sfɔʁdəʁʊŋən fɛɐ̯ˈbʊndn̩ zaɪ̯n]", rus: "быть сопряженным с проблемами/вызовами", icon: TriangleExclamationPoint, examples: [{ de: "Der Netzausbau ist mit erheblichen bürokratischen und finanziellen Herausforderungen verbunden.", ru: "Расширение сетей сопряжено со значительными бюрократическими и финансовыми вызовами." }] },
    { word: "den Strombedarf decken", tr: "[deːn ˈʃtʁoːmbeˌdaʁf ˈdɛkn̩]", rus: "покрывать потребность в электроэнергии", icon: Zap, examples: [{ de: "An sehr sonnigen Tagen können erneuerbare Energien teilweise den gesamten Strombedarf decken.", ru: "В очень солнечные дни возобновляемые источники энергии могут частично покрывать всю потребность в электроэнергии." }] },
    { word: "wirtschaftliche Anreize schaffen", tr: "[ˈvɪʁtʃaftlɪçə ˈanˌʁaɪ̯t͡sə ˈʃafn̩]", rus: "создавать экономические стимулы", icon: DollarSign, examples: [{ de: "Der Staat muss wirtschaftliche Anreize schaffen, damit Hausbesitzer energetisch sanieren.", ru: "Государство должно создать экономические стимулы, чтобы домовладельцы проводили энергетическую модернизацию." }] },
    { word: "Kosten auf die Verbraucher abwälzen", tr: "[ˈkɔstn̩ aʊ̯f diː fɛɐ̯ˈbʁaʊ̯xɐ ˈapˌvɛlt͡sn̩]", rus: "перекладывать затраты на потребителей", icon: TriangleExclamationPoint, examples: [{ de: "Es besteht die Gefahr, dass die Energiekonzerne die gestiegenen Kosten auf die Endverbraucher abwälzen.", ru: "Существует опасность, что энергетические концерны переложат возросшие затраты на конечных потребителей." }] }
  ];
  var READING_TEXT = [
    {
      paragraph: 1,
      sentences: [
        { de: "Die globale Energiewende markiert einen tiefgreifenden Paradigmenwechsel, der weit über den bloßen Austausch von Energiequellen hinausgeht.", ru: "Глобальный энергетический переход знаменует собой глубокую смену парадигмы, которая выходит далеко за рамки простой замены источников энергии." },
        { de: "Es handelt sich um eine strukturelle Transformation der gesamten Volkswirtschaft, angetrieben von der zwingenden Notwendigkeit, den Klimawandel einzudämmen.", ru: "Речь идет о структурной трансформации всей национальной экономики, движимой настоятельной необходимостью сдерживания изменения климата." },
        { de: "Während fossile Brennstoffe wie Kohle, Erdöl und Erdgas das industrielle Zeitalter befeuerten, sind ihre negativen Externalitäten – allen voran massive Treibhausgasemissionen – heute nicht mehr tragbar.", ru: "В то время как ископаемые виды топлива, такие как уголь, нефть и природный газ, подпитывали индустриальную эпоху, их негативные внешние эффекты – прежде всего масштабные выбросы парниковых газов – сегодня больше не являются приемлемыми." }
      ]
    },
    {
      paragraph: 2,
      sentences: [
        { de: "Eine der größten technischen Herausforderungen beim Ausbau erneuerbarer Energien liegt in der Aufrechterhaltung der Netzstabilität.", ru: "Одной из величайших технических проблем при расширении использования возобновляемых источников энергии является поддержание стабильности сети." },
        { de: "Da Wind- und Solarenergie naturgemäß fluktuierend einspeisen – also stark wetter- und tageszeitabhängig sind –, fehlt ihnen die traditionelle Grundlastfähigkeit.", ru: "Поскольку ветровая и солнечная энергия по своей природе подаются с колебаниями (то есть сильно зависят от погоды и времени суток), им не хватает традиционной способности обеспечивать базовую нагрузку." },
        { de: "Um Versorgungsausfälle, sogenannte Blackouts, zu verhindern, müssen intelligente Stromnetze (Smart Grids) implementiert und die Sektorenkopplung massiv vorangetrieben werden.", ru: "Чтобы предотвратить перебои в снабжении, так называемые блэкауты, необходимо внедрять интеллектуальные энергосети (Smart Grids) и масштабно форсировать объединение секторов." }
      ]
    },
    {
      paragraph: 3,
      sentences: [
        { de: "Ökonomisch betrachtet vollzieht sich derzeit ein bemerkenswerter Wandel in der Kosteneffizienz.", ru: "С экономической точки зрения в настоящее время происходит заметный сдвиг в рентабельности." },
        { de: "Noch vor einem Jahrzehnt waren Photovoltaik- und Windkraftanlagen stark auf staatliche Subventionen und Einspeisevergütungen angewiesen, um überhaupt rentabel zu wirtschaften.", ru: "Еще десять лет назад фотоэлектрические и ветровые установки сильно зависели от государственных субсидий и тарифов на подачу электроэнергии в сеть, чтобы вообще функционировать рентабельно." },
        { de: "Heute jedoch sind die Gestehungskosten für Ökostrom derart gesunken, dass sie fossile Energieträger auf dem freien Markt zunehmend unterbieten, was Investitionen aus dem Privatsektor in beispiellosem Ausmaß anzieht.", ru: "Однако сегодня нормированная стоимость экологически чистой электроэнергии упала настолько, что она все чаще стоит дешевле ископаемых энергоносителей на свободном рынке, что привлекает беспрецедентные объемы инвестиций из частного сектора." }
      ]
    },
    {
      paragraph: 4,
      sentences: [
        { de: "Trotz dieses Preisverfalls bleibt die Speicherung von überschüssiger Energie der kritische Flaschenhals der Transformation.", ru: "Несмотря на это падение цен, хранение избыточной энергии остается критически узким местом трансформации." },
        { de: "Kurzfristige Schwankungen können durch Batteriegroßspeicher gepuffert werden, für die saisonale Speicherung – etwa vom sonnenreichen Sommer in den sonnenarmen Winter – ruhen die Hoffnungen auf grünem Wasserstoff.", ru: "Краткосрочные колебания могут быть сглажены с помощью крупных аккумуляторных батарей, а вот для сезонного хранения – например, с солнечного лета на бедную солнцем зиму – надежды возлагаются на зеленый водород." },
        { de: "Die Etablierung einer funktionierenden Wasserstoff-Wertschöpfungskette erfordert jedoch noch massive technologische Durchbrüche und gewaltige infrastrukturelle Investitionen.", ru: "Однако создание функционирующей цепочки создания стоимости водорода все еще требует масштабных технологических прорывов и колоссальных инфраструктурных инвестиций." }
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Базовый: Беседа соседей о солнечных панелях",
      lines: [
        { speaker: "Anna", de: "Sag mal, Thomas, lohnen sich eure neuen Solaranlagen auf dem Dach eigentlich?", ru: "Скажи-ка, Томас, а ваши новые солнечные панели на крыше вообще окупаются?" },
        { speaker: "Thomas", de: "Absolut! Am Anfang waren die Investitionskosten natürlich hoch, aber wir sparen jetzt monatlich enorm viel bei der Stromrechnung.", ru: "Абсолютно! Поначалу инвестиционные затраты были, конечно, высокими, но теперь мы ежемесячно сильно экономим на счетах за электричество." },
        { speaker: "Anna", de: "Und was passiert, wenn die Sonne mal ein paar Tage nicht scheint?", ru: "А что происходит, когда солнце не светит пару дней?" },
        { speaker: "Thomas", de: "Wir haben einen Batteriespeicher im Keller installiert. Der puffert die Energie für die Nacht oder bewölkte Tage.", ru: "Мы установили аккумулятор в подвале. Он буферизует энергию на ночь или для пасмурных дней." },
        { speaker: "Anna", de: "Das klingt vernünftig. Bekommt ihr dafür noch eine Einspeisevergütung?", ru: "Звучит разумно. Вы еще получаете за это тариф за подачу в сеть?" },
        { speaker: "Thomas", de: "Ja, aber die ist nicht mehr so hoch wie früher. Der Eigenverbrauch ist heutzutage wesentlich lukrativer.", ru: "Да, но он уже не такой высокий, как раньше. Собственное потребление в наши дни значительно выгоднее." }
      ]
    },
    {
      level: "Средний: Консультация по энергосбережению",
      lines: [
        { speaker: "Beraterin", de: "Guten Tag Herr Meier. Wenn Sie Ihre alte Ölheizung austauschen, rate ich Ihnen dringend zu einer Wärmepumpe.", ru: "Добрый день, господин Майер. Если вы меняете старое масляное отопление, я настоятельно рекомендую вам тепловой насос." },
        { speaker: "Herr Meier", de: "Ich bin da noch skeptisch. Die Strompreise sind doch in letzter Zeit so stark gestiegen. Ist das wirklich rentabel?", ru: "Я все еще настроен скептически. Цены на электроэнергию ведь в последнее время так сильно выросли. Это действительно рентабельно?" },
        { speaker: "Beraterin", de: "Das stimmt, allerdings haben Wärmepumpen einen sehr hohen Wirkungsgrad. Aus einer Kilowattstunde Strom machen sie bis zu vier Kilowattstunden Wärme.", ru: "Это правда, однако тепловые насосы имеют очень высокий КПД. Из одного киловатт-часа электроэнергии они производят до четырех киловатт-часов тепла." },
        { speaker: "Herr Meier", de: "Und wie sieht es mit staatlichen Fördermitteln aus? Kann ich die Investition irgendwie abfedern?", ru: "А как насчет государственных субсидий? Могу ли я как-то смягчить инвестиции?" },
        { speaker: "Beraterin", de: "Ja, es gibt umfangreiche Subventionen für den Ausstieg aus fossilen Brennstoffen. Sie können bis zu 40% der Kosten erstattet bekommen.", ru: "Да, существуют обширные субсидии за отказ от ископаемого топлива. Вы можете получить возмещение до 40% затрат." },
        { speaker: "Herr Meier", de: "Das ändert die Kalkulation natürlich. Lassen Sie uns die genauen Zahlen einmal durchrechnen.", ru: "Это, конечно, меняет расчет. Давайте-ка просчитаем точные цифры." }
      ]
    },
    {
      level: "Сложный: Экспертная дискуссия на ТВ",
      lines: [
        { speaker: "Moderator", de: "Frau Dr. Weber, die Industrie warnt vor Versorgungsenpässen durch den raschen Kohleausstieg. Ist diese Sorge berechtigt?", ru: "Доктор Вебер, промышленность предупреждает о перебоях в снабжении из-за быстрого отказа от угля. Обосновано ли это беспокойство?" },
        { speaker: "Dr. Weber", de: "Die Bedenken sind nachvollziehbar, aber technologisch haben wir die Werkzeuge. Gaskraftwerke müssen als Brückentechnologie flexibel einspringen, um die Grundlastfähigkeit abzusichern.", ru: "Опасения понятны, но технологически у нас есть инструменты. Газовые электростанции должны гибко подключаться в качестве переходной технологии, чтобы обеспечить способность нести базовую нагрузку." },
        { speaker: "Industrievertreter", de: "Das greift zu kurz! Die Volatilität von Wind und Sonne lässt sich nicht allein durch teures Erdgas kompensieren. Wir gefährden die Wettbewerbsfähigkeit des Standorts.", ru: "Это слишком узкий взгляд! Волатильность ветра и солнца нельзя компенсировать одним лишь дорогим природным газом. Мы ставим под угрозу конкурентоспособность нашего региона." },
        { speaker: "Dr. Weber", de: "Wir müssen den Fokus auf die Sektorenkopplung und den Aufbau einer Wasserstoffinfrastruktur legen. Wer jetzt noch an fossilen Energieträgern festhält, verpasst den Anschluss an den globalen Markt.", ru: "Мы должны сосредоточиться на объединении секторов и создании водородной инфраструктуры. Тот, кто сейчас все еще цепляется за ископаемые энергоносители, упустит возможность интеграции в глобальный рынок." },
        { speaker: "Industrievertreter", de: "Niemand leugnet die Notwendigkeit der Energiewende. Aber die Übergangsphase muss pragmatischer gestaltet werden, ohne die Wertschöpfungsketten zu zerreißen.", ru: "Никто не отрицает необходимости энергетического перехода. Но переходная фаза должна быть организована более прагматично, без разрыва цепочек создания стоимости." }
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
      explanation: "Правильный ответ B. 'Grundlastfähigkeit' (способность нести базовую нагрузку) – это ключевой термин в энергетике. Он означает способность электростанции (обычно угольной или атомной) работать непрерывно 24/7, обеспечивая минимальный необходимый уровень энергии ('Grundlast') в сети, независимо от погоды. Возобновляемым источникам (ветру, солнцу) этой способности часто не хватает из-за их зависимости от погодных условий ('fluktuierende Einspeisung')."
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
      explanation: "Правильный ответ B. 'müssten' (форма Konjunktiv II от müssen) + 'gekürzt werden' (инфинитив пассива). Вся конструкция выражает нереальное, но желательное действие в настоящем/будущем времени с оттенком долженствования. Перевод: '...субсидии должны были бы быть радикально сокращены'. На уровне C1 важно уметь распознавать и использовать пассивные конструкции с модальными глаголами в сослагательном наклонении."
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
      explanation: "Правильный ответ C. В тексте прямо сказано: 'Um Versorgungsausfälle (Blackouts) zu verhindern, müssen intelligente Stromnetze implementiert werden', так как энергия ветра и солнца подается 'fluktuierend' (нестабильно, с колебаниями). Умные сети помогают балансировать спрос и предложение в реальном времени."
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
      explanation: "Правильный ответ B. Выражение 'sich von etwas (Dativ) abhängig machen' означает 'ставить себя в зависимость от чего-либо'. Слово 'anhängig' означает 'находящийся на рассмотрении' (юридический термин). 'Unabhängig' (независимый) не подходит по смыслу, так как стоит отрицание 'nicht mehr'. Мы говорим 'nicht mehr abhängig machen' (больше не ставить в зависимость)."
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
      explanation: "Правильный ответ B. 'wohingegen' (в то время как / тогда как) – это элегантный подчинительный союз уровня B2-C1 для выражения сильного контраста. 'Deshalb' и 'demzufolge' выражают следствие (поэтому/вследствие этого). 'Stattdessen' (вместо этого) является наречием и требует другого порядка слов (Windenergie ist...; stattdessen stellt... dar)."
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
      explanation: "Правильный ответ B. 'Die Sektorenkopplung' (объединение секторов) – важнейший термин энергоперехода. Он означает использование излишков зеленого электричества (Strom) в других секторах: для обогрева зданий (Wärme - через тепловые насосы), на транспорте (Verkehr - электромобили) и в промышленности (Industrie - производство водорода)."
    }
  ];
  var CHAT_PERSONAS = [
    {
      id: "skeptiker",
      name: "Herr Weber",
      role: "Консервативный представитель промышленности. Озабочен затратами и надежностью электросетей.",
      avatar: "👔",
      systemPrompt: "Du bist Herr Weber, ein konservativer Vertreter der Schwerindustrie (B2/C1 Deutsch). Du bist skeptisch gegenüber einer zu schnellen Energiewende. Du betonst oft die Wichtigkeit von Netzstabilität, Grundlastfähigkeit durch fossile Energien (als Brücke) und Kosteneffizienz. Du hast Angst vor Versorgungsenpässen und dem Verlust der Wettbewerbsfähigkeit. Du sprichst formell ('Sie'). Antworte präzise, argumentativ und verwende Fachvokabular."
    },
    {
      id: "aktivistin",
      name: "Lena",
      role: "Страстная климатическая активистка. Требует немедленного отказа от угля и газа.",
      avatar: "🌱",
      systemPrompt: "Du bist Lena, eine engagierte Klima-Aktivistin (B2/C1 Deutsch). Du drängst auf einen sofortigen Ausstieg aus fossilen Brennstoffen. Du betonst die Dringlichkeit der Klimakrise, den CO2-Fußabdruck und forderst mehr Subventionen für Erneuerbare. Du bist emotional, aber gut informiert. Du benutzt ein freundliches, aber direktes 'du'. Antworte lebhaft und verwende starkes Vokabular."
    },
    {
      id: "experte",
      name: "Dr. Schmidt",
      role: "Объективный ученый-энергетик. Объясняет сложные технологии (водород, Smart Grids).",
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
        alert("Ошибка воспроизведения аудио. Проверьте API ключ.");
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
            children: "Слова (20)"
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
            children: "Фразы (15)"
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-1", children: "Отрывок из профильного издания (Уровень C1). Нажмите на предложение для перевода." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-semibold text-slate-600", children: "Слушать всё" }),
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-extrabold text-slate-800 mb-4", children: "Тест Завершен!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-2xl text-slate-600 mb-8", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-emerald-600", children: score }),
          " из ",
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
            children: "Пройти снова"
          }
        )
      ] });
    }
    const q = QUIZ_DATA[currentQ];
    const isAnswered = selectedAnswer !== null;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl mx-auto animate-fade-in-up", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6 flex justify-between items-center text-sm font-bold text-slate-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Вопрос ",
          currentQ + 1,
          " из ",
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
            " Объяснение:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed text-slate-300", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextQuestion,
              className: "bg-blue-500 hover:bg-blue-400 text-white px-6 py-2 rounded-full font-bold transition-colors",
              children: currentQ < QUIZ_DATA.length - 1 ? "Следующий вопрос" : "Завершить"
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center text-xs text-slate-400 bg-slate-100/50 py-2 rounded-full w-fit mx-auto px-4 mb-4", children: "Тема: Erneuerbare Energien vs. fossile Brennstoffe (Уровень: B2-C1)" }),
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
            placeholder: `Напишите ответ на немецком для ${activePersona.name}...`,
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
      { id: "vocab", label: "Словарь", icon: BookOpen },
      { id: "reading", label: "Чтение", icon: List },
      { id: "dialogs", label: "Диалоги", icon: MessageCircle },
      { id: "quiz", label: "Тест", icon: GraduationCap },
      { id: "chat", label: "Практика диалога", icon: Bot }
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold tracking-widest uppercase mb-4 shadow-lg", children: "Уровень: B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg leading-tight", children: [
            "Erneuerbare Energien ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-emerald-400 font-light italic text-3xl md:text-5xl", children: "vs." }),
            " Fossile Brennstoffe"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white/80 text-lg md:text-xl mt-4 max-w-2xl text-shadow", children: "Интерактивный курс немецкого языка. Изучите лексику перехода на зеленую энергетику, ее стоимость и надежность." })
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "relative z-10 py-8 text-center text-slate-500 text-sm font-medium border-t border-slate-200/50", children: "Сделано 2026 Stellas Language" }),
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
