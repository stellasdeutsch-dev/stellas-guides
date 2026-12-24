/* pressure-in-education */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/battery-exclamation-point.mjs
  var __iconData2 = {
    name: "battery-exclamation-point",
    size: 24,
    node: [
      ["path", { d: "M10 16h.01", key: "1bzywj" }],
      ["path", { d: "M10 8v4", key: "uo1tl8" }],
      ["path", { d: "M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2", key: "1m83kb" }],
      ["path", { d: "M22 14v-4", key: "14q9d5" }],
      ["path", { d: "M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2", key: "h8lgfh" }]
    ],
    aliases: ["battery-warning"]
  };
  __iconData2.node;
  var BatteryExclamationPoint = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData6 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData6.node;
  var ChevronDown = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
  var __iconData8 = {
    name: "circle-question-mark",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }]
    ],
    aliases: ["help-circle", "circle-help"]
  };
  __iconData8.node;
  var CircleQuestionMark = createLucideIcon(__iconData8);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
  var __iconData9 = {
    name: "circle-x",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
      ["path", { d: "m9 9 6 6", key: "z0biqf" }]
    ],
    aliases: ["x-circle"]
  };
  __iconData9.node;
  var CircleX = createLucideIcon(__iconData9);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
  var __iconData10 = {
    name: "clock",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
    ]
  };
  __iconData10.node;
  var Clock = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData11 = {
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
  __iconData11.node;
  var FileText = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
  var __iconData13 = {
    name: "heart",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0"
        }
      ]
    ]
  };
  __iconData13.node;
  var Heart = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData14 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData14.node;
  var LoaderCircle = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var MessageSquare = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
  var __iconData16 = {
    name: "refresh-cw",
    size: 24,
    node: [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]
  };
  __iconData16.node;
  var RefreshCw = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Send = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData18 = {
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
  __iconData18.node;
  var ShieldCheck = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square.mjs
  var __iconData19 = {
    name: "square",
    size: 24,
    node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
  };
  __iconData19.node;
  var Square = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData20 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData20.node;
  var Target = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData21 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData21.node;
  var TrendingUp = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData22);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData23 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData23.node;
  var User = createLucideIcon(__iconData23);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData24 = {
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
  __iconData24.node;
  var Volume2 = createLucideIcon(__iconData24);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData25 = {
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
  __iconData25.node;
  var Zap = createLucideIcon(__iconData25);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var API_URL_TEXT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
  var API_URL_TTS = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
  var API_URL_IMAGE = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
  var retryFetch = async (url, options, retries = 3, backoff = 1e3) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429 && retries > 0) {
          await new Promise((resolve) => setTimeout(resolve, backoff));
          return retryFetch(url, options, retries - 1, backoff * 2);
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, backoff));
        return retryFetch(url, options, retries - 1, backoff * 2);
      }
      throw error;
    }
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * bitsPerSample / 8;
    const blockAlign = numChannels * bitsPerSample / 8;
    const dataSize = pcmData.length * 2;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset2, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset2 + i, string.charCodeAt(i));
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
    let offset = 44;
    for (let i = 0; i < pcmData.length; i++) {
      const s = Math.max(-1, Math.min(1, pcmData[i]));
      view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
      offset += 2;
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var base64ToFloat32Array = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
    const dataView = new DataView(bytes.buffer);
    const floatArray = new Float32Array(len / 2);
    for (let i = 0; i < len / 2; i++) {
      floatArray[i] = dataView.getInt16(i * 2, false) / 32768;
    }
    return floatArray;
  };
  var VOCABULARY = [
    { word: "der Leistungsdruck", tr: "[ˈlaɪ̯stʊŋsˌdʁʊk]", translation: "pressure to perform", icon: TrendingUp, type: "word", examples: [{ de: "Der gesellschaftliche Leistungsdruck zwingt viele Studierende in die Erschöpfung.", ru: "Society's pressure to perform drives many students to exhaustion." }] },
    { word: "die Prüfungsangst", tr: "[ˈpʁyːfʊŋsˌʔaŋst]", translation: "exam anxiety", icon: TriangleExclamationPoint, type: "word", examples: [{ de: "Pathologische Prüfungsangst kann zu völligen Blackouts während der Klausur führen.", ru: "Pathological exam anxiety can lead to complete blackouts during the exam." }] },
    { word: "die Versagensangst", tr: "[fɛɐ̯ˈzaːɡn̩sˌʔaŋst]", translation: "fear of failure", icon: BatteryExclamationPoint, type: "word", examples: [{ de: "Ihre ständige Versagensangst hindert sie daran, ihr volles Potenzial auszuschöpfen.", ru: "Her constant fear of failure keeps her from reaching her full potential." }] },
    { word: "das Erschöpfungssyndrom", tr: "[ɛɐ̯ˈʃœpfʊŋszʏnˌdʁoːm]", translation: "exhaustion syndrome (burnout)", icon: Activity, type: "word", examples: [{ de: "Immer mehr junge Menschen leiden unter einem diagnostizierten Erschöpfungssyndrom.", ru: "More and more young people are being diagnosed with exhaustion syndrome." }] },
    { word: "die Resilienz", tr: "[ʁeziˈli̯ɛnt͡s]", translation: "resilience", icon: ShieldCheck, type: "word", examples: [{ de: "Psychologische Resilienz ist ein entscheidender Faktor, um den universitären Alltag zu bewältigen.", ru: "Psychological resilience is a decisive factor in coping with everyday university life." }] },
    { word: "der Notendurchschnitt", tr: "[ˈnoːtn̩ˌdʊʁçʃnɪt]", translation: "grade point average", icon: Target, type: "word", examples: [{ de: "Der Numerus Clausus erfordert einen exzellenten Notendurchschnitt für medizinische Studiengänge.", ru: "Germany's restricted admission (Numerus Clausus) requires an excellent grade point average for medical programs." }] },
    { word: "der Kommilitone", tr: "[kɔmiliˈtoːnə]", translation: "fellow student", icon: User, type: "word", examples: [{ de: "Der ständige Vergleich mit den Kommilitonen verschärft das Stressempfinden erheblich.", ru: "Constantly comparing yourself with fellow students makes the feeling of stress considerably worse." }] },
    { word: "die Erwartungshaltung", tr: "[ɛɐ̯ˈvaʁtʊŋsˌhaltʊŋ]", translation: "expectations (attitude)", icon: Brain, type: "word", examples: [{ de: "Die überzogene Erwartungshaltung der Eltern ist oft der Auslöser für psychosomatische Beschwerden.", ru: "Parents' excessive expectations are often what triggers psychosomatic complaints." }] },
    { word: "die Überforderung", tr: "[yːbɐˈfɔʁdəʁʊŋ]", translation: "overload, excessive demands", icon: BatteryExclamationPoint, type: "word", examples: [{ de: "Chronische Überforderung kann langfristig in eine schwere Depression münden.", ru: "In the long run, chronic overload can lead to severe depression." }] },
    { word: "der Ausgleich", tr: "[ˈaʊ̯sˌɡlaɪ̯ç]", translation: "balance, counterweight", icon: Heart, type: "word", examples: [{ de: "Ein sportlicher Ausgleich ist unabdingbar, um die mentale Gesundheit aufrechtzuerhalten.", ru: "Exercise is an indispensable counterweight if you want to stay mentally healthy." }] },
    { word: "die Selbstzweifel", tr: "[ˈzɛlpstˌt͡svaɪ̯fl̩]", translation: "self-doubt", icon: CircleQuestionMark, type: "word", examples: [{ de: "Trotz hervorragender Leistungen plagen sie tiefe Selbstzweifel.", ru: "Despite outstanding results, she is plagued by deep self-doubt." }] },
    { word: "die Regelstudienzeit", tr: "[ˈʁeːɡl̩ˌʃtuːdi̯ənt͡saɪ̯t]", translation: "standard period of study", icon: Clock, type: "word", examples: [{ de: "Das Festhalten an der Regelstudienzeit erzeugt einen immensen zeitlichen Druck.", ru: "Sticking to the standard period of study creates immense time pressure." }] },
    { word: "der Konkurrenzkampf", tr: "[kɔŋkʊˈʁɛnt͡sˌkamp͡f]", translation: "fierce competition, rat race", icon: Zap, type: "word", examples: [{ de: "Der unerbittliche Konkurrenzkampf um begehrte Praktikumsplätze ist ermüdend.", ru: "The relentless competition for coveted internships is exhausting." }] },
    { word: "die Prokrastination", tr: "[pʁokʁastinaˈt͡si̯oːn]", translation: "procrastination", icon: Clock, type: "word", examples: [{ de: "Prokrastination ist oft kein Zeichen von Faulheit, sondern ein Bewältigungsmechanismus bei Angst.", ru: "Procrastination is often not a sign of laziness but a coping mechanism for anxiety." }] },
    { word: "der Perfektionismus", tr: "[pɛʁfɛkt͡si̯oˈnɪsmʊs]", translation: "perfectionism", icon: Target, type: "word", examples: [{ de: "Toxischer Perfektionismus führt unweigerlich zur völligen Erschöpfung.", ru: "Toxic perfectionism inevitably leads to complete exhaustion." }] },
    { word: "das Aufnahmekriterium", tr: "[ˈaʊ̯fnaːməkʁiˌteːʁiʊm]", translation: "admission criterion", icon: FileText, type: "word", examples: [{ de: "Die strengen Aufnahmekriterien elitärer Universitäten sieben gnadenlos aus.", ru: "The strict admission criteria of elite universities weed people out mercilessly." }] },
    { word: "die Belastungsgrenze", tr: "[bəˈlastʊŋsˌɡʁɛnt͡sə]", translation: "breaking point, limit", icon: Activity, type: "word", examples: [{ de: "Viele Studierende überschreiten während der Klausurphase ihre persönliche Belastungsgrenze.", ru: "Many students go beyond their personal limit during the exam period." }] },
    { word: "der Studienabbruch", tr: "[ˈʃtuːdi̯ənˌʔapbʁʊx]", translation: "dropping out of college", icon: CircleX, type: "word", examples: [{ de: "Ein Studienabbruch wird in der Gesellschaft leider immer noch oft als persönliches Versagen stigmatisiert.", ru: "Unfortunately, dropping out of college is still often stigmatized by society as a personal failure." }] },
    { word: "der Leistungsnachweis", tr: "[ˈlaɪ̯stʊŋsˌnaːxvaɪ̯s]", translation: "proof of academic achievement, course credit", icon: FileText, type: "word", examples: [{ de: "Das ständige Erbringen von Leistungsnachweisen lässt kaum Raum für intrinsische Motivation.", ru: "Constantly having to prove your academic achievement leaves hardly any room for intrinsic motivation." }] },
    { word: "das Entspannungsverfahren", tr: "[ɛntˈʃpanʊŋsfɛɐ̯ˌfaːʁən]", translation: "relaxation technique", icon: Brain, type: "word", examples: [{ de: "Kognitive Entspannungsverfahren können helfen, das Stresslevel signifikant zu senken.", ru: "Cognitive relaxation techniques can help lower stress levels significantly." }] },
    // Фразы
    { word: "unter enormem Druck stehen", tr: "[...]", translation: "to be under enormous pressure", icon: BatteryExclamationPoint, type: "phrase", examples: [{ de: "Kurz vor den Abschlussprüfungen stehen die meisten Absolventen unter enormem Druck.", ru: "Shortly before their finals, most graduating students are under enormous pressure." }] },
    { word: "den eigenen Ansprüchen nicht genügen", tr: "[...]", translation: "to fall short of one's own standards", icon: Target, type: "phrase", examples: [{ de: "Es ist quälend, das Gefühl zu haben, den eigenen Ansprüchen nicht zu genügen.", ru: "It's agonizing to feel that you're falling short of your own standards." }] },
    { word: "an die Belastungsgrenze stoßen", tr: "[...]", translation: "to reach one's breaking point", icon: Activity, type: "phrase", examples: [{ de: "Wer ständig Überstunden macht, wird unweigerlich an seine Belastungsgrenze stoßen.", ru: "Anyone who constantly works overtime will inevitably reach their breaking point." }] },
    { word: "auf Kosten der Gesundheit gehen", tr: "[...]", translation: "to harm one's health (come at the expense of health)", icon: Heart, type: "phrase", examples: [{ de: "Beste Noten dürfen nicht dauerhaft auf Kosten der physischen und psychischen Gesundheit gehen.", ru: "Top grades must not come at the lasting expense of physical and mental health." }] },
    { word: "Symptome überspielen", tr: "[...]", translation: "to hide/mask symptoms", icon: ShieldCheck, type: "phrase", examples: [{ de: "Viele versuchen, ihre depressiven Symptome mit falscher Fröhlichkeit zu überspielen.", ru: "Many people try to mask their symptoms of depression with fake cheerfulness." }] },
    { word: "die Reißleine ziehen", tr: "[...]", translation: "to pull the plug / stop in time", icon: TriangleExclamationPoint, type: "phrase", examples: [{ de: "Bevor es zum völligen Zusammenbruch kam, hat er glücklicherweise die Reißleine gezogen.", ru: "Fortunately, he pulled the plug before it came to a complete breakdown." }] },
    { word: "einen Ausgleich schaffen", tr: "[...]", translation: "to create a balance / find an outlet", icon: Zap, type: "phrase", examples: [{ de: "Es ist essenziell, neben dem fordernden Studium einen Ausgleich zu schaffen.", ru: "It's essential to create a balance alongside your demanding studies." }] },
    { word: "Hilfe in Anspruch nehmen", tr: "[...]", translation: "to get help / make use of support", icon: User, type: "phrase", examples: [{ de: "Zögern Sie nicht, professionelle psychologische Hilfe in Anspruch zu nehmen.", ru: "Don't hesitate to get professional psychological help." }] },
    { word: "Prioritäten setzen", tr: "[...]", translation: "to set priorities", icon: Target, type: "phrase", examples: [{ de: "Um der Flut an Aufgaben Herr zu werden, muss man rigoros Prioritäten setzen.", ru: "To get a grip on the flood of tasks, you have to set priorities rigorously." }] },
    { word: "den Kopf freibekommen", tr: "[...]", translation: "to clear one's head", icon: Brain, type: "phrase", examples: [{ de: "Ein langer Spaziergang im Wald hilft oft am besten, um den Kopf freizubekommen.", ru: "A long walk in the woods is often the best way to clear your head." }] },
    { word: "sich dem Vergleich entziehen", tr: "[...]", translation: "to avoid being compared", icon: CircleX, type: "phrase", examples: [{ de: "Es ist befreiend, sich dem ständigen sozialen Vergleich bewusst zu entziehen.", ru: "It's liberating to consciously avoid constant social comparison." }] },
    { word: "ins kalte Wasser geworfen werden", tr: "[...]", translation: "to be thrown in at the deep end (start unprepared)", icon: CircleQuestionMark, type: "phrase", examples: [{ de: "Studienanfänger fühlen sich oft ins kalte Wasser geworfen, wenn die ersten Klausuren anstehen.", ru: "First-year students often feel thrown in at the deep end when their first exams come up." }] },
    { word: "Erwartungen erfüllen", tr: "[...]", translation: "to meet expectations", icon: CircleCheckBig, type: "phrase", examples: [{ de: "Der Zwang, gesellschaftliche Erwartungen erfüllen zu müssen, ist eine große Belastung.", ru: "Being forced to meet society's expectations is a heavy burden." }] },
    { word: "einen Gang herunterschalten", tr: "[...]", translation: "to slow down a gear", icon: Clock, type: "phrase", examples: [{ de: "Nach dem bestandenen Examen solltest du dringend einen Gang herunterschalten.", ru: "Once you've passed the exam, you urgently need to slow down a gear." }] },
    { word: "sich überfordert fühlen", tr: "[...]", translation: "to feel overwhelmed", icon: BatteryExclamationPoint, type: "phrase", examples: [{ de: "Wenn Sie sich dauerhaft überfordert fühlen, suchen Sie das Gespräch mit der Studienberatung.", ru: "If you constantly feel overwhelmed, talk to the student counseling service." }] }
  ];
  var READING_ARTICLE = [
    {
      paragraph: [
        { de: "Das Bildungssystem gleicht zunehmend einem Hochleistungssport.", ru: "The education system increasingly resembles a high-performance sport." },
        { de: "Bereits in der Grundschule beginnt das Ringen um die besten Noten, angetrieben von der Prämisse, dass nur exzellente Zeugnisse den Weg in eine gesicherte Zukunft ebnen.", ru: "The struggle for the best grades begins as early as elementary school, driven by the premise that only excellent report cards pave the way to a secure future." },
        { de: "Dieser allgegenwärtige Leistungsdruck potenziert sich im universitären Umfeld.", ru: "This omnipresent pressure to perform multiplies at university." },
        { de: "Die Umstellung auf das Bachelor- und Mastersystem im Zuge des Bologna-Prozesses hat die Taktung der Prüfungen drastisch erhöht.", ru: "The switch to the bachelor's and master's system as part of the Bologna Process has drastically increased the frequency of exams." }
      ]
    },
    {
      paragraph: [
        { de: "Die Konsequenzen für die mentale Gesundheit der Studierenden sind alarmierend.", ru: "The consequences for students' mental health are alarming." },
        { de: "Repräsentative Studien belegen einen rasanten Anstieg von psychischen Erkrankungen im akademischen Milieu.", ru: "Representative studies show a rapid rise in mental illness in the academic world." },
        { de: "Immer mehr junge Erwachsene klagen über chronische Erschöpfung, Schlafstörungen und psychosomatische Beschwerden.", ru: "More and more young adults complain of chronic exhaustion, sleep disorders and psychosomatic complaints." },
        { de: "Die ständige Angst, zu versagen oder den Erwartungen – sowohl den eigenen als auch denen der Eltern – nicht gerecht zu werden, wirkt wie ein toxischer Katalysator.", ru: "The constant fear of failing or of not living up to expectations, both their own and their parents', acts like a toxic catalyst." }
      ]
    },
    {
      paragraph: [
        { de: "Ein weiteres Problemfeld ist der unerbittliche Konkurrenzkampf.", ru: "Another problem area is the relentless competition." },
        { de: "Der Notendurchschnitt wird nicht selten als primäres Maß für den persönlichen Wert herangezogen.", ru: "Your grade point average is often used as the primary measure of your personal worth." },
        { de: "Intrinsisch motiviertes Lernen aus purer Neugier weicht einem strategischen “Bulimielernen” – dem kurzfristigen Auswendiglernen enormer Stoffmengen für die nächste Klausur, um diese Informationen kurz darauf wieder zu vergessen.", ru: "Intrinsically motivated learning out of pure curiosity gives way to strategic “bulimic learning”: cramming huge amounts of material for the next exam, only to forget it all shortly afterward." }
      ]
    },
    {
      paragraph: [
        { de: "Um diesem negativen Trend entgegenzuwirken, ist ein fundamentaler Paradigmenwechsel zwingend erforderlich.", ru: "To counter this negative trend, a fundamental paradigm shift is urgently needed." },
        { de: "Universitäten müssen verstärkt präventive Maßnahmen ergreifen, etwa den Ausbau von psychologischen Beratungsstellen und die Implementierung von Entspannungsverfahren im Curriculum.", ru: "Universities must step up preventive measures, such as expanding psychological counseling services and building relaxation techniques into the curriculum." },
        { de: "Darüber hinaus muss die Gesellschaft als Ganzes lernen, Leistung nicht ausschließlich quantitativ zu bewerten.", ru: "On top of that, society as a whole has to learn not to judge achievement in purely quantitative terms." }
      ]
    }
  ];
  var DIALOGS = [
    {
      id: "basic",
      title: "Basic (B2): Talking about an exam",
      replicas: [
        { speaker: "Anna", de: "Hey Thomas, wie läuft die Vorbereitung für die Statistik-Klausur? Ich bin total im Stress.", ru: "Hey Thomas, how's the prep for the statistics exam going? I'm totally stressed out." },
        { speaker: "Thomas", de: "Ehrlich gesagt, gar nicht gut. Der Stoffumfang ist einfach erdrückend. Ich weiß nicht, wo ich anfangen soll.", ru: "Honestly, not well at all. The amount of material is just crushing. I don't know where to start." },
        { speaker: "Anna", de: "Mir geht es ähnlich. Diese ständige Prüfungsangst raubt mir den Schlaf. Sollen wir vielleicht eine Lerngruppe bilden?", ru: "It's the same for me. This constant exam anxiety is robbing me of sleep. Maybe we should form a study group?" },
        { speaker: "Thomas", de: "Das ist eine hervorragende Idee. Zusammen können wir den Druck vielleicht besser bewältigen und offene Fragen klären.", ru: "That's an excellent idea. Together we might handle the pressure better and clear up open questions." }
      ]
    },
    {
      id: "medium",
      title: "Intermediate (B2-C1): Counseling session",
      replicas: [
        { speaker: "Student", de: "Guten Tag, Herr Dr. Weber. Ich komme zu Ihnen, weil ich das Gefühl habe, an meine Belastungsgrenze zu stoßen.", ru: "Hello, Dr. Weber. I've come to see you because I feel like I'm reaching my breaking point." },
        { speaker: "Berater", de: "Guten Tag. Es ist mutig von Ihnen, das offen anzusprechen. Äußert sich diese Überforderung auch in körperlichen Symptomen?", ru: "Hello. It's brave of you to bring this up openly. Does this overload also show in physical symptoms?" },
        { speaker: "Student", de: "Ja, leider. Ich leide unter ständigen Spannungskopfschmerzen und kann kaum noch abschalten. Der Leistungsdruck im Jura-Studium ist immens.", ru: "Yes, unfortunately. I suffer from constant tension headaches and can hardly switch off anymore. The pressure to perform in law school is immense." },
        { speaker: "Berater", de: "Wir müssen unbedingt verhindern, dass Sie in ein Burnout abrutschen. Lassen Sie uns gemeinsam Strategien zur Stressbewältigung erarbeiten und Ihren Studienplan entzerren.", ru: "We absolutely have to keep you from sliding into burnout. Let's work out strategies for coping with stress together and ease up your study schedule." }
      ]
    },
    {
      id: "complex",
      title: "Advanced (C1): Debate about a reform",
      replicas: [
        { speaker: "Studierendenvertreter", de: "Frau Professorin Müller, wir fordern eine tiefgreifende Reform der Prüfungsordnung. Das aktuelle System fördert ausschließlich Bulimielernen und sabotiert nachhaltigen Wissenserwerb.", ru: "Professor Müller, we are calling for a far-reaching reform of the examination regulations. The current system only encourages bulimic learning and sabotages the lasting acquisition of knowledge." },
        { speaker: "Prof. Müller", de: "Ich verstehe Ihre Bedenken durchaus. Allerdings müssen wir als Exzellenzuniversität einen gewissen Standard aufrechterhalten. Eine reine Entwertung der Noten kann nicht die Lösung sein.", ru: "I do understand your concerns. However, as a university of excellence, we have to maintain a certain standard. Simply devaluing grades can't be the solution." },
        { speaker: "Studierendenvertreter", de: "Es geht nicht um Entwertung, sondern um Methodenvielfalt. Wir plädieren für mehr projektbasierte Leistungsnachweise anstelle von standardisierten Multiple-Choice-Klausuren, die enorme Versagensängste schüren.", ru: "It's not about devaluing anything, it's about a variety of methods. We are in favor of more project-based assessment instead of standardized multiple-choice exams, which fuel an enormous fear of failure." },
        { speaker: "Prof. Müller", de: "Ein valider Punkt. Wir könnten im Senat evaluieren, ob sich in bestimmten Modulen alternative Prüfungsformate implementieren lassen, ohne die akademische Rigorosität zu kompromittieren.", ru: "A valid point. In the Senate, we could evaluate whether alternative exam formats can be introduced in certain modules without compromising academic rigor." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Welches Wort beschreibt das kurzfristige Auswendiglernen großer Stoffmengen, die nach der Prüfung schnell vergessen werden?",
      options: ["Die Prokrastination", "Das Bulimielernen", "Die Resilienz", "Der Perfektionismus"],
      correct: 1,
      explanation: "The word “Bulimielernen” (bulimic learning) is a metaphor for “devouring” a huge amount of information before an exam, then “bringing it back up” (writing the test) and quickly forgetting it. It's a typical C1 term in debates about education."
    },
    {
      question: "Ergänzen Sie sinnvoll: 'Beste Noten dürfen nicht dauerhaft auf ______ der psychischen Gesundheit gehen.'",
      options: ["Kosten", "Rechnung", "Schulden", "Ausgaben"],
      correct: 0,
      explanation: "The idiom is “auf Kosten von jemandem/etwas gehen” (to come at the expense of someone or something). It takes auf Kosten + Genitiv (or + von + Dativ). Here: auf Kosten der psychischen Gesundheit."
    },
    {
      question: "Was bedeutet die Phrase 'die Reißleine ziehen' im akademischen Kontext?",
      options: ["Einen Notendurchschnitt verbessern", "Sich dem Konkurrenzkampf stellen", "Eine belastende Situation rechtzeitig abbrechen", "Die Regelstudienzeit verkürzen"],
      correct: 2,
      explanation: "The expression “die Reißleine ziehen” (literally: to pull the ripcord of a parachute) means to stop in time, to quit something that is heading for disaster (for example, taking a leave of absence when burnout threatens)."
    },
    {
      question: "Welche Präposition passt: 'Studierende klagen zunehmend ______ psychosomatische Beschwerden.'",
      options: ["um", "über", "für", "an"],
      correct: 1,
      explanation: "The verb “klagen” (to complain of an illness, pain or circumstances) always takes the preposition “über” + Akkusativ. Don't confuse it with “anklagen” (to accuse)."
    },
    {
      question: "Formen Sie in den Konjunktiv I (indirekte Rede) um: Der Experte sagt: 'Der Druck potenziert sich im universitären Umfeld.'",
      options: ["Der Experte sagt, der Druck potenziert sich...", "Der Experte sagt, der Druck potenzierte sich...", "Der Experte sagt, der Druck potenziere sich...", "Der Experte sagt, der Druck hätte sich potenziert..."],
      correct: 2,
      explanation: "Formal texts use Konjunktiv I for reported speech. In the 3rd person singular (er/sie/es), the verb “potenzieren” has the form “potenziere” (stem + the ending -e)."
    },
    {
      question: "Was ist das Gegenteil (Antonym) von 'sich dem Vergleich entziehen'?",
      options: ["Sich dem Vergleich aussetzen", "Symptome überspielen", "Einen Ausgleich schaffen", "Sich ins kalte Wasser werfen"],
      correct: 0,
      explanation: "“Sich etwas (Dativ) entziehen” means to avoid or evade something. The opposite is to expose yourself to something: “sich etwas (Dativ) aussetzen” (here: to expose yourself to comparison)."
    }
  ];
  var PERSONAS = [
    {
      id: "prof",
      name: "Prof. Dr. Klein",
      role: "Strenge Dozentin",
      avatar: GraduationCap,
      prompt: "Du bist Prof. Dr. Klein, eine sehr strenge, akademische Dozentin an einer deutschen Elite-Universität. Du forderst Höchstleistungen. Du sprichst formell (Sie), verwendest komplexe C1-Strukturen und Fachbegriffe. Thema: Leistungsdruck."
    },
    {
      id: "psy",
      name: "Dr. Meier",
      role: "Uni-Psychologe",
      avatar: Brain,
      prompt: "Du bist Dr. Meier, ein empathischer Psychologe bei der Studienberatung. Du hilfst gestressten Studierenden. Du sprichst formell (Sie), aber warm und verständnisvoll. C1-Niveau. Thema: Umgang mit Prüfungsangst und Stress."
    },
    {
      id: "student",
      name: "Lukas",
      role: "Gestresster Kommilitone",
      avatar: User,
      prompt: "Du bist Lukas, ein Master-Student. Du bist chronisch gestresst, leidest unter Prokrastination und Prüfungsangst. Du sprichst informell (du) mit einem Kommilitonen. B2/C1-Niveau, authentische Studentensprache. Thema: Unikram und Stress."
    }
  ];
  var TTSButton = ({ text, className = "" }) => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const playAudio = async (e) => {
      e.stopPropagation();
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
        return;
      }
      setIsLoading(true);
      try {
        const response = await retryFetch(API_URL_TTS, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } }
                // Немецко-совместимый голос
              }
            }
          })
        });
        const data = await response.json();
        const base64Data = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Data) {
          const float32Array = base64ToFloat32Array(base64Data);
          const wavBlob = pcmToWav(float32Array);
          const url = URL.createObjectURL(wavBlob);
          const audio = new Audio(url);
          audioRef.current = audio;
          audio.onended = () => setIsPlaying(false);
          audio.play();
          setIsPlaying(true);
        }
      } catch (error) {
        console.error("TTS Error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: playAudio,
        className: `p-2 rounded-full transition-all duration-300 ${isPlaying ? "bg-[#48CAE4] text-[#0B132B]" : "bg-white/10 text-[#48CAE4] hover:bg-white/20"} ${className}`,
        title: "Play audio",
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size: 18, className: "animate-spin" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
      }
    );
  };
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroImg, setHeroImg] = (0, import_react4.useState)("");
    (0, import_react4.useEffect)(() => {
      const fetchImg = async () => {
        try {
          const res = await fetch(API_URL_IMAGE, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              instances: { prompt: "Pixar 3d style illustration, surrealism, a student sitting at a desk surrounded by floating giant grades, test papers, and ticking clocks. Medical or clinical lighting, deep navy and teal colors, soft glowing shadows. High quality." },
              parameters: { sampleCount: 1 }
            })
          });
          const data = await res.json();
          if (data.predictions?.[0]?.bytesBase64Encoded) {
            setHeroImg(`data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`);
          }
        } catch (err) {
          console.error("Image generation failed", err);
        }
      };
      if (API_KEY) fetchImg();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-[#0B132B] text-slate-100 font-sans selection:bg-[#48CAE4] selection:text-[#0B132B]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-64 md:h-80 overflow-hidden flex items-end pb-8 px-6 md:px-12", children: [
        heroImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-cover bg-center transition-opacity duration-1000", style: { backgroundImage: `url(${heroImg})` }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/80 to-transparent" }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-tr from-[#0B132B] to-slate-800 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin text-[#48CAE4] opacity-50", size: 40 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 w-full max-w-5xl mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-3 py-1 mb-3 rounded-full bg-[#48CAE4]/20 border border-[#48CAE4]/30 text-[#48CAE4] text-xs font-bold tracking-wider uppercase backdrop-blur-md", children: "Level B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold text-white mb-2 leading-tight shadow-sm", children: "Leistungsdruck im Bildungssystem" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 md:text-lg max-w-2xl text-shadow", children: "Stress and pressure to perform: how grades affect your mental health. An in-depth German course." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-[#0B132B]/80 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-4 flex justify-center gap-2 md:gap-4 overflow-x-auto no-scrollbar", children: [
        { id: "vocab", icon: BookOpen, label: "Vocabulary" },
        { id: "reading", icon: FileText, label: "Text" },
        { id: "dialogs", icon: MessageSquare, label: "Dialogues" },
        { id: "quiz", icon: Target, label: "Quiz" },
        { id: "chat", icon: Bot, label: "Chat practice" }
      ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all duration-300 whitespace-nowrap font-medium text-sm md:text-base ${activeTab === tab.id ? "bg-[#48CAE4] text-[#0B132B] shadow-[0_0_20px_rgba(72,202,228,0.4)]" : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18 }),
            " ",
            tab.label
          ]
        },
        tab.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-12 min-h-[60vh]", children: [
        activeTab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabSection, {}),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {}),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {}),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "border-t border-white/10 mt-12 py-8 text-center text-slate-500 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2026 by Stellas Language" }) })
    ] });
  }
  function VocabSection() {
    const words = VOCABULARY.filter((v) => v.type === "word");
    const phrases = VOCABULARY.filter((v) => v.type === "phrase");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold mb-6 text-white flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-[#48CAE4]" }),
        " Advanced vocabulary (B2-C1)"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 mb-8", children: "Learn the key terms and expressions. Tap a card to see examples in context." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold mb-4 text-[#48CAE4]", children: "Nouns & terms" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-12", children: words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold mb-4 text-[#48CAE4]", children: "Set phrases & idioms" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) })
    ] });
  }
  function VocabCard({ item }) {
    const [expanded, setExpanded] = (0, import_react4.useState)(false);
    const Icon2 = item.icon;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: `bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-5 cursor-pointer transition-all duration-300 hover:bg-white/10 hover:border-[#48CAE4]/30 ${expanded ? "ring-1 ring-[#48CAE4]/50 shadow-[0_0_30px_rgba(72,202,228,0.1)]" : ""}`,
        onClick: () => setExpanded(!expanded),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3 bg-[#0B132B]/50 rounded-2xl shrink-0 h-fit text-[#48CAE4]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: "text-lg font-bold text-white mb-1 flex items-center gap-2", children: item.word }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 text-sm text-slate-400", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-mono text-[#EF476F]", children: item.tr }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "italic", children: item.translation })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: item.word }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 20, className: `text-slate-500 transition-transform duration-300 ${expanded ? "rotate-180" : ""}` })
            ] })
          ] }),
          expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-5 pt-5 border-t border-white/10 space-y-4", onClick: (e) => e.stopPropagation(), children: item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#0B132B]/40 rounded-2xl p-4 relative group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white mb-2 pr-10 leading-relaxed font-medium", children: ex.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-400 leading-relaxed", children: ex.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: ex.de, className: "scale-90" }) })
          ] }, idx)) })
        ]
      }
    );
  }
  function ReadingSection() {
    const fullText = READING_ARTICLE.map((p) => p.paragraph.map((s) => s.de).join(" ")).join("\n\n");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500 max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold text-white flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "text-[#48CAE4]" }),
          " Academic article"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 bg-white/5 p-2 rounded-2xl pr-4 border border-white/10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: fullText }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-slate-300 font-medium", children: "Listen to the whole article" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 mb-8 border-l-2 border-[#EF476F] pl-4 italic", children: "Tap the sentences in the text to see a professional translation." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: READING_ARTICLE.map((paragraph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 leading-relaxed text-lg shadow-lg", children: paragraph.paragraph.map((sentence, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSentence, { sentence }, sIdx)) }, pIdx)) })
    ] });
  }
  function ReadingSentence({ sentence }) {
    const [showTr, setShowTr] = (0, import_react4.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "inline-block mb-1 mr-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "span",
        {
          className: `cursor-pointer transition-colors duration-200 ${showTr ? "bg-[#48CAE4]/20 text-white rounded px-1" : "hover:bg-white/10 rounded px-1"}`,
          onClick: () => setShowTr(!showTr),
          children: sentence.de
        }
      ),
      showTr && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block mt-2 mb-4 p-3 bg-[#0B132B] border-l-2 border-[#48CAE4] rounded-r-xl text-sm text-slate-300 shadow-inner animate-in slide-in-from-top-1", children: sentence.ru })
    ] });
  }
  function DialogsSection() {
    const [activeLevel, setActiveLevel] = (0, import_react4.useState)(DIALOGS[0].id);
    const activeDialog = DIALOGS.find((d) => d.id === activeLevel);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500 max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold mb-6 text-white flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "text-[#48CAE4]" }),
        " Situational dialogues"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex bg-white/5 p-1 rounded-2xl mb-8 border border-white/10 w-fit", children: DIALOGS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveLevel(d.id),
          className: `px-4 py-2 rounded-xl text-sm font-medium transition-colors ${activeLevel === d.id ? "bg-[#48CAE4] text-[#0B132B]" : "text-slate-400 hover:text-white"}`,
          children: d.title.split(":")[0]
        },
        d.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-lg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold mb-6 text-white border-b border-white/10 pb-4", children: activeDialog.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: activeDialog.replicas.map((rep, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${idx % 2 !== 0 ? "flex-row-reverse" : ""}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-inner ${idx % 2 === 0 ? "bg-slate-700 text-white" : "bg-[#48CAE4]/20 text-[#48CAE4]"}`, children: rep.speaker[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs text-slate-500 font-medium uppercase tracking-wider", children: rep.speaker })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex-1 max-w-[80%] rounded-2xl p-4 relative group ${idx % 2 === 0 ? "bg-[#0B132B]/80 rounded-tl-none border border-white/5" : "bg-[#48CAE4]/10 rounded-tr-none border border-[#48CAE4]/20"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-white text-lg mb-2 pr-8", children: rep.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-400 italic", children: rep.ru }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: rep.de, className: "scale-75 opacity-50 group-hover:opacity-100" }) })
          ] })
        ] }, idx)) })
      ] })
    ] });
  }
  function QuizSection() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedOpt, setSelectedOpt] = (0, import_react4.useState)(null);
    const [showResult, setShowResult] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const q = QUIZ[currentQ];
    const handleSelect = (idx) => {
      if (showResult) return;
      setSelectedOpt(idx);
      setShowResult(true);
      if (idx === q.correct) setScore(score + 1);
    };
    const nextQ = () => {
      setSelectedOpt(null);
      setShowResult(false);
      setCurrentQ(currentQ + 1);
    };
    const reset = () => {
      setCurrentQ(0);
      setScore(0);
      setSelectedOpt(null);
      setShowResult(false);
    };
    if (currentQ >= QUIZ.length) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500 text-center max-w-lg mx-auto mt-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { size: 64, className: "mx-auto text-[#48CAE4] mb-6" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-white mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-300 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[#48CAE4] font-bold", children: score }),
          " of ",
          QUIZ.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: reset, className: "bg-[#48CAE4] text-[#0B132B] font-bold py-3 px-8 rounded-2xl hover:bg-[#3db2c9] transition-colors flex items-center gap-2 mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
          " Start over"
        ] })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500 max-w-2xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6 text-sm font-medium text-slate-400", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "text-[#48CAE4]", size: 18 }),
          " Knowledge check (C1)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-lg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl md:text-2xl font-bold text-white mb-8 leading-tight", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3 mb-8", children: q.options.map((opt, idx) => {
          let btnClass = "w-full text-left p-4 rounded-2xl border transition-all duration-300 text-lg ";
          if (!showResult) {
            btnClass += "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-slate-200";
          } else {
            if (idx === q.correct) btnClass += "border-emerald-500/50 bg-emerald-500/10 text-emerald-300";
            else if (idx === selectedOpt) btnClass += "border-rose-500/50 bg-rose-500/10 text-rose-300";
            else btnClass += "border-white/5 bg-transparent text-slate-500 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: () => handleSelect(idx), disabled: showResult, className: btnClass, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
            showResult && idx === q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 20, className: "text-emerald-400" }),
            showResult && idx === selectedOpt && idx !== q.correct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 20, className: "text-rose-400" })
          ] }) }, idx);
        }) }),
        showResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in slide-in-from-bottom-2 bg-[#0B132B]/80 border border-[#48CAE4]/30 rounded-2xl p-5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "text-[#48CAE4] font-bold mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 18 }),
            " Explanation:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 text-sm leading-relaxed", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: nextQ, className: "mt-5 w-full bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-xl transition-colors", children: "Next question" })
        ] })
      ] })
    ] });
  }
  function ChatSection() {
    const [activePersonaId, setActivePersonaId] = (0, import_react4.useState)(PERSONAS[0].id);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const activePersona = PERSONAS.find((p) => p.id === activePersonaId);
    (0, import_react4.useEffect)(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);
    (0, import_react4.useEffect)(() => {
      setMessages([
        { role: "model", text: `Hallo. Ich bin ${activePersona.name}. Worum geht es heute?`, isInitial: true }
      ]);
    }, [activePersonaId]);
    const sendMessage = async (e) => {
      e?.preventDefault();
      if (!input.trim() || isTyping) return;
      const userText = input.trim();
      setInput("");
      const newMessages = [...messages, { role: "user", text: userText }];
      setMessages(newMessages);
      setIsTyping(true);
      try {
        const history = newMessages.map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }]
        }));
        const payload = {
          contents: history,
          systemInstruction: { parts: [{ text: activePersona.prompt }] },
          generationConfig: { temperature: 0.7, maxOutputTokens: 250 }
        };
        const response = await retryFetch(API_URL_TEXT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          setMessages([...newMessages, { role: "model", text: aiText }]);
        }
      } catch (error) {
        console.error("Chat API Error:", error);
        setMessages([...newMessages, { role: "model", text: "Entschuldigung, es gab einen Systemfehler. (API Error)" }]);
      } finally {
        setIsTyping(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500 max-w-4xl mx-auto flex flex-col md:flex-row gap-6 h-[70vh] min-h-[600px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-64 flex flex-row md:flex-col gap-3 overflow-x-auto no-scrollbar shrink-0", children: [
        PERSONAS.map((p) => {
          const Icon2 = p.avatar;
          const isActive = activePersonaId === p.id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => setActivePersonaId(p.id),
              className: `flex items-center gap-3 p-4 rounded-2xl transition-all text-left min-w-[200px] border ${isActive ? "bg-[#48CAE4]/10 border-[#48CAE4] shadow-[0_0_15px_rgba(72,202,228,0.2)]" : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30"}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-xl ${isActive ? "bg-[#48CAE4] text-[#0B132B]" : "bg-slate-700 text-slate-300"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { size: 24 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { className: `font-bold ${isActive ? "text-[#48CAE4]" : "text-slate-200"}`, children: p.name }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-400", children: p.role })
                ] })
              ]
            },
            p.id
          );
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-auto hidden md:block p-4 bg-[#EF476F]/10 border border-[#EF476F]/20 rounded-2xl text-xs text-[#EF476F]", children: "Write only in German. The replies are written in advance: say your part out loud or type it." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col overflow-hidden shadow-2xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#0B132B]/50 p-4 border-b border-white/10 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(activePersona.avatar, { className: "text-[#48CAE4]", size: 24 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-[#48CAE4]", children: "Online - B2/C1 simulator" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-4 md:p-6 space-y-6", children: [
          messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${m.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] md:max-w-[75%] rounded-2xl p-4 relative group ${m.role === "user" ? "bg-[#48CAE4] text-[#0B132B] rounded-br-sm" : "bg-[#0B132B] border border-white/10 text-slate-200 rounded-bl-sm shadow-md"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-[15px] leading-relaxed ${m.role === "model" ? "pr-10" : ""}`, children: m.text }),
            m.role === "model" && !m.isInitial && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-2 right-2", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: m.text, className: "scale-75" }) })
          ] }) }, i)),
          isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#0B132B] border border-white/10 rounded-2xl rounded-bl-sm p-4 flex gap-1 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[#48CAE4] animate-bounce", style: { animationDelay: "0ms" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[#48CAE4] animate-bounce", style: { animationDelay: "150ms" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[#48CAE4] animate-bounce", style: { animationDelay: "300ms" } })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", { onSubmit: sendMessage, className: "p-4 bg-[#0B132B]/80 border-t border-white/10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              value: input,
              onChange: (e) => setInput(e.target.value),
              placeholder: "Antworten Sie auf Deutsch...",
              className: "w-full bg-white/5 border border-white/20 focus:border-[#48CAE4] rounded-full py-3 pl-5 pr-14 outline-none text-white placeholder-slate-500 transition-colors",
              disabled: isTyping
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "submit",
              disabled: !input.trim() || isTyping,
              className: "absolute right-2 p-2 bg-[#48CAE4] hover:bg-[#3db2c9] disabled:bg-slate-700 disabled:text-slate-500 text-[#0B132B] rounded-full transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 })
            }
          )
        ] }) })
      ] })
    ] });
  }
  var app_default = App;

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = app_default || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
