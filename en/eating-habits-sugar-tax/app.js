/* eating-habits-sugar-tax */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/apple.mjs
  var __iconData2 = {
    name: "apple",
    size: 24,
    node: [
      ["path", { d: "M12 6.528V3a1 1 0 0 1 1-1", key: "w7h48b" }],
      [
        "path",
        {
          d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21",
          key: "110c12"
        }
      ]
    ]
  };
  __iconData2.node;
  var Apple = createLucideIcon(__iconData2);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
  var __iconData6 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  __iconData6.node;
  var CircleCheck = createLucideIcon(__iconData6);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/file-text.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var FileText = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart-pulse.mjs
  var __iconData11 = {
    name: "heart-pulse",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
          key: "mvr1a0"
        }
      ],
      ["path", { d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "auskq0" }]
    ]
  };
  __iconData11.node;
  var HeartPulse = createLucideIcon(__iconData11);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-square.mjs
  var __iconData12 = {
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
  __iconData12.node;
  var MessageSquare = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pizza.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Pizza = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Play = createLucideIcon(__iconData14);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Scale = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.mjs
  var __iconData16 = {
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
  __iconData16.node;
  var ShieldCheck = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var ShoppingCart = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
  var __iconData18 = {
    name: "stethoscope",
    size: 24,
    node: [
      ["path", { d: "M11 2v2", key: "1539x4" }],
      ["path", { d: "M5 2v2", key: "1yf1q8" }],
      ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
      ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
      ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
    ]
  };
  __iconData18.node;
  var Stethoscope = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData19 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData19.node;
  var TrendingUp = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var TriangleExclamationPoint = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData21 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData21.node;
  var User = createLucideIcon(__iconData21);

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
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var fetchWithRetry = async (url, options, retries = 5) => {
    let lastError;
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (e) {
        lastError = e;
        const waitTime = Math.pow(2, i) * 1e3;
        await delay(waitTime);
      }
    }
    throw lastError;
  };
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const bytesPerSample = 2;
    const blockAlign = numChannels * bytesPerSample;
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
    view.setUint16(34, bytesPerSample * 8, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);
    const pcmBytes = new Uint8Array(pcmData);
    const wavBytes = new Uint8Array(buffer, 44);
    wavBytes.set(pcmBytes);
    return buffer;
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
            instances: { prompt },
            parameters: { sampleCount: 1 }
          })
        }
      );
      if (response?.predictions?.[0]?.bytesBase64Encoded) {
        return `data:image/png;base64,${response.predictions[0].bytesBase64Encoded}`;
      }
    } catch (error) {
      console.error("Image generation failed:", error);
    }
    return null;
  };
  var generateSpeech = async (text, voice = "Kore") => {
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
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
            },
            model: "gemini-2.5-flash-preview-tts"
          })
        }
      );
      const base64Data = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Data) {
        const binaryString = atob(base64Data);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const wavBuffer = pcmToWav(bytes.buffer);
        const blob = new Blob([wavBuffer], { type: "audio/wav" });
        return URL.createObjectURL(blob);
      }
    } catch (error) {
      console.error("TTS generation failed:", error);
    }
    return null;
  };
  var generateChatResponse = async (history, persona) => {
    if (!API_KEY) return "The API key isn't set up. Please enter an API_KEY.";
    const systemPrompt = `Du bist ein KI-Simulator für Deutschlerner auf dem Niveau B2-C1. Das Thema ist: "Fastfood und Zuckersteuer: Sollte der Staat die Ernährung regulieren?".
  Du bist ${persona.name}. Deine Rolle: ${persona.role}. ${persona.instructions}.
  Antworte IMMER auf Deutsch. Verwende Vokabular auf C1 Niveau, idiomatische Ausdrücke und komplexe Satzstrukturen, aber bleibe natürlich. Die Länge deiner Antworten sollte 2-4 Sätze betragen.`;
    const formattedHistory = history.map((msg) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));
    try {
      const response = await fetchWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: formattedHistory
          })
        }
      );
      return response?.candidates?.[0]?.content?.parts?.[0]?.text || "Entschuldigung, ich konnte nicht antworten.";
    } catch (error) {
      console.error("Chat generation failed:", error);
      return "Fehler bei der Verbindung. Bitte versuche es später noch einmal.";
    }
  };
  var useAudioPlayer = () => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [currentAudioUrl, setCurrentAudioUrl] = (0, import_react4.useState)(null);
    const audioRef = (0, import_react4.useRef)(new Audio());
    (0, import_react4.useEffect)(() => {
      const audio = audioRef.current;
      audio.onended = () => {
        setIsPlaying(false);
        if (currentAudioUrl) URL.revokeObjectURL(currentAudioUrl);
      };
      return () => {
        audio.pause();
        if (currentAudioUrl) URL.revokeObjectURL(currentAudioUrl);
      };
    }, [currentAudioUrl]);
    const playAudio = async (text, voice = "Kore") => {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      const url = await generateSpeech(text, voice);
      if (url) {
        setCurrentAudioUrl(url);
        audioRef.current.src = url;
        audioRef.current.play();
        setIsPlaying(true);
      }
    };
    return { playAudio, isPlaying };
  };
  var VOCABULARY_DATA = [
    { word: "die Ernährungsgewohnheit (-en)", tr: "[ɛɐ̯ˈnɛːʁʊŋsɡəˌvoːnhaɪ̯t]", translation: "eating habit", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Apple, { size: 20 }), examples: [{ de: "Die Regierung versucht, die Ernährungsgewohnheiten der Bürger positiv zu beeinflussen.", ru: "The government is trying to have a positive influence on people's eating habits." }, { de: "Schlechte Ernährungsgewohnheiten sind oft tief verwurzelt.", ru: "Poor eating habits are often deeply ingrained." }] },
    { word: "die Zuckersteuer (-n)", tr: "[ˈt͡sʊkɐˌʃtɔɪ̯ɐ]", translation: "sugar tax", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20 }), examples: [{ de: "Die Einführung einer Zuckersteuer ist politisch höchst umstritten.", ru: "The introduction of a sugar tax is politically highly controversial." }] },
    { word: "die Fettleibigkeit (Adipositas)", tr: "[ˈfɛtˌlaɪ̯bɪçkaɪ̯t]", translation: "obesity", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { size: 20 }), examples: [{ de: "Fettleibigkeit entwickelt sich zu einem massiven Problem für das Gesundheitssystem.", ru: "Obesity is becoming a massive problem for the health care system." }] },
    { word: "regulieren", tr: "[ʁeɡuˈliːʁən]", translation: "to regulate", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 20 }), examples: [{ de: "Sollte der Staat den Markt für stark verarbeitete Lebensmittel regulieren?", ru: "Should the state regulate the market for highly processed foods?" }] },
    { word: "gesundheitsschädlich", tr: "[ɡəˈzʊnthaɪ̯tsˌʃɛːdlɪç]", translation: "harmful to health", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 }), examples: [{ de: "Der übermäßige Konsum von Fastfood ist nachweislich gesundheitsschädlich.", ru: "Excessive consumption of fast food has been proven to be harmful to health." }] },
    { word: "die Prävention", tr: "[pʁɛvɛnˈt͡si̯oːn]", translation: "prevention", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 20 }), examples: [{ de: "Investitionen in die Prävention zahlen sich langfristig aus.", ru: "Investments in prevention pay off in the long run." }] },
    { word: "bevormunden", tr: "[bəˈfoːɐ̯ˌmʊndən]", translation: "to patronize, to treat like a child (negative)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 20 }), examples: [{ de: "Viele Bürger fühlen sich durch staatliche Ernährungsvorgaben bevormundet.", ru: "Many citizens feel patronized by government rules on what to eat." }] },
    { word: "die Eigenverantwortung", tr: "[ˈaɪ̯ɡn̩fɛɐ̯ˌʔantvɔʁtʊŋ]", translation: "personal responsibility", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }), examples: [{ de: "Gegner der Steuer appellieren an die Eigenverantwortung der Konsumenten.", ru: "Opponents of the tax appeal to consumers' personal responsibility." }] },
    { word: "die Zivilisationskrankheit", tr: "[t͡sivilizaˈt͡si̯oːnskʁaŋkhaɪ̯t]", translation: "lifestyle disease (e.g. diabetes)", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { size: 20 }), examples: [{ de: "Diabetes Typ 2 gilt als eine der häufigsten Zivilisationskrankheiten.", ru: "Type 2 diabetes is considered one of the most common lifestyle diseases." }] },
    { word: "versteckte Fette", tr: "[fɛɐ̯ˈʃtɛktə ˈfɛtə]", translation: "hidden fats", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pizza, { size: 20 }), examples: [{ de: "Besonders tückisch sind versteckte Fette in Fertigprodukten.", ru: "Hidden fats in processed foods are especially insidious." }] },
    { word: "der Nährwert (-e)", tr: "[ˈnɛːɐ̯ˌveːɐ̯t]", translation: "nutritional value", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Apple, { size: 20 }), examples: [{ de: "Eine Ampelkennzeichnung soll den Nährwert auf einen Blick erkennbar machen.", ru: "“Traffic light” labeling is meant to show the nutritional value at a glance." }] },
    { word: "das Fertiggericht (-e)", tr: "[ˈfɛʁtɪçɡəˌʁɪçt]", translation: "ready-made meal", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { size: 20 }), examples: [{ de: "Der Griff zum Fertiggericht ist im stressigen Alltag oft die einfachste Lösung.", ru: "Reaching for a ready-made meal is often the easiest solution in a stressful day." }] },
    { word: "die Subvention (-en)", tr: "[zʊpvɛnˈt͡si̯oːn]", translation: "subsidy", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 20 }), examples: [{ de: "Einige fordern die Subvention von frischem Obst und Gemüse.", ru: "Some are calling for subsidies for fresh fruit and vegetables." }] },
    { word: "besteuern", tr: "[bəˈʃtɔɪ̯ɐn]", translation: "to tax", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20 }), examples: [{ de: "Sollten zuckerhaltige Getränke stärker besteuert werden?", ru: "Should sugary drinks be taxed more heavily?" }] },
    { word: "unverhältnismäßig", tr: "[ˈʊnfɛɐ̯hɛltnɪsˌmɛːsɪç]", translation: "disproportionate", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { size: 20 }), examples: [{ de: "Kritiker halten den Eingriff des Staates für unverhältnismäßig.", ru: "Critics consider the state's intervention disproportionate." }] },
    { word: "die Herz-Kreislauf-Erkrankung", tr: "[ˈhɛʁt͡sˈkʁaɪ̯slaʊ̯fʔɛɐ̯ˌkʁaŋkʊŋ]", translation: "cardiovascular disease", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { size: 20 }), examples: [{ de: "Übergewicht erhöht das Risiko für Herz-Kreislauf-Erkrankungen drastisch.", ru: "Being overweight drastically increases the risk of cardiovascular disease." }] },
    { word: "die Lebenserwartung", tr: "[ˈleːbn̩sʔɛɐ̯ˌvaʁtʊŋ]", translation: "life expectancy", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 20 }), examples: [{ de: "Eine ungesunde Ernährung kann die Lebenserwartung signifikant senken.", ru: "An unhealthy diet can significantly lower life expectancy." }] },
    { word: "die Aufklärung", tr: "[ˈaʊ̯fˌklɛːʁʊŋ]", translation: "education, raising awareness", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }), examples: [{ de: "Staatliche Aufklärungskampagnen sollen das Wissen über Ernährung verbessern.", ru: "Government education campaigns are meant to improve people's knowledge of nutrition." }] },
    { word: "die Lebensmittelindustrie", tr: "[ˈleːbn̩smɪtl̩ʔɪndʊsˌtʁiː]", translation: "food industry", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { size: 20 }), examples: [{ de: "Die Lebensmittelindustrie wehrt sich vehement gegen gesetzliche Vorgaben.", ru: "The food industry is vehemently resisting legal requirements." }] },
    { word: "der Konsum", tr: "[kɔnˈzuːm]", translation: "consumption", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, { size: 20 }), examples: [{ de: "Der Konsum von Softdrinks bei Jugendlichen ist alarmierend hoch.", ru: "The consumption of soft drinks among teenagers is alarmingly high." }] },
    // Phrases
    { word: "Maßnahmen ergreifen", tr: "[ˈmaːsnaːmən ɛɐ̯ˈɡʁaɪ̯fn̩]", translation: "to take measures", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 20 }), examples: [{ de: "Die Politik muss dringend wirksame Maßnahmen ergreifen.", ru: "Politicians urgently need to take effective measures." }] },
    { word: "einen Eingriff darstellen", tr: "[ˈaɪ̯nən ˈaɪ̯nɡʁɪf ˈdaːɐ̯ˌʃtɛlən]", translation: "to constitute an intervention", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 }), examples: [{ de: "Eine Steuer stellt einen massiven Eingriff in die Marktwirtschaft dar.", ru: "A tax constitutes a massive intervention in the market economy." }] },
    { word: "die Eigenverantwortung stärken", tr: "[diː ˈaɪ̯ɡn̩fɛɐ̯ˌʔantvɔʁtʊŋ ˈʃtɛʁkn̩]", translation: "to strengthen personal responsibility", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }), examples: [{ de: "Anstatt zu verbieten, sollten wir die Eigenverantwortung stärken.", ru: "Instead of banning things, we should strengthen personal responsibility." }] },
    { word: "Steuern erheben auf (+Akk)", tr: "[ˈʃtɔɪ̯ɐn ɛɐ̯ˈheːbn̩ aʊ̯f]", translation: "to levy taxes on", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20 }), examples: [{ de: "Sollte der Staat Steuern auf ungesunde Lebensmittel erheben?", ru: "Should the state levy taxes on unhealthy foods?" }] },
    { word: "das Bewusstsein schärfen", tr: "[das bəˈvʊstzaɪ̯n ˈʃɛʁfn̩]", translation: "to raise awareness", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 20 }), examples: [{ de: "Wir müssen das Bewusstsein für gesunde Ernährung schärfen.", ru: "We need to raise awareness of healthy eating." }] },
    { word: "gesundheitliche Folgen tragen", tr: "[ɡəˈzʊnthaɪ̯tlɪçə ˈfɔlɡn̩ ˈtʁaːɡn̩]", translation: "to bear the health consequences", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { size: 20 }), examples: [{ de: "Letztendlich trägt jeder die gesundheitlichen Folgen selbst.", ru: "In the end, everyone bears the health consequences themselves." }] },
    { word: "auf dem Speiseplan stehen", tr: "[aʊ̯f deːm ˈʃpaɪ̯zəplaːn ˈʃteːən]", translation: "to be on the menu", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }), examples: [{ de: "Obst und Gemüse sollten täglich auf dem Speiseplan stehen.", ru: "Fruit and vegetables should be on the menu every day." }] },
    { word: "eine Debatte auslösen", tr: "[ˈaɪ̯nə deˈbatə ˈaʊ̯sˌløːzn̩]", translation: "to trigger a debate", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 20 }), examples: [{ de: "Der Vorschlag hat eine hitzige Debatte ausgelöst.", ru: "The proposal has triggered a heated debate." }] },
    { word: "den Konsum einschränken", tr: "[deːn kɔnˈzuːm ˈaɪ̯nˌʃʁɛŋkn̩]", translation: "to limit consumption", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { size: 20 }), examples: [{ de: "Die Steuer soll helfen, den Konsum von Zucker einzuschränken.", ru: "The tax is meant to help limit the consumption of sugar." }] },
    { word: "an die Vernunft appellieren", tr: "[an diː fɛɐ̯ˈnʊnft apɛˈliːʁən]", translation: "to appeal to common sense", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 20 }), examples: [{ de: "Die Regierung appelliert an die Vernunft der Verbraucher.", ru: "The government is appealing to consumers' common sense." }] },
    { word: "in die Höhe schnellen", tr: "[ɪn diː ˈhøːə ˈʃnɛlən]", translation: "to skyrocket, to shoot up", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 20 }), examples: [{ de: "Die Kosten für die Behandlung von Adipositas sind in die Höhe geschnellt.", ru: "The cost of treating obesity has skyrocketed." }] },
    { word: "ein zweischneidiges Schwert sein", tr: "[aɪ̯n ˈt͡svaɪ̯ˌʃnaɪ̯dɪɡəs ʃveːɐ̯t zaɪ̯n]", translation: "to be a double-edged sword", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { size: 20 }), examples: [{ de: "Staatliche Eingriffe in die Ernährung sind oft ein zweischneidiges Schwert.", ru: "Government intervention in what people eat is often a double-edged sword." }] },
    { word: "die Freiheit beschneiden", tr: "[diː ˈfʁaɪ̯haɪ̯t bəˈʃnaɪ̯dən]", translation: "to curtail freedom", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { size: 20 }), examples: [{ de: "Niemand möchte, dass der Staat seine persönliche Freiheit beschneidet.", ru: "No one wants the state to curtail their personal freedom." }] },
    { word: "chronischen Krankheiten vorbeugen", tr: "[ˈkʁoːnɪʃn̩ ˈkʁaŋkhaɪ̯tn̩ ˈfoːɐ̯ˌbɔɪ̯ɡn̩]", translation: "to prevent chronic diseases", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 20 }), examples: [{ de: "Eine ausgewogene Ernährung kann chronischen Krankheiten vorbeugen.", ru: "A balanced diet can prevent chronic diseases." }] },
    { word: "die Kosten für das Gesundheitssystem senken", tr: "[diː ˈkɔstn̩ fyːɐ̯ das ɡəˈzʊnthaɪ̯tszyˌsteːm ˈzɛŋkn̩]", translation: "to lower the costs for the health care system", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 20 }), examples: [{ de: "Das ultimative Ziel ist es, die Kosten für das Gesundheitssystem zu senken.", ru: "The ultimate goal is to lower the costs for the health care system." }] }
  ];
  var READING_DATA = {
    title: "Der Nanny-Staat: Sollte der Staat vorschreiben, was wir essen?",
    paragraphs: [
      [
        { de: "Die Weltgesundheitsorganisation (WHO) schlägt Alarm: Die Zahlen der an Adipositas leidenden Menschen steigen weltweit kontinuierlich an.", ru: "The World Health Organization (WHO) is sounding the alarm: the number of people living with obesity is rising steadily around the world." },
        { de: "In vielen westlichen Industrienationen gelten mittlerweile mehr als die Hälfte der Erwachsenen als übergewichtig.", ru: "In many Western industrialized nations, more than half of all adults are now considered overweight." },
        { de: "Die Folgekosten für das Gesundheitssystem durch Zivilisationskrankheiten wie Typ-2-Diabetes oder Herz-Kreislauf-Erkrankungen sind astronomisch und drohen, die öffentlichen Haushalte zu sprengen.", ru: "The follow-up costs for the health care system caused by lifestyle diseases such as type 2 diabetes or cardiovascular disease are astronomical and threaten to blow public budgets apart." },
        { de: "Vor diesem Hintergrund entbrennt zunehmend eine hitzige Debatte über die Einführung einer sogenannten Zuckersteuer auf stark gesüßte Getränke und Fastfood.", ru: "Against this background, a heated debate is increasingly flaring up over the introduction of a so-called sugar tax on heavily sweetened drinks and fast food." }
      ],
      [
        { de: "Befürworter einer solchen Fiskalpolitik argumentieren, dass Appelle an die Eigenverantwortung der Konsumenten offenkundig gescheitert sind.", ru: "Supporters of such a fiscal policy argue that appeals to consumers' personal responsibility have clearly failed." },
        { de: "Sie verweisen auf Länder wie Großbritannien oder Mexiko, in denen eine Zuckerabgabe nachweislich zu einer Reformulierung der Produkte durch die Industrie geführt hat.", ru: "They point to countries such as Great Britain and Mexico, where a sugar levy has been shown to make the industry reformulate its products." },
        { de: "Das bedeutet, dass Hersteller den Zuckergehalt in Softdrinks reduziert haben, um der Steuer zu entgehen.", ru: "This means that manufacturers have reduced the sugar content of soft drinks to avoid the tax." },
        { de: "Eine gezielte Verteuerung gesundheitsschädlicher Lebensmittel könnte demnach einen starken Anreiz für ein gesünderes Konsumverhalten schaffen.", ru: "Deliberately making unhealthy foods more expensive could therefore create a strong incentive for healthier consumer behavior." }
      ],
      [
        { de: "Auf der anderen Seite formiert sich massiver Widerstand gegen das Konzept des sogenannten 'Nanny-Staates'.", ru: "On the other side, massive resistance is forming against the concept of the so-called 'nanny state'." },
        { de: "Kritiker, darunter oft Vertreter der Lebensmittelindustrie, aber auch Liberale, sehen in der Steuer einen unverhältnismäßigen Eingriff in die persönliche Freiheit der Bürger.", ru: "Critics, often representatives of the food industry but also free-market liberals, see the tax as a disproportionate intrusion into citizens' personal freedom." },
        { de: "Sie argumentieren, dass eine solche Steuer regressiv wirke – also einkommensschwache Haushalte unverhältnismäßig stark belaste, da diese ohnehin einen größeren Teil ihres Einkommens für Lebensmittel aufwenden müssen.", ru: "They argue that such a tax is regressive, meaning that it places a disproportionately heavy burden on low-income households, since they already have to spend a larger share of their income on food." },
        { de: "Zudem sei wissenschaftlich umstritten, ob eine Besteuerung einzelner Makronährstoffe tatsächlich zu einem messbaren Rückgang von Übergewicht in der Gesamtbevölkerung führe.", ru: "Besides, they say, it is scientifically disputed whether taxing individual macronutrients actually leads to a measurable decline in overweight in the population as a whole." }
      ],
      [
        { de: "Letztendlich, so sind sich Experten einig, kann eine Steuer allein das komplexe Problem der Fehlernährung nicht lösen.", ru: "In the end, experts agree, a tax alone cannot solve the complex problem of poor nutrition." },
        { de: "Es bedarf einer ganzheitlichen Strategie, die auf Prävention und frühzeitige Aufklärung setzt.", ru: "What is needed is a holistic strategy that focuses on prevention and early education." },
        { de: "Ernährungsbildung sollte fester Bestandteil der Lehrpläne in Schulen werden, um Kindern schon früh Kompetenzen im Umgang mit Lebensmitteln zu vermitteln.", ru: "Nutrition education should become a fixed part of school curricula so that children learn how to handle food from an early age." },
        { de: "Gleichzeitig muss die Industrie in die Pflicht genommen werden, das Angebot an gesunden, bezahlbaren Alternativen auszubauen, anstatt den Konsumenten durch geschicktes Marketing und versteckte Fette zu manipulieren.", ru: "At the same time, the industry must be made to expand its range of healthy, affordable alternatives instead of manipulating consumers with clever marketing and hidden fats." }
      ]
    ]
  };
  var DIALOGS_DATA = [
    {
      level: "Basic (B2): Talking about habits",
      lines: [
        { speaker: "Anna", de: "Sag mal, hast du gehört, dass sie jetzt eine Steuer auf Cola und Limo planen?", ru: "Hey, have you heard they're now planning a tax on cola and other sodas?" },
        { speaker: "Lukas", de: "Ja, in den Nachrichten. Ich finde das irgendwie übertrieben. Ich trinke eh nicht viel davon.", ru: "Yeah, on the news. I think it's kind of over the top. I don't drink much of it anyway." },
        { speaker: "Anna", de: "Aber für Kinder ist es vielleicht gut. Die trinken oft zu viele zuckerhaltige Getränke.", ru: "But maybe it's a good thing for kids. They often drink too many sugary drinks." },
        { speaker: "Lukas", de: "Stimmt schon, aber am Ende muss doch jeder selbst wissen, was er zu sich nimmt. Das nennt man Eigenverantwortung.", ru: "True, but in the end everyone has to know for themselves what they consume. That's called personal responsibility." }
      ]
    },
    {
      level: "Intermediate (B2-C1): At the supermarket",
      lines: [
        { speaker: "Kunde", de: "Entschuldigung, können Sie mir sagen, warum diese Light-Produkte teurer sind als die normalen?", ru: "Excuse me, can you tell me why these light products are more expensive than the regular ones?" },
        { speaker: "Verkäufer", de: "Das liegt teilweise an der neuen Abgabe auf bestimmte Zuckerarten. Die Hersteller geben diese Kosten an den Endverbraucher weiter.", ru: "That's partly due to the new levy on certain types of sugar. The manufacturers pass these costs on to the end consumer." },
        { speaker: "Kunde", de: "Das ist doch absurd! So wird gesunde Ernährung für Familien mit geringem Einkommen zum Luxus.", ru: "But that's absurd! It turns healthy eating into a luxury for low-income families." },
        { speaker: "Verkäufer", de: "Ich verstehe Ihren Ärger. Viele Kunden empfinden das als staatliche Bevormundung. Wir haben darauf leider keinen Einfluss.", ru: "I understand your frustration. Many customers see it as the state patronizing them. Unfortunately, we have no influence on that." }
      ]
    },
    {
      level: "Advanced (C1): A TV debate",
      lines: [
        { speaker: "Politikerin", de: "Wir können der rasanten Ausbreitung von Zivilisationskrankheiten nicht länger tatenlos zusehen. Ein Preiseingriff ist das einzige Instrument, auf das die Industrie reagiert.", ru: "We can no longer stand by and watch lifestyle diseases spread so rapidly. Intervening in prices is the only instrument the industry responds to." },
        { speaker: "Lobbyist", de: "Ihre geplante Steuer stellt einen unverhältnismäßigen Eingriff in die freie Marktwirtschaft dar und beschneidet die Entscheidungsfreiheit mündiger Bürger.", ru: "Your planned tax is a disproportionate intervention in the free market economy and curtails the freedom of choice of responsible citizens." },
        { speaker: "Politikerin", de: "Von welcher Freiheit sprechen Sie, wenn versteckte Fette und Zucker die Konsumenten regelrecht abhängig machen? Wir stärken die Prävention, um das Gesundheitssystem zu entlasten.", ru: "What freedom are you talking about when hidden fats and sugar practically make consumers addicted? We are strengthening prevention to take the pressure off the health care system." },
        { speaker: "Lobbyist", de: "Studien belegen, dass singuläre Steuern auf Nährstoffe die Adipositas-Raten nicht signifikant senken. Sie strafen lediglich die unteren Einkommensschichten ab.", ru: "Studies show that isolated taxes on nutrients do not significantly lower obesity rates. They merely punish the lower income groups." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "What does the word 'bevormunden' mean when it comes to government measures?",
      options: [
        "To look after citizens' health and grant them benefits.",
        "To treat citizens as if they couldn't think for themselves and impose decisions on them.",
        "To fund medical research from the state budget.",
        "To regulate market prices through subsidies."
      ],
      correctAnswer: 1,
      explanation: "The verb 'bevormunden' comes from the word Vormund (legal guardian). In politics it has a strongly negative ring and means excessive state paternalism: the state makes decisions for its citizens because it doesn't consider them sensible enough (unmündig), and so limits their freedom of choice (Eigenverantwortung)."
    },
    {
      question: "Choose the grammatically correct sentence with Konjunktiv II (a hypothetical situation):",
      options: [
        "Wenn die Regierung eine Steuer einführt, sinkt der Konsum.",
        "Wenn die Regierung eine Steuer eingeführt hat, sank der Konsum.",
        "Wenn die Regierung eine Steuer einführen würde, sänke der Konsum.",
        "Wenn die Regierung eine Steuer einführt hätte, sinkt der Konsum."
      ],
      correctAnswer: 2,
      explanation: "The third option uses Konjunktiv II both in the conditional clause (würde einführen, the form with würde + Infinitiv) and in the main clause (sänke, the original Konjunktiv II form of sinken). This expresses an unreal, hypothetical condition in the present. The first option is a real condition (Indikativ)."
    },
    {
      question: "According to the text in the 'Reading' section, which argument do OPPONENTS of the sugar tax use most often?",
      options: [
        "It makes manufacturers change their drink recipes.",
        "It hits low-income groups disproportionately hard in the wallet.",
        "It takes too much pressure off the health care system.",
        "It lowers the population's life expectancy."
      ],
      correctAnswer: 1,
      explanation: "The text says that critics consider the tax 'regressiv' (regressive), meaning that it 'einkommensschwache Haushalte unverhältnismäßig stark belaste' (places a disproportionately heavy burden on low-income households), since they spend a larger part of their budget on food."
    },
    {
      question: "Choose the most precise opposite of 'gesundheitsschädlich' (harmful to health):",
      options: [
        "gesundheitsfördernd",
        "gesundheitsgefährdend",
        "unverhältnismäßig",
        "ernährungsbedingt"
      ],
      correctAnswer: 0,
      explanation: "'gesundheitsschädlich' means damaging to health (schädlich = harmful). 'gesundheitsfördernd' means good for your health (fördern = to promote, to support). 'gesundheitsgefährdend' is a synonym (hazardous to health)."
    },
    {
      question: "Fill in the right preposition: 'Die Industrie wehrt sich vehement ___ gesetzliche Vorgaben.'",
      options: [
        "für",
        "gegen",
        "über",
        "um"
      ],
      correctAnswer: 1,
      explanation: "The verb 'sich wehren' (to defend yourself, to resist something) takes the preposition 'gegen' with the Akkusativ. The related noun 'der Widerstand' is also used with 'gegen' (Widerstand gegen den Staat)."
    },
    {
      question: "How do you form the statal passive (Zustandspassiv) in the present tense from the phrase 'den Zuckergehalt reduzieren'?",
      options: [
        "Der Zuckergehalt wird reduziert.",
        "Der Zuckergehalt ist reduziert.",
        "Der Zuckergehalt wurde reduziert.",
        "Der Zuckergehalt ist reduziert worden."
      ],
      correctAnswer: 1,
      explanation: "The statal passive (Zustandspassiv) is formed with the verb 'sein' + Partizip II and describes the result of a completed action. 'Der Zuckergehalt ist reduziert' means 'The sugar content is (already) reduced'. The option 'wird reduziert' is the Vorgangspassiv (a process: the sugar content is being reduced)."
    }
  ];
  var CHAT_PERSONAS = [
    {
      id: "nutritionist",
      name: "Dr. Clara Weber",
      role: "Ernährungswissenschaftlerin",
      avatar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { size: 24, className: "text-emerald-500" }),
      instructions: "Du siehst Zucker und Fastfood als großes gesellschaftliches Problem. Du befürwortest strenge staatliche Regulierungen, Steuern und Werbeverbote. Du sprichst den User mit 'Sie' an, bleibst professionell, aber bestimmend. Du benutzt wissenschaftliche Begriffe (Adipositas, Makronährstoffe, Prävention)."
    },
    {
      id: "blogger",
      name: "Max",
      role: "Food-Blogger & Fastfood-Fan",
      avatar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pizza, { size: 24, className: "text-orange-500" }),
      instructions: "Du liebst Burger, Pizza und Softdrinks. Du hasst es, wenn der Staat dir vorschreiben will, was du essen sollst. Du argumentierst für Eigenverantwortung und persönliche Freiheit. Steuern auf Lebensmittel findest du unfair. Du sprichst den User mit 'du' an, bist locker, direkt und manchmal etwas provokant."
    },
    {
      id: "politician",
      name: "Herr von Schmidt",
      role: "Wirtschaftspolitischer Sprecher",
      avatar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 24, className: "text-blue-600" }),
      instructions: "Du bist Politiker und vertrittst die Interessen der Wirtschaft. Du bist gegen neue Steuern, da sie der Lebensmittelindustrie schaden und Arbeitsplätze gefährden könnten. Du setzt eher auf freiwillige Selbstverpflichtungen der Industrie. Du sprichst den User mit 'Sie' an, bist sehr diplomatisch, wägst Argumente ab und drückst dich sehr formal aus."
    }
  ];
  var TabButton = ({ active, onClick, icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      onClick,
      className: `flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 backdrop-blur-md ${active ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "bg-white/50 text-slate-600 hover:bg-white/80 hover:text-blue-600"}`,
      children: [
        icon,
        label
      ]
    }
  );
  var SectionContainer = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl rounded-[2rem] p-8 min-h-[500px]", children });
  var VocabularySection = () => {
    const [expandedIndex, setExpandedIndex] = (0, import_react4.useState)(null);
    const { playAudio, isPlaying } = useAudioPlayer();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 tracking-tight", children: "Vocabulary (B2-C1)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: "Tap a card to see examples. Use the audio button to practice your pronunciation." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-100 p-3 rounded-2xl text-blue-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 32 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY_DATA.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: `transition-all duration-300 rounded-3xl border border-blue-100/50 overflow-hidden cursor-pointer ${expandedIndex === idx ? "bg-blue-50/80 shadow-md" : "bg-white/60 hover:bg-white/90 shadow-sm"}`,
          onClick: () => setExpandedIndex(expandedIndex === idx ? null : idx),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 flex items-start gap-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 text-blue-500 bg-blue-100/50 p-2 rounded-xl", children: item.icon }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-slate-800", children: item.word }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      onClick: (e) => {
                        e.stopPropagation();
                        playAudio(item.word);
                      },
                      disabled: isPlaying,
                      className: "text-slate-400 hover:text-blue-600 transition-colors p-2",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 })
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm font-mono text-slate-500 my-1", children: item.tr }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-blue-600 font-medium", children: item.translation })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: `overflow-hidden transition-all duration-500 ease-in-out ${expandedIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`,
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-5 pt-0 border-t border-blue-100/50 mt-2 space-y-4", children: item.examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 p-4 rounded-2xl shadow-sm relative group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium pr-8", children: ex.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm mt-2", children: ex.ru }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      onClick: (e) => {
                        e.stopPropagation();
                        playAudio(ex.de);
                      },
                      disabled: isPlaying,
                      className: "absolute top-4 right-4 text-slate-300 group-hover:text-blue-500 transition-colors",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16, className: "fill-current" })
                    }
                  )
                ] }, i)) })
              }
            )
          ]
        },
        idx
      )) })
    ] });
  };
  var ReadingSection = () => {
    const { playAudio, isPlaying } = useAudioPlayer();
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const fullText = READING_DATA.paragraphs.map((p) => p.map((s) => s.de).join(" ")).join("\n\n");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 tracking-tight", children: "Authentic text" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: "Read the text sentence by sentence. Tap a sentence for the translation." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => playAudio(fullText),
            disabled: isPlaying,
            className: "flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-6 py-3 rounded-2xl transition-colors font-medium",
            children: [
              isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "animate-pulse", size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 20 }),
              isPlaying ? "Playing..." : "Listen to the article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 rounded-[2rem] p-8 shadow-sm border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-center text-slate-800 mb-8 pb-4 border-b border-slate-200", children: READING_DATA.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-slate-700", children: READING_DATA.paragraphs.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mb-4", children: para.map((sentence, sIdx) => {
          const id = `${pIdx}-${sIdx}`;
          const isActive = activeSentence === id;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "span",
              {
                onClick: () => setActiveSentence(isActive ? null : id),
                className: `cursor-pointer transition-colors px-1 rounded-md ${isActive ? "bg-blue-100 text-blue-900" : "hover:bg-slate-100"}`,
                children: [
                  sentence.de,
                  " "
                ]
              }
            ),
            isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block mt-2 mb-4 p-4 bg-slate-800 text-blue-50 text-base rounded-2xl shadow-lg animate-in slide-in-from-top-2", children: sentence.ru })
          ] }, sIdx);
        }) }, pIdx)) })
      ] })
    ] });
  };
  var DialogsSection = () => {
    const [activeLevel, setActiveLevel] = (0, import_react4.useState)(0);
    const { playAudio, isPlaying } = useAudioPlayer();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 tracking-tight", children: "Dialogues in context" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: "Train your ear for natural spoken German." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-indigo-100 p-3 rounded-2xl text-indigo-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 32 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-2 mb-8 bg-white/50 p-2 rounded-2xl", children: DIALOGS_DATA.map((dialog, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveLevel(idx),
          className: `flex-1 py-3 px-4 rounded-xl font-medium transition-all ${activeLevel === idx ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-indigo-500"}`,
          children: dialog.level
        },
        idx
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: DIALOGS_DATA[activeLevel].lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex gap-4 ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-md flex-shrink-0 ${idx % 2 === 0 ? "bg-gradient-to-br from-blue-400 to-blue-600" : "bg-gradient-to-br from-indigo-400 to-indigo-600"}`, children: line.speaker.charAt(0) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[75%] bg-white p-5 rounded-[2rem] shadow-sm relative group ${idx % 2 === 0 ? "rounded-tl-none" : "rounded-tr-none"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider", children: line.speaker }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playAudio(line.de),
                disabled: isPlaying,
                className: "text-slate-300 hover:text-indigo-500 transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16, className: "fill-current" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-800 font-medium text-lg mb-2", children: line.de }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 text-sm border-t border-slate-100 pt-2 mt-2", children: line.ru })
        ] })
      ] }, idx)) })
    ] });
  };
  var QuizSection = () => {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedAns, setSelectedAns] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const q = QUIZ_DATA[currentQ];
    const isFinished = currentQ >= QUIZ_DATA.length;
    const handleAnswer = (idx) => {
      if (selectedAns !== null) return;
      setSelectedAns(idx);
      setShowExplanation(true);
      if (idx === q.correctAnswer) setScore((s) => s + 1);
    };
    const nextQuestion = () => {
      setSelectedAns(null);
      setShowExplanation(false);
      setCurrentQ((c) => c + 1);
    };
    if (isFinished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center py-20 animate-in zoom-in duration-500", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block bg-green-100 text-green-600 p-6 rounded-full mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 64 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-4xl font-bold text-slate-800 mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "Your score: ",
          score,
          " of ",
          QUIZ_DATA.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setCurrentQ(0);
              setScore(0);
              setSelectedAns(null);
              setShowExplanation(false);
            },
            className: "bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200",
            children: "Take it again"
          }
        )
      ] }) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 tracking-tight", children: "Test your knowledge" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-500 mt-2", children: [
            "Question ",
            currentQ + 1,
            " of ",
            QUIZ_DATA.length
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-purple-100 p-3 rounded-2xl text-purple-600", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 32 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 rounded-[2rem] p-8 shadow-sm border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-800 mb-6", children: q.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, idx) => {
          let btnClass = "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200";
          if (showExplanation) {
            if (idx === q.correctAnswer) btnClass = "bg-green-100 text-green-800 border-green-300";
            else if (idx === selectedAns) btnClass = "bg-red-100 text-red-800 border-red-300";
            else btnClass = "bg-slate-50 text-slate-400 border-slate-100 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleAnswer(idx),
              disabled: showExplanation,
              className: `w-full text-left p-5 rounded-2xl border-2 transition-all font-medium flex justify-between items-center ${btnClass}`,
              children: [
                opt,
                showExplanation && idx === q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "text-green-600" }),
                showExplanation && idx === selectedAns && idx !== q.correctAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500" })
              ]
            },
            idx
          );
        }) }),
        showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-6 bg-blue-50 border border-blue-100 rounded-2xl animate-in fade-in slide-in-from-top-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-blue-900 mb-2 flex items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { size: 18 }),
            " Explanation:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-blue-800 leading-relaxed", children: q.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: nextQuestion,
              className: "bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all",
              children: "Next question"
            }
          ) })
        ] })
      ] })
    ] });
  };
  var ChatSection = () => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(CHAT_PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const { playAudio, isPlaying } = useAudioPlayer();
    const chatEndRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);
    (0, import_react4.useEffect)(() => {
      setMessages([{
        sender: "model",
        text: activePersona.id === "blogger" ? "Hey! Wie geht's? Lass uns über Essen reden. Ich liebe Fastfood, was sagst du dazu?" : activePersona.id === "nutritionist" ? "Guten Tag. Ich freue mich, mit Ihnen über gesunde Ernährung und politische Regulierungen zu sprechen. Was ist Ihre Meinung zur Zuckersteuer?" : "Guten Tag. Die Debatte um Eingriffe in den Lebensmittelmarkt ist komplex. Wie schätzen Sie die Lage wirtschaftlich ein?"
      }]);
    }, [activePersona]);
    const handleSend = async () => {
      if (!input.trim() || isTyping) return;
      const userMsg = { sender: "user", text: input };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);
      const responseText = await generateChatResponse([...messages, userMsg], activePersona);
      setMessages((prev) => [...prev, { sender: "model", text: responseText }]);
      setIsTyping(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col h-[700px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-6 pb-6 border-b border-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-slate-800 tracking-tight", children: "Role-play chat practice" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 mt-2", children: "Practice arguing your point (B2-C1). The replies are written in advance, in German." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex bg-slate-100 p-1 rounded-2xl", children: CHAT_PERSONAS.map((persona) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActivePersona(persona),
            className: `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${activePersona.id === persona.id ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`,
            children: [
              persona.avatar,
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden md:inline", children: persona.name })
            ]
          },
          persona.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto pr-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-200", children: [
        messages.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[80%] p-5 rounded-[2rem] shadow-sm relative group ${msg.sender === "user" ? "bg-blue-600 text-white rounded-br-none" : "bg-white text-slate-800 border border-slate-100 rounded-bl-none"}`, children: [
          msg.sender === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-xs font-bold text-slate-400 uppercase", children: activePersona.role }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: () => playAudio(msg.text),
                disabled: isPlaying,
                className: "text-slate-300 hover:text-blue-500 transition-colors",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "leading-relaxed", children: msg.text })
        ] }) }, idx)),
        isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-5 rounded-[2rem] rounded-bl-none border border-slate-100 shadow-sm flex items-center gap-2 text-slate-400", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 20, className: "animate-bounce" }),
          " ",
          activePersona.name,
          " is typing..."
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-6 mt-4 border-t border-slate-200 relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "textarea",
          {
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyDown: (e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            },
            placeholder: "Schreiben Sie Ihre Antwort auf Deutsch...",
            className: "w-full bg-white border-2 border-slate-100 rounded-3xl p-5 pr-16 resize-none focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all text-slate-700 shadow-inner h-24"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: handleSend,
            disabled: isTyping || !input.trim(),
            className: "absolute right-6 bottom-6 p-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors shadow-md",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SendIcon, {})
          }
        )
      ] })
    ] }) });
  };
  var SendIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "22", y1: "2", x2: "11", y2: "13" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "22 2 15 22 11 13 2 9 22 2" })
  ] });
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocab");
    const [heroBg, setHeroBg] = (0, import_react4.useState)(null);
    (0, import_react4.useEffect)(() => {
      const fetchHero = async () => {
        const prompt = "A 3D Pixar style surreal illustration. A cute but giant burger and a sugary soda cup standing on a scale opposite to fresh glowing vegetables and a stethoscope. A stylized government building in the soft-focus background. Soft pastel blue and warm orange lighting, glassmorphism elements, highly detailed, 4k.";
        const imgUrl = await generateImage(prompt);
        if (imgUrl) setHeroBg(imgUrl);
      };
      fetchHero();
    }, []);
    const renderContent = () => {
      switch (activeTab) {
        case "vocab":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {});
        case "reading":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, {});
        case "dialogs":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, {});
        case "quiz":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {});
        case "chat":
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, {});
        default:
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, {});
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-200 pb-20", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative pt-10 pb-32 px-4 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "absolute inset-0 z-0 opacity-40 transition-opacity duration-1000",
            style: {
              backgroundImage: heroBg ? `url(${heroBg})` : "linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(8px) brightness(1.2)"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-white/60 backdrop-blur-3xl z-0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-2 bg-blue-100/80 backdrop-blur-md text-blue-700 font-bold rounded-full text-sm tracking-widest uppercase mb-6 shadow-sm border border-blue-200/50", children: "Level B2-C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-700 mb-6 tracking-tight drop-shadow-sm", children: "Ernährungsgewohnheiten & Zuckersteuer" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xl md:text-2xl text-slate-600 max-w-3xl leading-relaxed font-medium", children: "Fast food and sugar taxes: should the state regulate what people eat?" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-6xl mx-auto px-4 -mt-20 relative z-20", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap justify-center gap-3 mb-10 p-2 bg-white/40 backdrop-blur-xl rounded-[2.5rem] shadow-lg border border-white/60", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "vocab", onClick: () => setActiveTab("vocab"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 20 }), label: "Vocabulary" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "reading", onClick: () => setActiveTab("reading"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 20 }), label: "Reading" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "dialogs", onClick: () => setActiveTab("dialogs"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 20 }), label: "Dialogues" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "quiz", onClick: () => setActiveTab("quiz"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 20 }), label: "Quiz" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, { active: activeTab === "chat", onClick: () => setActiveTab("chat"), icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 20 }), label: "Chat practice" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "transition-all duration-500", children: renderContent() })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "mt-20 text-center text-slate-400 font-medium", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© Made in 2026 by Stellas Language" }) })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
