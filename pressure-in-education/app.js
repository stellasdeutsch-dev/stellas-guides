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
    { word: "der Leistungsdruck", tr: "[ˈlaɪ̯stʊŋsˌdʁʊk]", translation: "давление успеваемости", icon: TrendingUp, type: "word", examples: [{ de: "Der gesellschaftliche Leistungsdruck zwingt viele Studierende in die Erschöpfung.", ru: "Социальное давление успеваемости доводит многих студентов до истощения." }] },
    { word: "die Prüfungsangst", tr: "[ˈpʁyːfʊŋsˌʔaŋst]", translation: "страх перед экзаменами", icon: TriangleExclamationPoint, type: "word", examples: [{ de: "Pathologische Prüfungsangst kann zu völligen Blackouts während der Klausur führen.", ru: "Патологический страх перед экзаменами может привести к полным провалам в памяти во время контрольной." }] },
    { word: "die Versagensangst", tr: "[fɛɐ̯ˈzaːɡn̩sˌʔaŋst]", translation: "боязнь неудачи", icon: BatteryExclamationPoint, type: "word", examples: [{ de: "Ihre ständige Versagensangst hindert sie daran, ihr volles Potenzial auszuschöpfen.", ru: "Ее постоянная боязнь неудачи мешает ей раскрыть свой полный потенциал." }] },
    { word: "das Erschöpfungssyndrom", tr: "[ɛɐ̯ˈʃœpfʊŋszʏnˌdʁoːm]", translation: "синдром истощения (выгорание)", icon: Activity, type: "word", examples: [{ de: "Immer mehr junge Menschen leiden unter einem diagnostizierten Erschöpfungssyndrom.", ru: "Все больше молодых людей страдают от диагностированного синдрома истощения." }] },
    { word: "die Resilienz", tr: "[ʁeziˈli̯ɛnt͡s]", translation: "стрессоустойчивость, жизнестойкость", icon: ShieldCheck, type: "word", examples: [{ de: "Psychologische Resilienz ist ein entscheidender Faktor, um den universitären Alltag zu bewältigen.", ru: "Психологическая стрессоустойчивость – решающий фактор для преодоления университетских будней." }] },
    { word: "der Notendurchschnitt", tr: "[ˈnoːtn̩ˌdʊʁçʃnɪt]", translation: "средний балл", icon: Target, type: "word", examples: [{ de: "Der Numerus Clausus erfordert einen exzellenten Notendurchschnitt für medizinische Studiengänge.", ru: "Проходной балл требует отличного среднего балла для медицинских специальностей." }] },
    { word: "der Kommilitone", tr: "[kɔmiliˈtoːnə]", translation: "сокурсник", icon: User, type: "word", examples: [{ de: "Der ständige Vergleich mit den Kommilitonen verschärft das Stressempfinden erheblich.", ru: "Постоянное сравнение с сокурсниками значительно обостряет чувство стресса." }] },
    { word: "die Erwartungshaltung", tr: "[ɛɐ̯ˈvaʁtʊŋsˌhaltʊŋ]", translation: "ожидания (настрой)", icon: Brain, type: "word", examples: [{ de: "Die überzogene Erwartungshaltung der Eltern ist oft der Auslöser für psychosomatische Beschwerden.", ru: "Завышенные ожидания родителей часто являются триггером психосоматических расстройств." }] },
    { word: "die Überforderung", tr: "[yːbɐˈfɔʁdəʁʊŋ]", translation: "перенапряжение, чрезмерная нагрузка", icon: BatteryExclamationPoint, type: "word", examples: [{ de: "Chronische Überforderung kann langfristig in eine schwere Depression münden.", ru: "Хроническая чрезмерная нагрузка в долгосрочной перспективе может вылиться в тяжелую депрессию." }] },
    { word: "der Ausgleich", tr: "[ˈaʊ̯sˌɡlaɪ̯ç]", translation: "баланс, компенсация", icon: Heart, type: "word", examples: [{ de: "Ein sportlicher Ausgleich ist unabdingbar, um die mentale Gesundheit aufrechtzuerhalten.", ru: "Спортивный баланс необходим для поддержания психического здоровья." }] },
    { word: "die Selbstzweifel", tr: "[ˈzɛlpstˌt͡svaɪ̯fl̩]", translation: "сомнения в себе", icon: CircleQuestionMark, type: "word", examples: [{ de: "Trotz hervorragender Leistungen plagen sie tiefe Selbstzweifel.", ru: "Несмотря на выдающиеся результаты, ее мучают глубокие сомнения в себе." }] },
    { word: "die Regelstudienzeit", tr: "[ˈʁeːɡl̩ˌʃtuːdi̯ənt͡saɪ̯t]", translation: "нормативный срок обучения", icon: Clock, type: "word", examples: [{ de: "Das Festhalten an der Regelstudienzeit erzeugt einen immensen zeitlichen Druck.", ru: "Стремление уложиться в нормативный срок обучения создает огромное давление времени." }] },
    { word: "der Konkurrenzkampf", tr: "[kɔŋkʊˈʁɛnt͡sˌkamp͡f]", translation: "конкурентная борьба", icon: Zap, type: "word", examples: [{ de: "Der unerbittliche Konkurrenzkampf um begehrte Praktikumsplätze ist ermüdend.", ru: "Безжалостная конкурентная борьба за желанные места стажировки утомляет." }] },
    { word: "die Prokrastination", tr: "[pʁokʁastinaˈt͡si̯oːn]", translation: "прокрастинация", icon: Clock, type: "word", examples: [{ de: "Prokrastination ist oft kein Zeichen von Faulheit, sondern ein Bewältigungsmechanismus bei Angst.", ru: "Прокрастинация часто является не признаком лени, а механизмом совладания при тревоге." }] },
    { word: "der Perfektionismus", tr: "[pɛʁfɛkt͡si̯oˈnɪsmʊs]", translation: "перфекционизм", icon: Target, type: "word", examples: [{ de: "Toxischer Perfektionismus führt unweigerlich zur völligen Erschöpfung.", ru: "Токсичный перфекционизм неминуемо ведет к полному истощению." }] },
    { word: "das Aufnahmekriterium", tr: "[ˈaʊ̯fnaːməkʁiˌteːʁiʊm]", translation: "критерий приема", icon: FileText, type: "word", examples: [{ de: "Die strengen Aufnahmekriterien elitärer Universitäten sieben gnadenlos aus.", ru: "Строгие критерии приема элитных университетов безжалостно отсеивают (кандидатов)." }] },
    { word: "die Belastungsgrenze", tr: "[bəˈlastʊŋsˌɡʁɛnt͡sə]", translation: "предел выносливости/нагрузки", icon: Activity, type: "word", examples: [{ de: "Viele Studierende überschreiten während der Klausurphase ihre persönliche Belastungsgrenze.", ru: "Многие студенты превышают свой личный предел нагрузки во время экзаменационной сессии." }] },
    { word: "der Studienabbruch", tr: "[ˈʃtuːdi̯ənˌʔapbʁʊx]", translation: "отчисление, прекращение учебы", icon: CircleX, type: "word", examples: [{ de: "Ein Studienabbruch wird in der Gesellschaft leider immer noch oft als persönliches Versagen stigmatisiert.", ru: "Прекращение учебы в обществе, к сожалению, все еще часто стигматизируется как личная неудача." }] },
    { word: "der Leistungsnachweis", tr: "[ˈlaɪ̯stʊŋsˌnaːxvaɪ̯s]", translation: "документ об успеваемости/зачет", icon: FileText, type: "word", examples: [{ de: "Das ständige Erbringen von Leistungsnachweisen lässt kaum Raum für intrinsische Motivation.", ru: "Постоянное предоставление документов об успеваемости почти не оставляет места для внутренней мотивации." }] },
    { word: "das Entspannungsverfahren", tr: "[ɛntˈʃpanʊŋsfɛɐ̯ˌfaːʁən]", translation: "метод релаксации", icon: Brain, type: "word", examples: [{ de: "Kognitive Entspannungsverfahren können helfen, das Stresslevel signifikant zu senken.", ru: "Когнитивные методы релаксации могут помочь значительно снизить уровень стресса." }] },
    // Фразы
    { word: "unter enormem Druck stehen", tr: "[...]", translation: "находиться под огромным давлением", icon: BatteryExclamationPoint, type: "phrase", examples: [{ de: "Kurz vor den Abschlussprüfungen stehen die meisten Absolventen unter enormem Druck.", ru: "Незадолго до выпускных экзаменов большинство выпускников находятся под огромным давлением." }] },
    { word: "den eigenen Ansprüchen nicht genügen", tr: "[...]", translation: "не соответствовать собственным требованиям", icon: Target, type: "phrase", examples: [{ de: "Es ist quälend, das Gefühl zu haben, den eigenen Ansprüchen nicht zu genügen.", ru: "Мучительно иметь чувство, что ты не соответствуешь собственным требованиям." }] },
    { word: "an die Belastungsgrenze stoßen", tr: "[...]", translation: "достичь предела выносливости", icon: Activity, type: "phrase", examples: [{ de: "Wer ständig Überstunden macht, wird unweigerlich an seine Belastungsgrenze stoßen.", ru: "Тот, кто постоянно работает сверхурочно, неминуемо достигнет предела своей выносливости." }] },
    { word: "auf Kosten der Gesundheit gehen", tr: "[...]", translation: "вредить здоровью (идти за счет здоровья)", icon: Heart, type: "phrase", examples: [{ de: "Beste Noten dürfen nicht dauerhaft auf Kosten der physischen und psychischen Gesundheit gehen.", ru: "Лучшие оценки не должны достигаться постоянно в ущерб физическому и психическому здоровью." }] },
    { word: "Symptome überspielen", tr: "[...]", translation: "скрывать/маскировать симптомы", icon: ShieldCheck, type: "phrase", examples: [{ de: "Viele versuchen, ihre depressiven Symptome mit falscher Fröhlichkeit zu überspielen.", ru: "Многие пытаются скрыть свои депрессивные симптомы за фальшивой жизнерадостностью." }] },
    { word: "die Reißleine ziehen", tr: "[...]", translation: "нажать на тормоза / вовремя остановиться", icon: TriangleExclamationPoint, type: "phrase", examples: [{ de: "Bevor es zum völligen Zusammenbruch kam, hat er glücklicherweise die Reißleine gezogen.", ru: "Прежде чем дело дошло до полного срыва, он, к счастью, вовремя остановился." }] },
    { word: "einen Ausgleich schaffen", tr: "[...]", translation: "создать баланс / найти отдушину", icon: Zap, type: "phrase", examples: [{ de: "Es ist essenziell, neben dem fordernden Studium einen Ausgleich zu schaffen.", ru: "Очень важно создать баланс помимо требовательной учебы." }] },
    { word: "Hilfe in Anspruch nehmen", tr: "[...]", translation: "воспользоваться помощью / обратиться за помощью", icon: User, type: "phrase", examples: [{ de: "Zögern Sie nicht, professionelle psychologische Hilfe in Anspruch zu nehmen.", ru: "Не стесняйтесь обращаться за профессиональной психологической помощью." }] },
    { word: "Prioritäten setzen", tr: "[...]", translation: "расставлять приоритеты", icon: Target, type: "phrase", examples: [{ de: "Um der Flut an Aufgaben Herr zu werden, muss man rigoros Prioritäten setzen.", ru: "Чтобы справиться с потоком задач, нужно жестко расставлять приоритеты." }] },
    { word: "den Kopf freibekommen", tr: "[...]", translation: "проветрить голову / отвлечься", icon: Brain, type: "phrase", examples: [{ de: "Ein langer Spaziergang im Wald hilft oft am besten, um den Kopf freizubekommen.", ru: "Долгая прогулка в лесу часто лучше всего помогает проветрить голову." }] },
    { word: "sich dem Vergleich entziehen", tr: "[...]", translation: "избегать сравнения", icon: CircleX, type: "phrase", examples: [{ de: "Es ist befreiend, sich dem ständigen sozialen Vergleich bewusst zu entziehen.", ru: "Освобождает, когда сознательно избегаешь постоянного социального сравнения." }] },
    { word: "ins kalte Wasser geworfen werden", tr: "[...]", translation: "быть брошенным в холодную воду (начать без подготовки)", icon: CircleQuestionMark, type: "phrase", examples: [{ de: "Studienanfänger fühlen sich oft ins kalte Wasser geworfen, wenn die ersten Klausuren anstehen.", ru: "Первокурсники часто чувствуют себя брошенными в холодную воду, когда приближаются первые экзамены." }] },
    { word: "Erwartungen erfüllen", tr: "[...]", translation: "оправдывать ожидания", icon: CircleCheckBig, type: "phrase", examples: [{ de: "Der Zwang, gesellschaftliche Erwartungen erfüllen zu müssen, ist eine große Belastung.", ru: "Принуждение оправдывать общественные ожидания – это большое бремя." }] },
    { word: "einen Gang herunterschalten", tr: "[...]", translation: "сбавить обороты", icon: Clock, type: "phrase", examples: [{ de: "Nach dem bestandenen Examen solltest du dringend einen Gang herunterschalten.", ru: "После сданного экзамена тебе следует срочно сбавить обороты." }] },
    { word: "sich überfordert fühlen", tr: "[...]", translation: "чувствовать себя перегруженным", icon: BatteryExclamationPoint, type: "phrase", examples: [{ de: "Wenn Sie sich dauerhaft überfordert fühlen, suchen Sie das Gespräch mit der Studienberatung.", ru: "Если вы постоянно чувствуете себя перегруженным, поговорите с консультантом по учебе." }] }
  ];
  var READING_ARTICLE = [
    {
      paragraph: [
        { de: "Das Bildungssystem gleicht zunehmend einem Hochleistungssport.", ru: "Система образования все больше напоминает спорт высших достижений." },
        { de: "Bereits in der Grundschule beginnt das Ringen um die besten Noten, angetrieben von der Prämisse, dass nur exzellente Zeugnisse den Weg in eine gesicherte Zukunft ebnen.", ru: "Уже в начальной школе начинается борьба за лучшие оценки, подстегиваемая предпосылкой, что только отличные аттестаты прокладывают путь в обеспеченное будущее." },
        { de: "Dieser allgegenwärtige Leistungsdruck potenziert sich im universitären Umfeld.", ru: "Это вездесущее давление успеваемости многократно усиливается в университетской среде." },
        { de: "Die Umstellung auf das Bachelor- und Mastersystem im Zuge des Bologna-Prozesses hat die Taktung der Prüfungen drastisch erhöht.", ru: "Переход на систему бакалавриата и магистратуры в ходе Болонского процесса резко увеличил частоту экзаменов." }
      ]
    },
    {
      paragraph: [
        { de: "Die Konsequenzen für die mentale Gesundheit der Studierenden sind alarmierend.", ru: "Последствия для психического здоровья студентов вызывают тревогу." },
        { de: "Repräsentative Studien belegen einen rasanten Anstieg von psychischen Erkrankungen im akademischen Milieu.", ru: "Репрезентативные исследования подтверждают стремительный рост психических заболеваний в академической среде." },
        { de: "Immer mehr junge Erwachsene klagen über chronische Erschöpfung, Schlafstörungen und psychosomatische Beschwerden.", ru: "Все больше молодых людей жалуются на хроническое истощение, нарушения сна и психосоматические расстройства." },
        { de: "Die ständige Angst, zu versagen oder den Erwartungen – sowohl den eigenen als auch denen der Eltern – nicht gerecht zu werden, wirkt wie ein toxischer Katalysator.", ru: "Постоянный страх потерпеть неудачу или не оправдать ожидания – как собственные, так и родительские – действует как токсичный катализатор." }
      ]
    },
    {
      paragraph: [
        { de: "Ein weiteres Problemfeld ist der unerbittliche Konkurrenzkampf.", ru: "Еще одна проблемная область – безжалостная конкурентная борьба." },
        { de: "Der Notendurchschnitt wird nicht selten als primäres Maß für den persönlichen Wert herangezogen.", ru: "Средний балл нередко используется как первичная мера личной ценности." },
        { de: "Intrinsisch motiviertes Lernen aus purer Neugier weicht einem strategischen “Bulimielernen” – dem kurzfristigen Auswendiglernen enormer Stoffmengen für die nächste Klausur, um diese Informationen kurz darauf wieder zu vergessen.", ru: "Внутренне мотивированное обучение из чистого любопытства уступает место стратегическому “булимическому обучению” – краткосрочному заучиванию огромных объемов материала для следующего экзамена, чтобы вскоре после этого забыть эту информацию." }
      ]
    },
    {
      paragraph: [
        { de: "Um diesem negativen Trend entgegenzuwirken, ist ein fundamentaler Paradigmenwechsel zwingend erforderlich.", ru: "Чтобы противодействовать этой негативной тенденции, настоятельно необходима фундаментальная смена парадигмы." },
        { de: "Universitäten müssen verstärkt präventive Maßnahmen ergreifen, etwa den Ausbau von psychologischen Beratungsstellen und die Implementierung von Entspannungsverfahren im Curriculum.", ru: "Университеты должны усиленно принимать превентивные меры, такие как расширение психологических консультационных центров и внедрение методов релаксации в учебную программу." },
        { de: "Darüber hinaus muss die Gesellschaft als Ganzes lernen, Leistung nicht ausschließlich quantitativ zu bewerten.", ru: "Кроме того, общество в целом должно научиться оценивать достижения не исключительно количественно." }
      ]
    }
  ];
  var DIALOGS = [
    {
      id: "basic",
      title: "Базовый (B2): Обсуждение экзамена",
      replicas: [
        { speaker: "Anna", de: "Hey Thomas, wie läuft die Vorbereitung für die Statistik-Klausur? Ich bin total im Stress.", ru: "Привет, Томас, как идет подготовка к экзамену по статистике? Я в полном стрессе." },
        { speaker: "Thomas", de: "Ehrlich gesagt, gar nicht gut. Der Stoffumfang ist einfach erdrückend. Ich weiß nicht, wo ich anfangen soll.", ru: "Честно говоря, совсем не хорошо. Объем материала просто подавляющий. Я не знаю, с чего начать." },
        { speaker: "Anna", de: "Mir geht es ähnlich. Diese ständige Prüfungsangst raubt mir den Schlaf. Sollen wir vielleicht eine Lerngruppe bilden?", ru: "У меня похожая ситуация. Этот постоянный страх перед экзаменами лишает меня сна. Может, нам создать учебную группу?" },
        { speaker: "Thomas", de: "Das ist eine hervorragende Idee. Zusammen können wir den Druck vielleicht besser bewältigen und offene Fragen klären.", ru: "Это отличная идея. Вместе мы, возможно, сможем лучше справиться с давлением и прояснить открытые вопросы." }
      ]
    },
    {
      id: "medium",
      title: "Средний (B2-C1): Консультация",
      replicas: [
        { speaker: "Student", de: "Guten Tag, Herr Dr. Weber. Ich komme zu Ihnen, weil ich das Gefühl habe, an meine Belastungsgrenze zu stoßen.", ru: "Добрый день, доктор Вебер. Я пришел к вам, потому что чувствую, что достигаю своего предела выносливости." },
        { speaker: "Berater", de: "Guten Tag. Es ist mutig von Ihnen, das offen anzusprechen. Äußert sich diese Überforderung auch in körperlichen Symptomen?", ru: "Добрый день. Это смело с вашей стороны – открыто заговорить об этом. Проявляется ли это перенапряжение также в физических симптомах?" },
        { speaker: "Student", de: "Ja, leider. Ich leide unter ständigen Spannungskopfschmerzen und kann kaum noch abschalten. Der Leistungsdruck im Jura-Studium ist immens.", ru: "Да, к сожалению. Я страдаю от постоянных головных болей напряжения и почти не могу отключиться. Давление успеваемости на юридическом факультете огромно." },
        { speaker: "Berater", de: "Wir müssen unbedingt verhindern, dass Sie in ein Burnout abrutschen. Lassen Sie uns gemeinsam Strategien zur Stressbewältigung erarbeiten und Ihren Studienplan entzerren.", ru: "Мы должны обязательно предотвратить ваше скатывание в выгорание. Давайте вместе разработаем стратегии по преодолению стресса и разгрузим ваш учебный план." }
      ]
    },
    {
      id: "complex",
      title: "Сложный (C1): Дискуссия о реформе",
      replicas: [
        { speaker: "Studierendenvertreter", de: "Frau Professorin Müller, wir fordern eine tiefgreifende Reform der Prüfungsordnung. Das aktuelle System fördert ausschließlich Bulimielernen und sabotiert nachhaltigen Wissenserwerb.", ru: "Госпожа профессор Мюллер, мы требуем глубокой реформы экзаменационного положения. Нынешняя система поощряет исключительно булимическое обучение и саботирует устойчивое приобретение знаний." },
        { speaker: "Prof. Müller", de: "Ich verstehe Ihre Bedenken durchaus. Allerdings müssen wir als Exzellenzuniversität einen gewissen Standard aufrechterhalten. Eine reine Entwertung der Noten kann nicht die Lösung sein.", ru: "Я вполне понимаю ваши опасения. Однако мы, как элитный университет, должны поддерживать определенный стандарт. Простое обесценивание оценок не может быть решением." },
        { speaker: "Studierendenvertreter", de: "Es geht nicht um Entwertung, sondern um Methodenvielfalt. Wir plädieren für mehr projektbasierte Leistungsnachweise anstelle von standardisierten Multiple-Choice-Klausuren, die enorme Versagensängste schüren.", ru: "Речь идет не об обесценивании, а о разнообразии методов. Мы выступаем за большее количество проектных зачетов вместо стандартизированных тестов с множественным выбором, которые разжигают огромные страхи неудачи." },
        { speaker: "Prof. Müller", de: "Ein valider Punkt. Wir könnten im Senat evaluieren, ob sich in bestimmten Modulen alternative Prüfungsformate implementieren lassen, ohne die akademische Rigorosität zu kompromittieren.", ru: "Обоснованный аргумент. Мы могли бы оценить в Сенате, можно ли в определенных модулях внедрить альтернативные форматы экзаменов, не ставя под угрозу академическую строгость." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Welches Wort beschreibt das kurzfristige Auswendiglernen großer Stoffmengen, die nach der Prüfung schnell vergessen werden?",
      options: ["Die Prokrastination", "Das Bulimielernen", "Die Resilienz", "Der Perfektionismus"],
      correct: 1,
      explanation: "Лексема 'Bulimielernen' (булимическое обучение) метафорически описывает процесс 'поглощения' огромного количества информации перед экзаменом с последующим ее 'извержением' (написанием теста) и быстрым забыванием. Это характерный C1-термин в дискуссиях об образовании."
    },
    {
      question: "Ergänzen Sie sinnvoll: 'Beste Noten dürfen nicht dauerhaft auf ______ der psychischen Gesundheit gehen.'",
      options: ["Kosten", "Rechnung", "Schulden", "Ausgaben"],
      correct: 0,
      explanation: "Идиома звучит как 'auf Kosten von jemandem/etwas gehen' (идти в ущерб кому-л./чему-л., за счет). Управление: auf Kosten + Genitiv (или + von + Dativ). В данном случае: auf Kosten der psychischen Gesundheit."
    },
    {
      question: "Was bedeutet die Phrase 'die Reißleine ziehen' im akademischen Kontext?",
      options: ["Einen Notendurchschnitt verbessern", "Sich dem Konkurrenzkampf stellen", "Eine belastende Situation rechtzeitig abbrechen", "Die Regelstudienzeit verkürzen"],
      correct: 2,
      explanation: "Выражение 'die Reißleine ziehen' (дословно: дернуть за кольцо парашюта) означает вовремя остановиться, прекратить делать что-то, что ведет к катастрофе (например, взять академический отпуск при угрозе выгорания)."
    },
    {
      question: "Welche Präposition passt: 'Studierende klagen zunehmend ______ psychosomatische Beschwerden.'",
      options: ["um", "über", "für", "an"],
      correct: 1,
      explanation: "Глагол 'klagen' (жаловаться на болезнь, боль, обстоятельства) всегда требует предлога 'über' + Akkusativ. Не путать с 'anklagen' (обвинять)."
    },
    {
      question: "Formen Sie in den Konjunktiv I (indirekte Rede) um: Der Experte sagt: 'Der Druck potenziert sich im universitären Umfeld.'",
      options: ["Der Experte sagt, der Druck potenziert sich...", "Der Experte sagt, der Druck potenzierte sich...", "Der Experte sagt, der Druck potenziere sich...", "Der Experte sagt, der Druck hätte sich potenziert..."],
      correct: 2,
      explanation: "Для передачи косвенной речи в официальных текстах используется Konjunktiv I. Глагол 'potenzieren' в 3-м лице ед.ч. (er/sie/es) имеет форму 'potenziere' (основа + окончание -e)."
    },
    {
      question: "Was ist das Gegenteil (Antonym) von 'sich dem Vergleich entziehen'?",
      options: ["Sich dem Vergleich aussetzen", "Symptome überspielen", "Einen Ausgleich schaffen", "Sich ins kalte Wasser werfen"],
      correct: 0,
      explanation: "'Sich etwas (Dativ) entziehen' означает избегать, уклоняться. Противоположное действие – подвергать себя чему-либо: 'sich etwas (Dativ) aussetzen' (подвергать себя сравнению)."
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
        title: "Озвучить",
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
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-3 py-1 mb-3 rounded-full bg-[#48CAE4]/20 border border-[#48CAE4]/30 text-[#48CAE4] text-xs font-bold tracking-wider uppercase backdrop-blur-md", children: "Уровень B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold text-white mb-2 leading-tight shadow-sm", children: "Leistungsdruck im Bildungssystem" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 md:text-lg max-w-2xl text-shadow", children: "Стресс и давление успеваемости: влияние оценок на психику. Углубленный курс немецкого языка." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-[#0B132B]/80 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-4 flex justify-center gap-2 md:gap-4 overflow-x-auto no-scrollbar", children: [
        { id: "vocab", icon: BookOpen, label: "Словарь" },
        { id: "reading", icon: FileText, label: "Текст" },
        { id: "dialogs", icon: MessageSquare, label: "Диалоги" },
        { id: "quiz", icon: Target, label: "Тест" },
        { id: "chat", icon: Bot, label: "Практика диалога" }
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "border-t border-white/10 mt-12 py-8 text-center text-slate-500 text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сделано 2026 Stellas Language" }) })
    ] });
  }
  function VocabSection() {
    const words = VOCABULARY.filter((v) => v.type === "word");
    const phrases = VOCABULARY.filter((v) => v.type === "phrase");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "text-2xl font-bold mb-6 text-white flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "text-[#48CAE4]" }),
        " Продвинутая лексика (B2-C1)"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 mb-8", children: "Изучите ключевые термины и выражения. Нажмите на карточку, чтобы увидеть примеры использования в контексте." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold mb-4 text-[#48CAE4]", children: "Существительные & Термины" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-12", children: words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabCard, { item }, idx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-semibold mb-4 text-[#48CAE4]", children: "Устойчивые выражения & Идиомы" }),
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
          " Академическая статья"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 bg-white/5 p-2 rounded-2xl pr-4 border border-white/10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTSButton, { text: fullText }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm text-slate-300 font-medium", children: "Прослушать всю статью" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-400 mb-8 border-l-2 border-[#EF476F] pl-4 italic", children: "Нажимайте на предложения в тексте, чтобы увидеть их профессиональный перевод." }),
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
        " Ситуативные диалоги"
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-white mb-4", children: "Тест завершен!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-300 mb-8", children: [
          "Ваш результат: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[#48CAE4] font-bold", children: score }),
          " из ",
          QUIZ.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { onClick: reset, className: "bg-[#48CAE4] text-[#0B132B] font-bold py-3 px-8 rounded-2xl hover:bg-[#3db2c9] transition-colors flex items-center gap-2 mx-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 20 }),
          " Пройти заново"
        ] })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in duration-500 max-w-2xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-6 text-sm font-medium text-slate-400", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "text-[#48CAE4]", size: 18 }),
          " Проверка знаний (C1)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          "Вопрос ",
          currentQ + 1,
          " из ",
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
            " Объяснение:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-300 text-sm leading-relaxed", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { onClick: nextQ, className: "mt-5 w-full bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-xl transition-colors", children: "Следующий вопрос" })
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-auto hidden md:block p-4 bg-[#EF476F]/10 border border-[#EF476F]/20 rounded-2xl text-xs text-[#EF476F]", children: "Пишите строго на немецком. Реплики собеседника написаны заранее." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col overflow-hidden shadow-2xl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-[#0B132B]/50 p-4 border-b border-white/10 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(activePersona.avatar, { className: "text-[#48CAE4]", size: 24 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-white", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-[#48CAE4]", children: "Online - Симулятор уровня B2/C1" })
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
