/* at-the-barbershop */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/calendar.mjs
  var __iconData = {
    name: "calendar",
    size: 24,
    node: [
      ["path", { d: "M8 2v3", key: "1ioesn" }],
      ["path", { d: "M16 2v3", key: "otl347" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
      ["path", { d: "M3 9h18", key: "1pudct" }]
    ]
  };
  __iconData.node;
  var Calendar = createLucideIcon(__iconData);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
  var __iconData2 = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
  };
  __iconData2.node;
  var Check = createLucideIcon(__iconData2);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
  var __iconData3 = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
  };
  __iconData3.node;
  var ChevronRight = createLucideIcon(__iconData3);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData5 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData5.node;
  var CircleExclamationPoint = createLucideIcon(__iconData5);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/droplet.mjs
  var __iconData7 = {
    name: "droplet",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7",
          key: "jbeoh6"
        }
      ]
    ]
  };
  __iconData7.node;
  var Droplet = createLucideIcon(__iconData7);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/face-slightly-frowning.mjs
  var __iconData8 = {
    name: "face-slightly-frowning",
    size: 24,
    node: [
      ["path", { d: "M15 10V9", key: "4dkmfx" }],
      ["path", { d: "M9 10V9", key: "1lazqi" }],
      ["path", { d: "M9 16a5 5 0 0 1 6 0", key: "qm5ecf" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ],
    aliases: ["frown"]
  };
  __iconData8.node;
  var FaceSlightlyFrowning = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/headphones.mjs
  var __iconData9 = {
    name: "headphones",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
          key: "1xhozi"
        }
      ]
    ]
  };
  __iconData9.node;
  var Headphones = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/menu.mjs
  var __iconData10 = {
    name: "menu",
    size: 24,
    node: [
      ["path", { d: "M4 5h16", key: "1tepv9" }],
      ["path", { d: "M4 12h16", key: "1lakjw" }],
      ["path", { d: "M4 19h16", key: "1djgab" }]
    ]
  };
  __iconData10.node;
  var Menu = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var MessageCircle = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.mjs
  var __iconData13 = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
    ]
  };
  __iconData13.node;
  var Search = createLucideIcon(__iconData13);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Sparkles = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var Star = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData17 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData17.node;
  var User = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/wind.mjs
  var __iconData18 = {
    name: "wind",
    size: 24,
    node: [
      ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
      ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
      ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
    ]
  };
  __iconData18.node;
  var Wind = createLucideIcon(__iconData18);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Zap = createLucideIcon(__iconData20);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var apiKey = "local";
  var APP_TITLE = "Im Barbershop";
  var FOOTER_TEXT = "Сделано 2025 Stellas Deutsch";
  function createWavBlob(pcmData, sampleRate) {
    const header = new ArrayBuffer(44);
    const view = new DataView(header);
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
    return new Blob([header, pcmData], { type: "audio/wav" });
  }
  var generateImage = async (prompt) => {
    if (!apiKey) return null;
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`,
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
      return data.predictions?.[0]?.bytesBase64Encoded ? `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}` : null;
    } catch (e) {
      console.error("Image gen failed", e);
      return null;
    }
  };
  var speakText = async (text) => {
    const cacheKey = `audio_${text}`;
    if (sessionStorage.getItem(cacheKey)) {
      const audio = new Audio(sessionStorage.getItem(cacheKey));
      audio.play().catch((e) => console.log("Audio play error:", e));
      return;
    }
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`,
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
      const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (inlineData) {
        const binaryString = window.atob(inlineData.data);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const blob = createWavBlob(bytes, 24e3);
        const url = URL.createObjectURL(blob);
        sessionStorage.setItem(cacheKey, url);
        const audio = new Audio(url);
        audio.play().catch((e) => console.log("Audio play error:", e));
      }
    } catch (error) {
      console.error("TTS Error:", error);
    }
  };
  var VOCABULARY = [
    {
      category: "Menschen (Люди)",
      items: [
        { de: "der Barbier", ru: "барбер", tr: "бар-БИР", icon: User },
        { de: "der Friseur", ru: "парикмахер", tr: "фри-ЗЁР", icon: Scissors },
        { de: "der Kunde", ru: "клиент", tr: "КУН-дэ", icon: User },
        { de: "der Stammkunde", ru: "постоянный клиент", tr: "ШТАМ-кун-дэ", icon: Star },
        { de: "der Azubi", ru: "стажер", tr: "а-ЦУ-би", icon: User },
        { de: "der Meister", ru: "мастер", tr: "МАЙ-стэр", icon: Star }
      ]
    },
    {
      category: "Prozesse (Действия)",
      items: [
        { de: "schneiden", ru: "стричь", tr: "ШНАЙ-дэн", icon: Scissors },
        { de: "rasieren", ru: "брить", tr: "ра-ЗИ-рэн", icon: Zap },
        { de: "stutzen", ru: "подравнивать", tr: "ШТУ-цэн", icon: Scissors },
        { de: "färben", ru: "красить", tr: "ФЭР-бэн", icon: Droplet },
        { de: "föhnen", ru: "сушить феном", tr: "ФЁ-нэн", icon: Wind },
        { de: "waschen", ru: "мыть", tr: "ВА-шэн", icon: Droplet },
        { de: "beraten", ru: "консультировать", tr: "бэ-РА-тэн", icon: MessageCircle },
        { de: "Termin vereinbaren", ru: "назначить встречу", tr: "тэр-МИН фэр-АЙН-ба-рэн", icon: Calendar }
      ]
    },
    {
      category: "Gegenstände (Предметы)",
      items: [
        { de: "die Schere", ru: "ножницы", tr: "ШЭ-рэ", icon: Scissors },
        { de: "der Rasierer", ru: "бритва (электро)", tr: "ра-ЗИ-рэр", icon: Zap },
        { de: "das Rasiermesser", ru: "опасная бритва", tr: "ра-ЗИР-мэ-сэр", icon: Zap },
        { de: "der Kamm", ru: "расческа", tr: "КАМ", icon: Menu },
        { de: "der Umhang", ru: "пеньюар", tr: "УМ-ханг", icon: ShieldExclamationPoint },
        { de: "das Bartöl", ru: "масло для бороды", tr: "БАРТ-ёль", icon: Droplet },
        { de: "das Wachs", ru: "воск", tr: "ВАКС", icon: Sparkles },
        { de: "das Handtuch", ru: "полотенце", tr: "ХАН-тух", icon: Droplet }
      ]
    },
    {
      category: "Details & Styles",
      items: [
        { de: "der Übergang", ru: "переход (фейд)", tr: "Ю-бэр-ганг", icon: Sparkles },
        { de: "die Koteletten", ru: "бакенбарды", tr: "ко-тэ-ЛЭ-тэн", icon: User },
        { de: "der Scheitel", ru: "пробор", tr: "ШАЙ-тэль", icon: Wind },
        { de: "der Vollbart", ru: "полная борода", tr: "ФОЛЬ-барт", icon: User },
        { de: "der Schnurrbart", ru: "усы", tr: "ШНУР-барт", icon: User },
        { de: "der Drei-Tage-Bart", ru: "трехдневная щетина", tr: "драй-ТА-гэ-барт", icon: Clock },
        { de: "gepflegt", ru: "ухоженный", tr: "гэ-ПФЛЕГТ", icon: CircleCheckBig },
        { de: "messy", ru: "небрежный", tr: "МЭ-си", icon: Wind }
      ]
    },
    {
      category: "Probleme & Sätze",
      items: [
        { de: "Es juckt", ru: "Чешется", tr: "эс ЮКТ", icon: CircleExclamationPoint },
        { de: "Zu kurz", ru: "Слишком коротко", tr: "цу КУРЦ", icon: FaceSlightlyFrowning },
        { de: "Krumm", ru: "Криво", tr: "КРУМ", icon: CircleExclamationPoint },
        { de: "Haben Sie Zeit?", ru: "У вас есть время?", tr: "ха-бэн зи ЦАЙТ", icon: Clock },
        { de: "Das steht mir nicht", ru: "Мне не идет", tr: "дас ШТЭТ мир нихт", icon: X },
        { de: "Ich verspäte mich", ru: "Я опаздываю", tr: "ихь фэр-ШПЭ-тэ михь", icon: Clock },
        { de: "Bitte nachschneiden", ru: "Подстригите еще", tr: "БИ-тэ НАХ-шнай-дэн", icon: Scissors }
      ]
    }
  ];
  var STORY_SEGMENTS = [
    {
      text: [
        "Я захожу внутрь, и меня сразу окружает",
        { de: "der Geruch", ru: "запах" },
        "от",
        { de: "Sandelholz", ru: "сандалового дерева" },
        "и крепкого кофе. Атмосфера здесь особенная: грубые кирпичные стены, кожаные",
        { de: "Sessel", ru: "кресла" },
        "и тихий гул разговоров. Мой муж записался на",
        { de: "einen Termin", ru: "встречу/прием" },
        "ровно в 14:00, но мы пришли немного раньше."
      ]
    },
    {
      text: [
        { de: "Der Barbier", ru: "Барбер" },
        "с татуировками на руках приветливо кивает нам. Он сейчас занят:",
        { de: "rasiert", ru: "бреет" },
        "другого клиента, используя настоящее",
        { de: "Rasiermesser", ru: "опасную бритву" },
        ". Это выглядит как искусство. Я замечаю, как аккуратно он делает",
        { de: "den Übergang", ru: "переход (фейд)" },
        "на затылке. Музыка играет тихо, что-то джазовое и расслабляющее."
      ]
    },
    {
      text: [
        "Наконец, нас приглашают. Мой муж садится в кресло, и мастер накидывает на него черный",
        { de: "Umhang", ru: "пеньюар" },
        ". Они коротко обсуждают стиль: муж хочет оставить",
        { de: "den Vollbart", ru: "полную бороду" },
        ", но сделать её более",
        { de: "gepflegt", ru: "ухоженной" },
        ". Мастер берет в руки",
        { de: "die Schere", ru: "ножницы" },
        "и начинает работу. Звук металла успокаивает."
      ]
    },
    {
      text: [
        "В конце процедуры мастер наносит",
        { de: "Bartöl", ru: "масло для бороды" },
        "и укладывает волосы с помощью",
        { de: "Wachs", ru: "воска" },
        ". Результат впечатляет: лицо выглядит свежее и четче. Мы подходим к кассе, чтобы",
        { de: "bezahlen", ru: "оплатить" },
        ". Я думаю, что в следующий раз я запишу сюда и сына – ему точно понравится эта мужская атмосфера."
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Dialog 1: Базовый (По телефону)",
      lines: [
        { speaker: "Barbier", de: "Barbershop 'Klingen', hallo?", ru: "Барбершоп 'Лезвия', здравствуйте?" },
        { speaker: "Kunde", de: "Hallo, ich möchte einen Termin vereinbaren.", ru: "Здравствуйте, я хотел бы записаться." },
        { speaker: "Barbier", de: "Gerne. Für Haare oder Bart?", ru: "С удовольствием. Для стрижки или бороды?" },
        { speaker: "Kunde", de: "Nur Haare schneiden, bitte.", ru: "Только стрижка волос, пожалуйста." },
        { speaker: "Barbier", de: "Geht es morgen um 15 Uhr?", ru: "Подойдет завтра в 15:00?" },
        { speaker: "Kunde", de: "Ja, das passt perfekt.", ru: "Да, это идеально подходит." },
        { speaker: "Barbier", de: "Wie ist Ihr Name?", ru: "Как ваше имя?" },
        { speaker: "Kunde", de: "Alex Schmidt. Danke, bis morgen!", ru: "Алекс Шмидт. Спасибо, до завтра!" }
      ]
    },
    {
      level: "Dialog 2: Стандартный (В кресле)",
      lines: [
        { speaker: "Barbier", de: "Hallo Alex! Was machen wir heute?", ru: "Привет, Алекс! Что делаем сегодня?" },
        { speaker: "Kunde", de: "Hallo! Bitte die Seiten kurz, oben etwas länger.", ru: "Привет! По бокам коротко, сверху чуть длиннее." },
        { speaker: "Barbier", de: "Möchtest du einen Übergang?", ru: "Хочешь переход (фейд)?" },
        { speaker: "Kunde", de: "Ja, bitte einen weichen Übergang.", ru: "Да, пожалуйста, мягкий переход." },
        { speaker: "Barbier", de: "Und was machen wir mit dem Bart?", ru: "А что делаем с бородой?" },
        { speaker: "Kunde", de: "Nur Konturen rasieren, bitte.", ru: "Только побрить контуры, пожалуйста." },
        { speaker: "Barbier", de: "Alles klar. Kopf bitte gerade halten.", ru: "Всё ясно. Голову держи прямо, пожалуйста." },
        { speaker: "Kunde", de: "Nimm am Ende bitte kein Gel.", ru: "Пожалуйста, не используй гель в конце." },
        { speaker: "Barbier", de: "Kein Problem, ich nehme mattes Wachs.", ru: "Без проблем, я возьму матовый воск." }
      ]
    },
    {
      level: "Dialog 3: Продвинутый (Проблема)",
      lines: [
        { speaker: "Kunde", de: "Entschuldigung, könnten Sie hier mal schauen?", ru: "Извините, могли бы вы взглянуть сюда?" },
        { speaker: "Barbier", de: "Ja, natürlich. Was stimmt nicht?", ru: "Да, конечно. Что не так?" },
        { speaker: "Kunde", de: "Ich finde, die linke Seite ist etwas kürzer als die rechte.", ru: "Мне кажется, левая сторона немного короче правой." },
        { speaker: "Barbier", de: "Lassen Sie mich sehen... Tatsächlich, minimal.", ru: "Дайте посмотреть... Действительно, минимально." },
        { speaker: "Kunde", de: "Können wir das ausgleichen, ohne alles abzuschneiden?", ru: "Мы можем это выровнять, не срезая всё?" },
        { speaker: "Barbier", de: "Ja, keine Sorge. Ich gleiche die rechte Seite vorsichtig an.", ru: "Да, не волнуйтесь. Я аккуратно подровняю правую сторону." },
        { speaker: "Kunde", de: "Super, danke. Und bitte vorsichtig bei den Koteletten.", ru: "Супер, спасибо. И пожалуйста, осторожнее с бакенбардами." },
        { speaker: "Barbier", de: "Verstanden. Ich nehme die Schere für mehr Kontrolle.", ru: "Понял. Я возьму ножницы для большего контроля." },
        { speaker: "Kunde", de: "Das sieht jetzt viel besser aus, vielen Dank!", ru: "Теперь выглядит намного лучше, большое спасибо!" },
        { speaker: "Barbier", de: "Gerne! Zufriedenheit ist das Wichtigste.", ru: "Рад помочь! Удовлетворенность – это самое важное." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Клиент хочет, чтобы волосы плавно переходили от короткого к длинному. Что он скажет?",
      options: ["Ich möchte einen Scheitel.", "Ich möchte einen Übergang.", "Ich möchte eine Glatze."],
      correct: 1,
      explanation: "Слово **der Übergang** означает 'переход' или 'Fade' в контексте стрижки. Scheitel – это пробор, Glatze – лысина."
    },
    {
      question: "Мастер спрашивает: 'Soll ich die Koteletten kürzen?' О чем речь?",
      options: ["О бровях", "Об усах", "О бакенбардах"],
      correct: 2,
      explanation: "**Die Koteletten** – это бакенбарды. Ложный друг переводчика: это не котлеты! Брови – Augenbrauen, усы – Schnurrbart."
    },
    {
      question: "Как вежливо сказать, что вам что-то не нравится?",
      options: ["Das ist hässlich!", "Das gefällt mir nicht so gut.", "Du hast Fehler gemacht."],
      correct: 1,
      explanation: "**Das gefällt mir nicht so gut** (Мне это не очень нравится) – мягкая и вежливая форма критики. 'Hässlich' (уродливо) слишком грубо."
    },
    {
      question: "Что используется для укладки бороды, чтобы она блестела и была мягкой?",
      options: ["Das Bartöl", "Das Haarspray", "Das Shampoo"],
      correct: 0,
      explanation: "**Das Bartöl** (масло для бороды) используется для ухода и мягкости. Лак (Haarspray) склеит бороду."
    },
    {
      question: "Какая фраза звучит естественно, когда вы садитесь в кресло?",
      options: ["Schneide mich!", "Bitte die Seiten kurz, oben lang.", "Ich will Haare weg."],
      correct: 1,
      explanation: "**Bitte die Seiten kurz, oben lang** – стандартная формула заказа мужской стрижки. 'Schneide mich' звучит как 'порежь меня'."
    },
    {
      question: "Кто такой 'Der Azubi'?",
      options: ["Владелец салона", "Ученик/Стажер", "Самый дорогой мастер"],
      correct: 1,
      explanation: "**Der Azubi** (Auszubildende) – это ученик или стажер. Стрижка у него часто дешевле, но занимает больше времени."
    }
  ];
  var SectionTitle = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-6 bg-slate-500 rounded-full block" }),
    children
  ] });
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [loadingImg, setLoadingImg] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      const fetchHero = async () => {
        setLoadingImg(true);
        const prompt = "Pixar style surrealism, cozy barbershop interior, soft lighting, pastel colors, aesthetic details, vintage barber chair, scissors and combs floating gently, 3d render, cute, clean, airy atmosphere, high quality";
        const img = await generateImage(prompt);
        if (img) setHeroImage(img);
        setLoadingImg(false);
      };
      fetchHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 pb-20 selection:bg-slate-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "relative bg-white shadow-sm z-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto relative overflow-hidden h-64 md:h-72 bg-slate-200", children: [
        heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Barbershop Art", className: "w-full h-full object-cover animate-fade-in" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100", children: loadingImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "animate-spin mb-2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs", children: "Рисуем барбершоп..." })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { size: 48, className: "opacity-20" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "px-2 py-1 bg-white/20 backdrop-blur-md text-white text-xs rounded-lg mb-2 inline-block", children: "Deutsche Sprache App" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl font-bold text-white tracking-tight", children: APP_TITLE }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-200 text-sm mt-1", children: "Немецкий уверенно и красиво" })
        ] }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-md mx-auto p-5 animate-fade-in-up", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {}),
        activeTab === "sprachmix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SprachmixSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "game" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarberGameSection, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-100 pb-safe pt-2 px-4 z-50", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-md mx-auto flex justify-between items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "vocabulary", onClick: () => setActiveTab("vocabulary"), icon: Search, label: "Словарь" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "sprachmix", onClick: () => setActiveTab("sprachmix"), icon: MessageCircle, label: "История" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "dialogs", onClick: () => setActiveTab("dialogs"), icon: User, label: "Диалоги" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "quiz", onClick: () => setActiveTab("quiz"), icon: CircleCheckBig, label: "Тест" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, { active: activeTab === "game", onClick: () => setActiveTab("game"), icon: Scissors, label: "Игра" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-center text-[10px] text-slate-300 py-1", children: FOOTER_TEXT })
      ] })
    ] });
  }
  function NavButton({ active, onClick, icon: Icon2, label }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        onClick,
        className: `flex flex-col items-center gap-1 p-2 transition-all duration-300 ${active ? "text-slate-800 scale-105" : "text-slate-400 hover:text-slate-600"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 20, strokeWidth: active ? 2.5 : 2 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] font-medium", children: label })
        ]
      }
    );
  }
  function VocabularySection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-8 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-start gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "text-blue-500 mt-1 flex-shrink-0", size: 20 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-blue-800", children: "Нажимайте на карточки, чтобы услышать правильное произношение. Заглавные буквы в транскрипции показывают ударение." })
      ] }),
      VOCABULARY.map((group, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-fade-in", style: { animationDelay: `${idx * 100}ms` }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: group.category }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 gap-3", children: group.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => speakText(item.de),
            className: "bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2 transition-all hover:shadow-md active:scale-95 cursor-pointer group",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 20 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold text-slate-800 text-sm", children: item.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-400 font-medium mt-0.5", children: item.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs text-slate-500 mt-1", children: item.ru })
              ] })
            ]
          },
          i
        )) })
      ] }, idx))
    ] });
  }
  function SprachmixSection() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Погружение" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: STORY_SEGMENTS.map((seg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white p-6 rounded-3xl shadow-sm border border-slate-100 leading-loose text-lg text-slate-600 animate-fade-in", children: seg.text.map((part, i) => {
        if (typeof part === "string") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          part,
          " "
        ] }, i);
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => speakText(part.de),
            className: "inline-flex items-center mx-1 px-3 py-1 rounded-xl bg-slate-100 text-slate-800 font-semibold text-base hover:bg-blue-100 hover:text-blue-700 transition-colors cursor-pointer border border-slate-200 active:scale-95",
            children: [
              part.de,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-1 text-[10px] text-slate-400 opacity-60 font-normal uppercase hidden sm:inline-block", children: part.ru })
            ]
          },
          i
        );
      }) }, idx)) })
    ] });
  }
  function DialogsSection() {
    const [openDialog, setOpenDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-20 space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Живые диалоги" }),
      DIALOGS.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setOpenDialog(openDialog === idx ? -1 : idx),
            className: "w-full p-5 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-slate-700", children: dialog.level }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: `transform transition-transform text-slate-400 ${openDialog === idx ? "rotate-90" : ""}` })
            ]
          }
        ),
        openDialog === idx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-5 space-y-4 bg-white", children: dialog.lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${line.speaker === "Kunde" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            onClick: () => speakText(line.de),
            className: `max-w-[85%] p-4 rounded-2xl cursor-pointer transition-transform active:scale-95 shadow-sm ${line.speaker === "Kunde" ? "bg-blue-50 text-blue-900 rounded-tr-none" : "bg-slate-100 text-slate-800 rounded-tl-none"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-bold opacity-50 mb-1 uppercase tracking-wide", children: line.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-medium text-base mb-1", children: line.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs opacity-60 font-serif italic", children: line.ru })
            ]
          }
        ) }, i)) })
      ] }, idx))
    ] });
  }
  function QuizSection() {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(null);
    const handleAnswer = (qIndex, optionIndex) => {
      setAnswers({ ...answers, [qIndex]: optionIndex });
      setShowExplanation(qIndex);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Проверка знаний" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: QUIZ_DATA.map((q, idx) => {
        const isAnswered = answers[idx] !== void 0;
        const isCorrect = answers[idx] === q.correct;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-sm border border-slate-100 animate-fade-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-medium text-lg text-slate-800 mb-4", children: q.question }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-2", children: q.options.map((opt, optIdx) => {
            let btnClass = "w-full text-left p-3 rounded-xl border-2 transition-all font-medium ";
            if (!isAnswered) {
              btnClass += "border-slate-100 hover:border-blue-200 hover:bg-slate-50 text-slate-600";
            } else {
              if (optIdx === q.correct) btnClass += "border-green-400 bg-green-50 text-green-800";
              else if (optIdx === answers[idx]) btnClass += "border-red-300 bg-red-50 text-red-800";
              else btnClass += "border-transparent opacity-50";
            }
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                disabled: isAnswered,
                onClick: () => handleAnswer(idx, optIdx),
                className: btnClass,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                  opt,
                  isAnswered && optIdx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 })
                ] })
              },
              optIdx
            );
          }) }),
          isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-4 p-4 rounded-2xl text-sm leading-relaxed animate-fade-in ${isCorrect ? "bg-green-50/50 text-green-800" : "bg-red-50/50 text-red-900"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "font-bold mb-1 flex items-center gap-2", children: isCorrect ? "Richtig! (Правильно)" : "Falsch (Неправильно)" }),
            q.explanation
          ] })
        ] }, idx);
      }) })
    ] });
  }
  function BarberGameSection() {
    const [currentScenario, setCurrentScenario] = (0, import_react4.useState)(0);
    const [feedback, setFeedback] = (0, import_react4.useState)(null);
    const scenarios = [
      {
        client: "Der Kunde hat lange Haare und will sie kurz.",
        task: "Какой инструмент нужен для начала?",
        tools: [
          { name: "Schere", icon: Scissors, correct: true, de: "Die Schere" },
          { name: "Bartöl", icon: Droplet, correct: false, de: "Das Bartöl" },
          { name: "Föhn", icon: Wind, correct: false, de: "Der Föhn" }
        ]
      },
      {
        client: "Der Bart ist trocken und struppig.",
        task: "Что поможет сделать его мягким?",
        tools: [
          { name: "Wachs", icon: Sparkles, correct: false, de: "Das Wachs (для укладки)" },
          { name: "Bartöl", icon: Droplet, correct: true, de: "Das Bartöl (для мягкости)" },
          { name: "Rasiermesser", icon: Zap, correct: false, de: "Das Rasiermesser" }
        ]
      },
      {
        client: "Der Kunde will einen sauberen Übergang am Nacken.",
        task: "Что использует мастер для точной работы?",
        tools: [
          { name: "Handtuch", icon: Droplet, correct: false, de: "Das Handtuch" },
          { name: "Rasierer", icon: Zap, correct: true, de: "Der Rasierer/Trimmer" },
          { name: "Umhang", icon: ShieldExclamationPoint, correct: false, de: "Der Umhang" }
        ]
      }
    ];
    const handleToolClick = (tool) => {
      speakText(tool.de);
      if (tool.correct) {
        setFeedback({ type: "success", msg: `Sehr gut! ${tool.de} - это правильный выбор.` });
        setTimeout(() => {
          setFeedback(null);
          if (currentScenario < scenarios.length - 1) {
            setCurrentScenario((prev) => prev + 1);
          } else {
            setCurrentScenario(0);
          }
        }, 2500);
      } else {
        setFeedback({ type: "error", msg: `Nein, ${tool.de} здесь не подходит.` });
      }
    };
    const current = scenarios[currentScenario];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pb-20 h-full flex flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { children: "Barber Simulator" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 flex flex-col justify-center items-center gap-6 mt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-6 rounded-3xl shadow-lg border border-slate-100 w-full text-center relative overflow-hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-4xl mb-4 flex justify-center text-slate-700", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 48 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "text-xl font-bold text-slate-800 mb-2", children: [
            "Клиент #",
            currentScenario + 1
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 mb-4 font-medium", children: current.client }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-slate-50 py-2 px-4 rounded-lg inline-block text-sm text-slate-500", children: current.task })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-3 gap-4 w-full", children: current.tools.map((tool, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handleToolClick(tool),
            className: "bg-white aspect-square rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center gap-2 hover:scale-105 active:scale-90 transition-all",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tool.icon, { size: 32, className: "text-slate-700" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-500", children: tool.name })
            ]
          },
          idx
        )) }),
        feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-full p-4 rounded-2xl text-center animate-bounce-short shadow-md ${feedback.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`, children: feedback.msg })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
