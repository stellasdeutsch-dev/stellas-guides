/* demographic-change */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/baby.mjs
  var __iconData = {
    name: "baby",
    size: 24,
    node: [
      ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5", key: "1u7htd" }],
      ["path", { d: "M15 12h.01", key: "1k8ypt" }],
      [
        "path",
        {
          d: "M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",
          key: "11xh7x"
        }
      ],
      ["path", { d: "M9 12h.01", key: "157uk2" }]
    ]
  };
  __iconData.node;
  var Baby = createLucideIcon(__iconData);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData4 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData4.node;
  var Briefcase = createLucideIcon(__iconData4);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
  var __iconData5 = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  __iconData5.node;
  var ChevronDown = createLucideIcon(__iconData5);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
  var __iconData6 = {
    name: "circle-check-big",
    size: 24,
    node: [
      ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
    ],
    aliases: ["check-circle"]
  };
  __iconData6.node;
  var CircleCheckBig = createLucideIcon(__iconData6);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
  var __iconData7 = {
    name: "circle-exclamation-point",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
    ],
    aliases: ["alert-circle", "circle-alert"]
  };
  __iconData7.node;
  var CircleExclamationPoint = createLucideIcon(__iconData7);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData12 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData12.node;
  var LoaderCircle = createLucideIcon(__iconData12);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var MessageCircle = createLucideIcon(__iconData13);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/send.mjs
  var __iconData15 = {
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
  __iconData15.node;
  var Send = createLucideIcon(__iconData15);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/shield.mjs
  var __iconData16 = {
    name: "shield",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ]
    ]
  };
  __iconData16.node;
  var Shield = createLucideIcon(__iconData16);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
  var __iconData17 = {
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
  __iconData17.node;
  var Sparkles = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-down.mjs
  var __iconData18 = {
    name: "trending-down",
    size: 24,
    node: [
      ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
      ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
    ]
  };
  __iconData18.node;
  var TrendingDown = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData19 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData19.node;
  var Users = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData20 = {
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
  __iconData20.node;
  var Volume2 = createLucideIcon(__iconData20);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  async function fetchWithRetry(url, options, maxRetries = 5) {
    let attempt = 0;
    while (attempt < maxRetries) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          if (response.status === 429) {
            const waitTime = Math.pow(2, attempt) * 1e3;
            console.warn(`Rate limit hit, retrying in ${waitTime}ms...`);
            await delay(waitTime);
            attempt++;
            continue;
          }
          throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        return await response.json();
      } catch (error) {
        if (attempt >= maxRetries - 1) throw error;
        const waitTime = Math.pow(2, attempt) * 1e3;
        await delay(waitTime);
        attempt++;
      }
    }
  }
  function pcmToWav(pcmData, sampleRate = 24e3) {
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.length;
    const chunkSize = 36 + dataSize;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, chunkSize, true);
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
    for (let i = 0; i < pcmData.length; i++) {
      view.setUint8(44 + i, pcmData[i]);
    }
    return new Blob([buffer], { type: "audio/wav" });
  }
  var useTTS = () => {
    const [isPlaying, setIsPlaying] = (0, import_react4.useState)(false);
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const audioRef = (0, import_react4.useRef)(null);
    const playTTS = async (text, voice = "Zephyr") => {
      if (isPlaying && audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }
      if (!text) return;
      setIsLoading(true);
      try {
        const payload = {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
          },
          model: "gemini-2.5-flash-preview-tts"
        };
        const response = await fetchWithRetry(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          }
        );
        const base64Data = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Data) {
          const binaryString = window.atob(base64Data);
          const pcmData = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            pcmData[i] = binaryString.charCodeAt(i);
          }
          const wavBlob = pcmToWav(pcmData);
          const audioUrl = URL.createObjectURL(wavBlob);
          if (audioRef.current) {
            audioRef.current.src = audioUrl;
            audioRef.current.play();
            setIsPlaying(true);
            audioRef.current.onended = () => setIsPlaying(false);
          }
        }
      } catch (error) {
        console.error("TTS Error:", error);
        alert("Ошибка при воспроизведении аудио. Убедитесь, что API ключ указан верно.");
      } finally {
        setIsLoading(false);
      }
    };
    return { playTTS, isPlaying, isLoading, audioRef };
  };
  var VOCABULARY_DATA = [
    // Слова
    { id: 1, type: "word", term: "der demografische Wandel", tr: "/deːmoˈɡʁaːfɪʃɐ ˈvandl̩/", ru: "демографическое изменение", icon: Users, examples: [{ de: "Der demografische Wandel ist eine der größten gesellschaftlichen Herausforderungen unseres Jahrhunderts.", ru: "Демографические изменения – один из главных социальных вызовов нашего века." }] },
    { id: 2, type: "word", term: "die Lebenserwartung", tr: "/ˈleːbənsʔɛɐ̯ˌvaʁtʊŋ/", ru: "ожидаемая продолжительность жизни", icon: HeartPulse, examples: [{ de: "Die steigende Lebenserwartung führt zu einer Zunahme an pflegebedürftigen Menschen.", ru: "Растущая продолжительность жизни ведет к увеличению числа людей, нуждающихся в уходе." }] },
    { id: 3, type: "word", term: "die Überalterung", tr: "/ˌyːbɐˈʔaltəʁʊŋ/", ru: "старение населения", icon: TrendingDown, examples: [{ de: "Die Überalterung der Gesellschaft erfordert tiefgreifende Reformen im Gesundheitssystem.", ru: "Старение общества требует глубоких реформ в системе здравоохранения." }] },
    { id: 4, type: "word", term: "der Generationenvertrag", tr: "/ɡenəʁaˈt͡si̯oːnənfɛɐ̯ˌtʁaːk/", ru: "договор поколений (в пенс. системе)", icon: Shield, examples: [{ de: "Der Generationenvertrag gerät ins Wanken, weil es immer weniger Beitragszahler gibt.", ru: "Договор поколений шатается, потому что становится всё меньше плательщиков взносов." }] },
    { id: 5, type: "word", term: "die Pflegebedürftigkeit", tr: "/ˈp͡fleːɡəbəˌdʏʁftɪçkaɪ̯t/", ru: "потребность в уходе", icon: HeartPulse, examples: [{ de: "Das Risiko der Pflegebedürftigkeit steigt im hohen Alter exponentiell an.", ru: "Риск потребности в уходе экспоненциально возрастает в глубокой старости." }] },
    { id: 6, type: "word", term: "das Umlageverfahren", tr: "/ˈʊmˌlaːɡəfɛɐ̯ˌfaːʁən/", ru: "распределительная пенсионная система", icon: Briefcase, examples: [{ de: "Das deutsche Rentensystem basiert größtenteils auf dem Umlageverfahren.", ru: "Немецкая пенсионная система в основном базируется на распределительном методе." }] },
    { id: 7, type: "word", term: "der Geburtenrückgang", tr: "/ɡəˈbʊʁtənrʏkˌɡaŋ/", ru: "снижение рождаемости", icon: Baby, examples: [{ de: "Ein kontinuierlicher Geburtenrückgang verschärft den Fachkräftemangel massiv.", ru: "Непрерывное снижение рождаемости сильно усугубляет нехватку квалифицированных кадров." }] },
    { id: 8, type: "word", term: "die Altersvorsorge", tr: "/ˈaltɐsfɔʁˌzɔʁɡə/", ru: "пенсионное обеспечение (накопления)", icon: Shield, examples: [{ de: "Eine private Altersvorsorge wird immer wichtiger, um den Lebensstandard zu halten.", ru: "Частное пенсионное обеспечение становится всё важнее для поддержания уровня жизни." }] },
    { id: 9, type: "word", term: "der Fachkräftemangel", tr: "/ˈfaxkʁɛftəˌmaŋl̩/", ru: "нехватка квалифицированных кадров", icon: Briefcase, examples: [{ de: "Die Wirtschaft leidet zunehmend unter dem gravierenden Fachkräftemangel.", ru: "Экономика всё больше страдает от серьезной нехватки квалифицированных кадров." }] },
    { id: 10, type: "word", term: "die Rentenlücke", tr: "/ˈʁɛntn̩ˌlʏkə/", ru: "пенсионный разрыв (между доходом и пенсией)", icon: TrendingDown, examples: [{ de: "Viele Bürger unterschätzen ihre persönliche Rentenlücke.", ru: "Многие граждане недооценивают свой личный пенсионный разрыв." }] },
    { id: 11, type: "word", term: "der Renteneintritt", tr: "/ˈʁɛntn̩ˌʔaɪ̯ntʁɪt/", ru: "выход на пенсию", icon: Briefcase, examples: [{ de: "Das gesetzliche Alter für den Renteneintritt wird schrittweise auf 67 Jahre angehoben.", ru: "Установленный законом возраст выхода на пенсию постепенно повышается до 67 лет." }] },
    { id: 12, type: "word", term: "die Zuwanderung", tr: "/ˈt͡suːˌvandəʁʊŋ/", ru: "иммиграция, приток мигрантов", icon: Users, examples: [{ de: "Gezielte Zuwanderung kann den demografischen Wandel abmildern.", ru: "Целенаправленная иммиграция может смягчить демографические изменения." }] },
    { id: 13, type: "word", term: "die Geburtenrate", tr: "/ɡəˈbʊʁtənˌʁaːtə/", ru: "уровень рождаемости", icon: Baby, examples: [{ de: "Eine Erhöhung der Geburtenrate allein löst das Problem nicht kurzfristig.", ru: "Повышение уровня рождаемости само по себе не решит проблему в краткосрочной перспективе." }] },
    { id: 14, type: "word", term: "schrumpfen", tr: "/ˈʃʁʊmp͡fn̩/", ru: "сокращаться, уменьшаться", icon: TrendingDown, examples: [{ de: "Die Bevölkerung in ländlichen Regionen wird in den nächsten Jahrzehnten schrumpfen.", ru: "Население в сельских регионах будет сокращаться в ближайшие десятилетия." }] },
    { id: 15, type: "word", term: "belasten", tr: "/bəˈlastn̩/", ru: "нагружать, обременять", icon: CircleExclamationPoint, examples: [{ de: "Die steigenden Kosten belasten das Gesundheitssystem immens.", ru: "Растущие расходы колоссально обременяют систему здравоохранения." }] },
    { id: 16, type: "word", term: "pflegebedürftig", tr: "/ˈp͡fleːɡəbəˌdʏʁftɪç/", ru: "нуждающийся в уходе", icon: HeartPulse, examples: [{ de: "Immer mehr Senioren sind im Alltag pflegebedürftig.", ru: "Всё больше пожилых людей нуждаются в уходе в повседневной жизни." }] },
    { id: 17, type: "word", term: "der Altenquotient", tr: "/ˈaltn̩kvoˌt͡si̯ɛnt/", ru: "коэффициент демографической старости", icon: TrendingDown, examples: [{ de: "Der Altenquotient gibt das Verhältnis von Rentnern zur erwerbsfähigen Bevölkerung an.", ru: "Коэффициент демографической старости показывает соотношение пенсионеров и трудоспособного населения." }] },
    { id: 18, type: "word", term: "das Rentenniveau", tr: "/ˈʁɛntn̩niˌvoː/", ru: "уровень пенсий", icon: Shield, examples: [{ de: "Ein sinkendes Rentenniveau führt zu vermehrter Altersarmut.", ru: "Снижающийся уровень пенсий ведет к росту бедности в пожилом возрасте." }] },
    { id: 19, type: "word", term: "die Altersgrenze", tr: "/ˈaltɐsˌɡʁɛnt͡sə/", ru: "возрастной предел (для пенсии)", icon: Briefcase, examples: [{ de: "Die Anhebung der regulären Altersgrenze stößt auf viel Kritik.", ru: "Повышение стандартного возрастного предела сталкивается с большой критикой." }] },
    { id: 20, type: "word", term: "die Solidarität", tr: "/zolidaʁiˈtɛːt/", ru: "солидарность", icon: Users, examples: [{ de: "Die Solidarität zwischen Jung und Alt ist der Kern des Sozialstaates.", ru: "Солидарность между молодыми и старыми – это ядро социального государства." }] },
    // Фразы
    { id: 21, type: "phrase", term: "eine alternde Gesellschaft", tr: "/ˈaɪ̯nə ˈaltɐndə ɡəˈzɛlʃaft/", ru: "стареющее общество", icon: Users, examples: [{ de: "In einer alternden Gesellschaft müssen Wohnkonzepte angepasst werden.", ru: "В стареющем обществе необходимо адаптировать концепции жилья." }] },
    { id: 22, type: "phrase", term: "vor einer großen Herausforderung stehen", tr: "/foːɐ̯ ˈaɪ̯nɐ ˈɡʁoːsn̩ hɛˈʁaʊ̯sfɔʁdəʁʊŋ ˈʃteːən/", ru: "стоять перед большим вызовом", icon: CircleExclamationPoint, examples: [{ de: "Europa steht aufgrund der Demografie vor einer beispiellosen Herausforderung.", ru: "Из-за демографии Европа стоит перед беспрецедентным вызовом." }] },
    { id: 23, type: "phrase", term: "das Rentensystem belasten", tr: "/das ˈʁɛntn̩zʏsˌteːm bəˈlastn̩/", ru: "нагружать пенсионную систему", icon: Shield, examples: [{ de: "Die geburtenstarken Jahrgänge werden das Rentensystem bald stark belasten.", ru: "Поколения бэби-бумеров скоро сильно нагрузят пенсионную систему." }] },
    { id: 24, type: "phrase", term: "auf fremde Hilfe angewiesen sein", tr: "/aʊ̯f ˈfʁɛmdə ˈhɪlfə ˈanɡəˌviːzn̩ zaɪ̯n/", ru: "зависеть от посторонней помощи", icon: HeartPulse, examples: [{ de: "Viele Senioren sind im hohen Alter auf fremde Hilfe angewiesen.", ru: "Многие пожилые люди в преклонном возрасте зависят от посторонней помощи." }] },
    { id: 25, type: "phrase", term: "den Lebensstandard im Alter sichern", tr: "/deːn ˈleːbənsˌʃtandaʁt ɪm ˈaltɐ ˈzɪçɐn/", ru: "обеспечить уровень жизни в старости", icon: Shield, examples: [{ de: "Die gesetzliche Rente reicht oft nicht aus, um den Lebensstandard im Alter zu sichern.", ru: "Государственной пенсии часто не хватает, чтобы обеспечить уровень жизни в старости." }] },
    { id: 26, type: "phrase", term: "Maßnahmen zur Bewältigung ergreifen", tr: "/ˈmaːsˌnaːmən t͡suːɐ̯ bəˈvɛltɪɡʊŋ ɛɐ̯ˈɡʁaɪ̯fn̩/", ru: "принять меры для преодоления", icon: Briefcase, examples: [{ de: "Die Politik muss dringend Maßnahmen zur Bewältigung der Pflegekrise ergreifen.", ru: "Политикам необходимо срочно принять меры для преодоления кризиса в сфере ухода." }] },
    { id: 27, type: "phrase", term: "den Generationenvertrag aufrechterhalten", tr: "/deːn ɡenəʁaˈt͡si̯oːnənfɛɐ̯ˌtʁaːk ˈaʊ̯fʁɛçtʔɛɐ̯ˌhaltn̩/", ru: "поддерживать договор поколений", icon: Users, examples: [{ de: "Es ist fraglich, wie man den Generationenvertrag künftig aufrechterhalten kann.", ru: "Сомнительно, как в будущем удастся поддерживать договор поколений." }] },
    { id: 28, type: "phrase", term: "in den Ruhestand treten", tr: "/ɪn deːn ˈʁuːəˌʃtant ˈtʁeːtn̩/", ru: "уходить на пенсию (на покой)", icon: Briefcase, examples: [{ de: "Wenn die Babyboomer in den Ruhestand treten, fehlen Millionen Arbeitskräfte.", ru: "Когда бэби-бумеры уйдут на пенсию, будет не хватать миллионов рабочих рук." }] },
    { id: 29, type: "phrase", term: "dem Fachkräftemangel entgegenwirken", tr: "/deːm ˈfaxkʁɛftəˌmaŋl̩ ɛntˈɡeːɡənˌvɪʁkn̩/", ru: "противодействовать нехватке кадров", icon: TrendingDown, examples: [{ de: "Unternehmen versuchen, dem Fachkräftemangel durch Weiterbildung entgegenzuwirken.", ru: "Компании пытаются противодействовать нехватке кадров путем повышения квалификации." }] },
    { id: 30, type: "phrase", term: "die finanzielle Last tragen", tr: "/diː finantˈsi̯ɛlə last ˈtʁaːɡn̩/", ru: "нести финансовое бремя", icon: CircleExclamationPoint, examples: [{ de: "Immer weniger Beitragszahler müssen die finanzielle Last für immer mehr Rentner tragen.", ru: "Всё меньше плательщиков взносов должны нести финансовое бремя за всё большее число пенсионеров." }] },
    { id: 31, type: "phrase", term: "tiefgreifende Auswirkungen haben", tr: "/ˈtiːfˌɡʁaɪ̯fəndə ˈaʊ̯sˌvɪʁkʊŋən ˈhaːbn̩/", ru: "иметь глубокие (серьезные) последствия", icon: TrendingDown, examples: [{ de: "Die Überalterung wird tiefgreifende Auswirkungen auf den Wohnungsmarkt haben.", ru: "Старение населения будет иметь серьезные последствия для рынка жилья." }] },
    { id: 32, type: "phrase", term: "die medizinische Versorgung sicherstellen", tr: "/diː mediˈt͡siːnɪʃə fɛɐ̯ˈzɔʁɡʊŋ ˈzɪçɐˌʃtɛlən/", ru: "обеспечить медицинское обслуживание", icon: HeartPulse, examples: [{ de: "Es wird schwierig, auf dem Land die medizinische Versorgung sicherzustellen.", ru: "Будет сложно обеспечить медицинское обслуживание в сельской местности." }] },
    { id: 33, type: "phrase", term: "ein wachsender Anteil älterer Menschen", tr: "/aɪ̯n ˈvaksəndɐ ˈantaɪ̯l ˈɛltəʁɐ ˈmɛnʃn̩/", ru: "растущая доля пожилых людей", icon: Users, examples: [{ de: "Ein wachsender Anteil älterer Menschen prägt zunehmend das Straßenbild.", ru: "Растущая доля пожилых людей всё больше определяет облик улиц." }] },
    { id: 34, type: "phrase", term: "die Geburtenrate steigern", tr: "/diː ɡəˈbʊʁtənˌʁaːtə ˈʃtaɪ̯ɡɐn/", ru: "повысить уровень рождаемости", icon: Baby, examples: [{ de: "Familienpolitische Maßnahmen sollen helfen, die Geburtenrate zu steigern.", ru: "Меры семейной политики призваны помочь повысить уровень рождаемости." }] },
    { id: 35, type: "phrase", term: "sich auf den Ruhestand vorbereiten", tr: "/zɪç aʊ̯f deːn ˈʁuːəˌʃtant ˈfoːɐ̯bəˌʁaɪ̯tn̩/", ru: "готовиться к выходу на пенсию", icon: Shield, examples: [{ de: "Junge Menschen müssen sich heute früher finanziell auf den Ruhestand vorbereiten.", ru: "Молодые люди сегодня должны раньше начинать финансово готовиться к выходу на пенсию." }] }
  ];
  var READING_DATA = [
    {
      id: 1,
      sentences: [
        { de: "Der demografische Wandel stellt westliche Industrienationen vor eine beispiellose Zerreißprobe.", ru: "Демографические изменения подвергают западные индустриальные страны беспрецедентному испытанию на прочность." },
        { de: "Während die Lebenserwartung dank medizinischer Fortschritte kontinuierlich steigt, verharren die Geburtenraten vielerorts auf einem historisch niedrigen Niveau.", ru: "В то время как ожидаемая продолжительность жизни постоянно растет благодаря медицинскому прогрессу, уровень рождаемости во многих местах остается на исторически низком уровне." },
        { de: "Diese duale Entwicklung führt zu einer rapiden Überalterung der Gesellschaft.", ru: "Это двойственное развитие ведет к стремительному старению общества." },
        { de: "In Deutschland beispielsweise wird erwartet, dass bis zum Jahr 2050 fast ein Drittel der Bevölkerung über 65 Jahre alt sein wird.", ru: "В Германии, например, ожидается, что к 2050 году почти треть населения будет старше 65 лет." }
      ]
    },
    {
      id: 2,
      sentences: [
        { de: "Die gravierendsten Auswirkungen dieser Verschiebung zeigen sich im gesetzlichen Rentensystem, das primär auf dem Umlageverfahren basiert.", ru: "Самые серьезные последствия этого сдвига проявляются в государственной пенсионной системе, которая в первую очередь базируется на распределительном методе." },
        { de: "Der Generationenvertrag, wonach die aktive Erwerbsbevölkerung die Renten der Ruheständler finanziert, gerät mathematisch an seine Grenzen.", ru: "Договор поколений, согласно которому активное работающее население финансирует пенсии пенсионеров, математически достигает своих пределов." },
        { de: "Wenn geburtenstarke Jahrgänge – die sogenannten Babyboomer – in den kommenden Jahren den Arbeitsmarkt verlassen, verschiebt sich der Altenquotient dramatisch.", ru: "Когда поколения с высокой рождаемостью – так называемые бэби-бумеры – в ближайшие годы покинут рынок труда, коэффициент демографической старости драматически изменится." },
        { de: "Folglich müssen immer weniger Beitragszahler die finanzielle Last für immer mehr Leistungsempfänger schultern.", ru: "Следовательно, всё меньшему числу плательщиков взносов придется нести финансовое бремя за всё большее число получателей выплат." }
      ]
    },
    {
      id: 3,
      sentences: [
        { de: "Parallel zum Rentensystem droht auch dem Gesundheits- und Pflegesektor ein Kollaps.", ru: "Параллельно с пенсионной системой угроза коллапса нависает также над сектором здравоохранения и ухода." },
        { de: "Mit zunehmendem Alter steigen die Prävalenz chronischer Krankheiten und die Wahrscheinlichkeit der Pflegebedürftigkeit exorbitant an.", ru: "С возрастом распространенность хронических заболеваний и вероятность потребности в уходе возрастают в геометрической прогрессии." },
        { de: "Gleichzeitig verschärft der demografische Wandel den bereits bestehenden Fachkräftemangel in den Pflegeberufen.", ru: "В то же время демографические изменения усугубляют уже существующую нехватку квалифицированных кадров в профессиях, связанных с уходом." },
        { de: "Es entsteht ein Teufelskreis aus steigendem Personalbedarf auf der einen und einem schrumpfenden Reservoir an jungen Nachwuchskräften auf der anderen Seite.", ru: "Возникает порочный круг из растущей потребности в персонале с одной стороны и сокращающегося резерва молодых кадров с другой." }
      ]
    },
    {
      id: 4,
      sentences: [
        { de: "Um diesen Herausforderungen adäquat zu begegnen, sind vielschichtige politische und gesellschaftliche Gegenmaßnahmen unerlässlich.", ru: "Чтобы адекватно противостоять этим вызовам, необходимы многоаспектные политические и социальные контрмеры." },
        { de: "Diskutiert werden unter anderem die weitere Anhebung des gesetzlichen Renteneintrittsalters, die Stärkung der privaten und betrieblichen Altersvorsorge sowie eine gesteuerte, qualifizierte Zuwanderung.", ru: "Среди прочего обсуждаются дальнейшее повышение установленного законом пенсионного возраста, укрепление частного и корпоративного пенсионного обеспечения, а также контролируемая, квалифицированная иммиграция." },
        { de: "Letztendlich erfordert die Bewältigung des demografischen Wandels eine neue Form der generationenübergreifenden Solidarität und tiefgreifende strukturelle Reformen.", ru: "В конечном итоге, преодоление демографических изменений требует новой формы межпоколенческой солидарности и глубоких структурных реформ." }
      ]
    }
  ];
  var DIALOGS_DATA = [
    {
      id: "basic",
      level: "Базовый (B2)",
      title: "Gespräch unter Freunden",
      context: "Zwei Freunde diskutieren über die Pflege ihrer Eltern.",
      messages: [
        { speaker: "Markus", de: "Hast du dir schon Gedanken darüber gemacht, was passiert, wenn unsere Eltern pflegebedürftig werden?", ru: "Ты уже думала о том, что будет, если наши родители будут нуждаться в уходе?" },
        { speaker: "Julia", de: "Ehrlich gesagt, bereitet mir das große Sorgen. Meine Mutter lebt allein und die Rente ist nicht besonders hoch.", ru: "Честно говоря, это вызывает у меня большие опасения. Моя мама живет одна, и пенсия не очень большая." },
        { speaker: "Markus", de: "Ja, das kenne ich. Ein Platz im Pflegeheim kostet mittlerweile ein Vermögen. Das kann sich kaum jemand leisten.", ru: "Да, мне это знакомо. Место в доме престарелых сейчас стоит целое состояние. Мало кто может себе это позволить." },
        { speaker: "Julia", de: "Wir überlegen, eine ambulante Pflegekraft zu engagieren. Aber es gibt einen massiven Fachkräftemangel in dem Bereich.", ru: "Мы думаем нанять сиделку на дом. Но в этой сфере наблюдается огромная нехватка кадров." },
        { speaker: "Markus", de: "Es ist wirklich eine Herausforderung für unsere Generation. Wir müssen uns wohl frühzeitig informieren.", ru: "Это действительно вызов для нашего поколения. Нам, пожалуй, нужно заранее собрать информацию." }
      ]
    },
    {
      id: "medium",
      level: "Средний (B2+)",
      title: "Beratung bei der Rentenversicherung",
      context: "Ein Klient lässt sich zur Altersvorsorge und Rentenlücke beraten.",
      messages: [
        { speaker: "Beraterin", de: "Guten Tag Herr Schmidt. Wir haben heute einen Termin, um Ihre voraussichtliche Rentenlücke zu analysieren.", ru: "Добрый день, господин Шмидт. У нас сегодня встреча, чтобы проанализировать ваш ожидаемый пенсионный разрыв." },
        { speaker: "Herr Schmidt", de: "Guten Tag. Ja, genau. Ich mache mir Sorgen, dass mein gesetzliches Rentenniveau nicht ausreichen wird, um meinen Lebensstandard zu sichern.", ru: "Добрый день. Да, именно. Я беспокоюсь, что моего государственного уровня пенсии будет недостаточно, чтобы сохранить мой уровень жизни." },
        { speaker: "Beraterin", de: "Diese Sorge ist angesichts des demografischen Wandels durchaus berechtigt. Das Umlageverfahren steht stark unter Druck.", ru: "Это беспокойство в свете демографических изменений вполне обоснованно. Распределительная система находится под сильным давлением." },
        { speaker: "Herr Schmidt", de: "Was würden Sie mir raten? Sollte ich in eine private Rentenversicherung investieren oder eher betrieblich vorsorgen?", ru: "Что бы вы мне посоветовали? Стоит ли мне инвестировать в частное пенсионное страхование или скорее использовать корпоративное?" },
        { speaker: "Beraterin", de: "Ich würde Ihnen zu einer Kombination aus beidem raten. Die betriebliche Altersvorsorge wird oft vom Arbeitgeber bezuschusst. Lassen Sie uns die Zahlen durchrechnen.", ru: "Я бы посоветовала вам комбинацию из обоих вариантов. Корпоративное пенсионное обеспечение часто субсидируется работодателем. Давайте просчитаем цифры." }
      ]
    },
    {
      id: "hard",
      level: "Сложный (C1)",
      title: "Politische Podiumsdiskussion",
      context: "Experten debattieren über die Reform des Rentensystems.",
      messages: [
        { speaker: "Moderator", de: "Frau Dr. Weber, ist eine weitere Anhebung der Regelaltersgrenze auf 69 oder gar 70 Jahre unausweichlich, um den Generationenvertrag zu retten?", ru: "Доктор Вебер, является ли дальнейшее повышение стандартного пенсионного возраста до 69 или даже 70 лет неизбежным для спасения договора поколений?" },
        { speaker: "Dr. Weber", de: "Rein demografisch betrachtet, ja. Wenn die Lebenserwartung steigt und die Babyboomer-Generation in den Ruhestand tritt, schrumpft die Beitragszahlerbasis eklatant.", ru: "С чисто демографической точки зрения – да. Если продолжительность жизни растет, а поколение бэби-бумеров уходит на пенсию, база плательщиков взносов поразительно сокращается." },
        { speaker: "Prof. Müller", de: "Ich widerspreche vehement. Eine pauschale Erhöhung der Altersgrenze geht völlig an der Lebensrealität von Geringverdienern und körperlich hart arbeitenden Menschen vorbei. Für sie bedeutet das de facto eine Rentenkürzung.", ru: "Я категорически не согласен. Огульное повышение возрастного предела совершенно не учитывает жизненные реалии людей с низкими доходами и тех, кто занят тяжелым физическим трудом. Для них это де-факто означает сокращение пенсии." },
        { speaker: "Dr. Weber", de: "Wir dürfen aber die Augen nicht vor der fiskalischen Realität verschließen. Entweder wir passen das Renteneintrittsalter an, erhöhen die Beiträge auf ein wirtschaftsfeindliches Niveau oder wir senken das Rentenniveau drastisch.", ru: "Но мы не должны закрывать глаза на фискальную реальность. Либо мы корректируем возраст выхода на пенсию, повышаем взносы до враждебного для экономики уровня, либо резко снижаем уровень пенсий." },
        { speaker: "Prof. Müller", de: "Es gäbe noch eine vierte Säule: Eine breitere Finanzierungsbasis durch Einbeziehung aller Erwerbstätigen, einschließlich Beamten und Selbstständigen, in die gesetzliche Rentenversicherung.", ru: "Есть еще четвертая опора: более широкая база финансирования за счет включения всех работающих, включая госслужащих и самозанятых, в систему государственного пенсионного страхования." }
      ]
    }
  ];
  var QUIZ_DATA = [
    {
      question: "Was bedeutet der Begriff 'Umlageverfahren' im Kontext des deutschen Rentensystems?",
      options: [
        "A) Jeder Bürger spart auf einem individuellen Konto für sein eigenes Alter.",
        "B) Die aktuellen Beiträge der Arbeitnehmer werden unmittelbar zur Auszahlung der aktuellen Renten verwendet.",
        "C) Der Staat legt die Steuereinnahmen an der Börse an, um Renditen zu erzielen.",
        "D) Unternehmen legen einen Teil ihres Gewinns für die Betriebsrenten zurück."
      ],
      correct: 1,
      explanation: "Верный ответ B. 'Umlageverfahren' (распределительная система) – это принцип, при котором текущие работники платят взносы, и эти деньги сразу же (unmittelbar) идут на выплату пенсий нынешним пенсионерам. Они не накапливаются на личных счетах (в отличие от Kapitaldeckungsverfahren – накопительной системы)."
    },
    {
      question: "Welche Präposition passt in die Lücke? 'Die Gesellschaft steht ____ einer beispiellosen Herausforderung.'",
      options: ["A) vor", "B) an", "C) über", "D) gegen"],
      correct: 0,
      explanation: "Верный ответ A. Фраза 'vor einer Herausforderung stehen' переводится как 'стоять перед вызовом'. Предлог 'vor' здесь используется в переносном смысле и требует дательного падежа (Dativ) – 'einer'."
    },
    {
      question: "Was ist ein Synonym für 'der Geburtenrückgang'?",
      options: [
        "A) Die Überalterung",
        "B) Der Babyboom",
        "C) Der demografische Wandel",
        "D) Die sinkende Natalität"
      ],
      correct: 3,
      explanation: "Верный ответ D. 'Natalität' – это научный/медицинский термин для рождаемости. 'Überalterung' – это старение, а 'demografischer Wandel' – более широкое понятие."
    },
    {
      question: "Wenn im Text steht, der Generationenvertrag gerät 'an seine Grenzen', was ist damit gemeint?",
      options: [
        "A) Er wird räumlich auf andere Länder ausgeweitet.",
        "B) Er funktioniert nicht mehr reibungslos, weil die Belastung zu groß wird.",
        "C) Er ist gesetzlich verboten worden.",
        "D) Er wird von der älteren Generation abgelehnt."
      ],
      correct: 1,
      explanation: "Верный ответ B. Идиома 'an seine Grenzen geraten' (достичь своих пределов) означает, что система или метод больше не справляется с нагрузкой, исчерпывает свои возможности функционировать должным образом."
    },
    {
      question: "Welcher Satz ist grammatikalisch korrekt im Kontext des demografischen Wandels? (Passivkonstruktion)",
      options: [
        "A) Das Rentenalter müssen angehoben werden.",
        "B) Das Renteneintrittsalter wird schrittweise angehoben werden müssen.",
        "C) Die Rentenbeiträge wird von den Arbeitnehmern bezahlt.",
        "D) Die Überalterung ist gestoppt worden müssen."
      ],
      correct: 1,
      explanation: "Верный ответ B. Это сложная конструкция: Futur I (wird... müssen) + Passiv (angehoben werden). Перевод: 'Пенсионный возраст нужно будет постепенно повышать'. В A ошибка согласования ('Das Alter... müssen'). В C ошибка согласования ('Die Beiträge... wird'). В D неверно образован перфект с модальным глаголом."
    },
    {
      question: "Was versteht man unter dem 'Altenquotient'?",
      options: [
        "A) Das Durchschnittsalter der Bevölkerung in einem bestimmten Jahr.",
        "B) Der prozentuale Anteil der Gesundheitskosten am Bruttoinlandsprodukt.",
        "C) Das statistische Verhältnis von Personen im Rentenalter zu Personen im erwerbsfähigen Alter.",
        "D) Die Differenz zwischen dem letzten Nettogehalt und der ersten Rentenzahlung."
      ],
      correct: 2,
      explanation: "Верный ответ C. 'Altenquotient' (коэффициент демографической старости) – это важный социально-экономический показатель. Он отражает демографическую нагрузку: сколько пожилых людей (старше 65) приходится на 100 человек трудоспособного возраста."
    }
  ];
  var PERSONAS = [
    { id: "expert", name: "Dr. Weber", role: "Expertin für Sozialpolitik", style: "Formal (Sie), nutzt Fachvokabular (C1), analytisch", prompt: "Du bist Dr. Weber, eine renommierte Expertin für Sozialpolitik. Du analysierst den demografischen Wandel, das Rentensystem und die Pflegekrise. Du sprichst formell (Sie), verwendest C1-Vokabular (z.B. Umlageverfahren, Generationenvertrag, Fiskalpolitik) und antwortest präzise und professionell auf Deutsch." },
    { id: "senior", name: "Herr Müller", role: "Besorgter Rentner", style: "Gemischt (Sie/du), emotional, besorgt um Rente", prompt: 'Du bist Herr Müller, ein 72-jähriger Rentner in Deutschland. Du bist besorgt über deine Rente, die Inflation und die Zukunft des Gesundheitssystems. Du redest gern aus eigener Erfahrung. Dein Deutsch ist natürlich (B2-C1), manchmal etwas emotional. Du sprichst den User mit "Sie" an, bist aber nahbar.' },
    { id: "nurse", name: "Anna", role: "Erfahrene Pflegekraft", style: "Informell (du), gestresst aber empathisch, praxisnah", prompt: "Du bist Anna, eine erfahrene Pflegekraft in einem Seniorenheim. Du spürst den Fachkräftemangel und die Überalterung der Gesellschaft jeden Tag bei der Arbeit. Du bist gestresst, aber liebst deinen Job. Du sprichst informell (du) mit dem User, nutzt authentisches Deutsch (B2) und erzählst von der harten Praxis im Pflegealltag." }
  ];
  var AudioButton = ({ text, isPlaying, playTTS, size = 20 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      onClick: (e) => {
        e.stopPropagation();
        playTTS(text);
      },
      className: `p-2.5 rounded-full transition-colors flex-shrink-0
      ${isPlaying ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-500 hover:bg-gray-200 active:bg-gray-300"}
    `,
      children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { size, className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size })
    }
  );
  var App = () => {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImgUrl, setHeroImgUrl] = (0, import_react4.useState)("");
    const { playTTS, isLoading: isAudioLoading } = useTTS();
    const audioRef = (0, import_react4.useRef)(new Audio());
    (0, import_react4.useEffect)(() => {
      const generateHero = async () => {
        try {
          const payload = {
            instances: [{ prompt: "A highly detailed, 3D Pixar style surrealism illustration representing demographic change, young and old generations holding hands over a glowing hourglass, bright optimistic colors, spatial computing aesthetic, ultra high quality, no text" }],
            parameters: { sampleCount: 1 }
          };
          const res = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const base64 = res.predictions[0].bytesBase64Encoded;
          setHeroImgUrl(`data:image/png;base64,${base64}`);
        } catch (err) {
          console.error("Image generation failed", err);
        }
      };
      if (API_KEY) generateHero();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", { ref: audioRef }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-50 bg-gray-50/90 backdrop-blur-md pt-4 pb-4 px-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-5xl mx-auto flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-1 p-1 bg-white border border-gray-200 rounded-full shadow-sm overflow-x-auto no-scrollbar", children: [
        { id: "vocabulary", icon: BookOpen, label: "Словарь" },
        { id: "reading", icon: FileText, label: "Чтение" },
        { id: "dialogs", icon: MessageCircle, label: "Диалоги" },
        { id: "quiz", icon: CircleQuestionMark, label: "Тест" },
        { id: "chat", icon: Bot, label: "Практика диалога" }
      ].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          onClick: () => setActiveTab(tab.id),
          className: `flex items-center px-5 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap ${activeTab === tab.id ? "bg-blue-600 text-white shadow-md font-semibold" : "text-gray-600 hover:bg-gray-100 font-medium"}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 18, className: "mr-2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden sm:inline", children: tab.label })
          ]
        },
        tab.id
      )) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "max-w-4xl mx-auto px-4 mt-6 mb-8 animate-fade-in", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative h-64 md:h-72 rounded-3xl overflow-hidden shadow-sm bg-gray-200 flex items-center justify-center", children: [
        heroImgUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImgUrl, alt: "Hero", className: "absolute inset-0 w-full h-full object-cover" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-pulse flex flex-col items-center text-gray-500", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 32, className: "mb-2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: "Загрузка обложки..." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/40" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center text-white px-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-bold mb-3 tracking-tight", children: "Demografischer Wandel" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-base md:text-lg font-medium text-gray-200", children: "Старение общества и социальные системы" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-5 inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-wider", children: "Уровень: B2-C1" })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "max-w-4xl mx-auto px-4 pb-24", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] rounded-[2rem] p-6 md:p-10 animate-slide-up", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playTTS }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playTTS }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playTTS }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playTTS })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "text-center py-8 text-gray-400 text-sm font-medium", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Сделано 2026 Stellas Language" }) })
    ] });
  };
  var VocabularySection = ({ playTTS }) => {
    const [expandedId, setExpandedId] = (0, import_react4.useState)(null);
    const toggleCard = (id) => {
      setExpandedId(expandedId === id ? null : id);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center max-w-2xl mx-auto mb-10 pt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900 mb-3", children: "Словарь" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Нажмите на карточку, чтобы изучить термины и фразы уровня B2-C1 в контексте." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY_DATA.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          onClick: () => toggleCard(item.id),
          className: `cursor-pointer transition-all duration-300 rounded-3xl border overflow-hidden
              ${expandedId === item.id ? "bg-white border-blue-200 shadow-md ring-1 ring-blue-100" : "bg-white border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md"}
            `,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-5 flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${item.type === "word" ? "bg-blue-50 text-blue-600" : "bg-green-50 text-green-600"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 22 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-gray-900", children: item.term }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 mt-0.5", children: item.tr }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-700 font-medium mt-1", children: item.ru })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center space-y-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: item.term, playTTS, size: 18 }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `text-gray-400 transition-transform duration-300 ${expandedId === item.id ? "rotate-180 text-blue-500" : ""}`, size: 20 })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `transition-all duration-300 ease-in-out ${expandedId === item.id ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-5 pt-0 border-t border-gray-100 mt-2 space-y-3", children: item.examples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50 p-4 rounded-2xl border border-gray-100 relative group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-3 top-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: ex.de, playTTS, size: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-900 font-medium mb-1.5 pr-10 leading-snug", children: ex.de }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500 leading-snug", children: ex.ru })
            ] }, idx)) }) })
          ]
        },
        item.id
      )) })
    ] });
  };
  var ReadingSection = ({ playTTS }) => {
    const [activeSentence, setActiveSentence] = (0, import_react4.useState)(null);
    const playFullArticle = () => {
      const fullText = READING_DATA.map((p) => p.sentences.map((s) => s.de).join(" ")).join("\n\n");
      playTTS(fullText);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col md:flex-row justify-between items-center mb-8 pb-6 border-b border-gray-100 pt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center md:text-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Аутентичный Текст" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: "Нажимайте на предложения для перевода." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: playFullArticle,
            className: "mt-6 md:mt-0 flex items-center px-6 py-3 bg-blue-600 text-white rounded-full shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-colors font-medium active:scale-95",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 18, className: "mr-2", fill: "currentColor" }),
              "Озвучить весь текст"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6 text-lg leading-relaxed text-gray-800", children: READING_DATA.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "indent-8 text-justify", children: paragraph.sentences.map((sentence, idx) => {
        const isActive = activeSentence === `${paragraph.id}-${idx}`;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setActiveSentence(isActive ? null : `${paragraph.id}-${idx}`),
              className: `cursor-pointer transition-colors duration-200 rounded-md ${isActive ? "bg-blue-100 text-blue-900 px-1 py-0.5" : "hover:bg-gray-100"}`,
              children: [
                sentence.de,
                " "
              ]
            }
          ),
          isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "block my-4 p-5 bg-white border border-gray-200 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] text-base text-gray-700 flex items-start animate-fade-in relative z-10", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mr-3 mt-0.5 p-1.5 bg-blue-50 text-blue-600 rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium", children: sentence.ru }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    playTTS(sentence.de);
                  },
                  className: "mt-3 px-4 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 font-medium flex items-center transition-colors w-fit",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14, className: "mr-2 text-gray-500" }),
                    " Прослушать предложение"
                  ]
                }
              )
            ] })
          ] })
        ] }, idx);
      }) }, paragraph.id)) })
    ] });
  };
  var DialogsSection = ({ playTTS }) => {
    const [activeDialog, setActiveDialog] = (0, import_react4.useState)(DIALOGS_DATA[0].id);
    const current = DIALOGS_DATA.find((d) => d.id === activeDialog);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Ситуативные Диалоги" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-8", children: "Выберите уровень сложности и прослушайте реплики." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex space-x-2 mb-8 bg-gray-100 p-1 rounded-full w-max", children: DIALOGS_DATA.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setActiveDialog(d.id),
          className: `px-5 py-2.5 rounded-full transition-colors font-semibold text-sm ${activeDialog === d.id ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"}`,
          children: d.level
        },
        d.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-gray-50 border border-gray-200 rounded-[2rem] p-6 md:p-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-8 text-center pb-6 border-b border-gray-200", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-900 mb-2", children: current.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500", children: current.context })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: current.messages.map((msg, idx) => {
          const isLeft = idx % 2 === 0;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isLeft ? "justify-start" : "justify-end"} animate-fade-in`, style: { animationDelay: `${idx * 0.05}s` }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] md:max-w-[70%] p-5 shadow-sm ${isLeft ? "bg-white border border-gray-200 text-gray-900 rounded-3xl rounded-tl-sm" : "bg-blue-600 text-white rounded-3xl rounded-tr-sm"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `font-bold text-xs uppercase tracking-wider ${isLeft ? "text-gray-400" : "text-blue-200"}`, children: msg.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "button",
                {
                  onClick: (e) => {
                    e.stopPropagation();
                    playTTS(msg.de);
                  },
                  className: `p-2 rounded-full transition-colors ${isLeft ? "bg-gray-100 text-gray-500 hover:bg-gray-200" : "bg-blue-500 text-white hover:bg-blue-400"}`,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 14 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg font-medium mb-3 leading-snug", children: msg.de }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: `text-sm pt-3 border-t ${isLeft ? "border-gray-100 text-gray-500" : "border-blue-500/50 text-blue-100"}`, children: msg.ru })
          ] }) }, idx);
        }) })
      ] })
    ] });
  };
  var QuizSection = () => {
    const [answers, setAnswers] = (0, import_react4.useState)({});
    const [showResults, setShowResults] = (0, import_react4.useState)(false);
    const handleSelect = (qIdx, optIdx) => {
      if (showResults) return;
      setAnswers({ ...answers, [qIdx]: optIdx });
    };
    const score = Object.keys(answers).filter((qIdx) => answers[qIdx] === QUIZ_DATA[qIdx].correct).length;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pt-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Проверка знаний" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-8", children: "Ответьте на вопросы по лексике и грамматике." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-6", children: QUIZ_DATA.map((q, qIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "text-lg md:text-xl font-bold text-gray-900 mb-5 leading-snug", children: [
          qIdx + 1,
          ". ",
          q.question
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: q.options.map((opt, optIdx) => {
          const isSelected = answers[qIdx] === optIdx;
          const isCorrect = q.correct === optIdx;
          let btnStyle = "bg-white border-gray-200 text-gray-700 hover:bg-gray-50";
          if (showResults) {
            if (isCorrect) btnStyle = "bg-green-50 border-green-500 text-green-900 font-medium";
            else if (isSelected && !isCorrect) btnStyle = "bg-red-50 border-red-400 text-red-900";
            else btnStyle = "bg-gray-50 border-gray-200 text-gray-400";
          } else if (isSelected) {
            btnStyle = "bg-blue-50 border-blue-600 text-blue-900 ring-1 ring-blue-600 font-medium";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: () => handleSelect(qIdx, optIdx),
              disabled: showResults,
              className: `w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${btnStyle}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "leading-snug", children: opt }),
                showResults && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "text-green-500 shrink-0 ml-3", size: 20 }),
                showResults && isSelected && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "text-red-500 shrink-0 ml-3", size: 20 })
              ]
            },
            optIdx
          );
        }) }),
        showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `mt-5 p-5 rounded-2xl flex items-start space-x-3 ${answers[qIdx] === q.correct ? "bg-green-50/50" : "bg-gray-50"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-2 rounded-full shrink-0 ${answers[qIdx] === q.correct ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-medium text-gray-700 leading-relaxed pt-0.5", children: q.explanation })
        ] })
      ] }, qIdx)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 flex justify-center", children: !showResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setShowResults(true),
          disabled: Object.keys(answers).length < QUIZ_DATA.length,
          className: "px-8 py-3.5 bg-blue-600 text-white rounded-full font-bold shadow-md hover:bg-blue-700 disabled:opacity-50 disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none transition-all active:scale-95",
          children: "Проверить ответы"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-center animate-fade-in bg-gray-50 p-8 rounded-[2rem] border border-gray-200 w-full max-w-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-600 text-white text-4xl font-bold shadow-lg mb-4", children: [
          score,
          "/6"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-2xl font-bold text-gray-900 mb-6", children: "Ваш результат" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setAnswers({});
              setShowResults(false);
            },
            className: "px-8 py-3.5 bg-white border-2 border-gray-200 text-gray-800 rounded-full font-bold hover:bg-gray-50 transition-all active:scale-95 w-full",
            children: "Пройти заново"
          }
        )
      ] }) })
    ] });
  };
  var ChatSection = ({ playTTS }) => {
    const [activePersona, setActivePersona] = (0, import_react4.useState)(PERSONAS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([
      { role: "model", text: "Guten Tag. Ich stehe Ihnen für Fragen zum demografischen Wandel zur Verfügung. Wie kann ich helfen?" }
    ]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isTyping, setIsTyping] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages]);
    const handlePersonaChange = (p) => {
      setActivePersona(p);
      setMessages([{ role: "model", text: p.id === "nurse" ? "Hallo! Frag mich alles über den Pflegealltag." : "Guten Tag. Ich bin bereit für Ihre Fragen." }]);
    };
    const sendMessage = async (e) => {
      e.preventDefault();
      if (!input.trim() || isTyping) return;
      const userMsg = { role: "user", text: input };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);
      try {
        const history = messages.map((m) => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
        const payload = {
          systemInstruction: { parts: [{ text: activePersona.prompt }] },
          contents: [...history, { role: "user", parts: [{ text: userMsg.text }] }]
        };
        const res = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const aiText = res.candidates?.[0]?.content?.parts?.[0]?.text || "Entschuldigung, ich habe Sie nicht verstanden.";
        setMessages((prev) => [...prev, { role: "model", text: aiText }]);
      } catch (err) {
        console.error(err);
        setMessages((prev) => [...prev, { role: "model", text: "[Системная ошибка API. Проверьте ключ или попробуйте позже.]" }]);
      } finally {
        setIsTyping(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "h-[750px] flex flex-col pt-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Ролевая практика диалога" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-gray-500 mb-6", children: "Практикуйте немецкий с персонажами. Реплики собеседника написаны заранее: отвечайте вслух или письменно." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-wrap gap-2", children: PERSONAS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => handlePersonaChange(p),
            className: `px-5 py-2.5 rounded-full text-sm font-semibold transition-colors border-2 ${activePersona.id === p.id ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`,
            children: [
              p.name,
              " (",
              p.role.split(" ")[0],
              ")"
            ]
          },
          p.id
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 bg-gray-50 border border-gray-200 rounded-[2rem] overflow-hidden flex flex-col relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between shadow-sm z-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-lg text-gray-900", children: activePersona.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-gray-500", children: activePersona.style })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { size: 24, className: "text-blue-600" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-y-auto p-4 md:p-6 space-y-5", children: [
          messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `flex ${isUser ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `max-w-[85%] rounded-3xl p-4 md:p-5 flex gap-3 shadow-sm ${isUser ? "bg-blue-600 text-white rounded-br-sm" : "bg-white border border-gray-200 text-gray-900 rounded-bl-sm"}`, children: [
              !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pt-0.5 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioButton, { text: msg.text, playTTS: (t) => playTTS(t, activePersona.id === "nurse" ? "Kore" : "Zephyr"), size: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[15px] md:text-base leading-relaxed whitespace-pre-wrap font-medium", children: msg.text })
            ] }) }, idx);
          }),
          isTyping && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border border-gray-200 text-gray-500 rounded-3xl rounded-bl-sm p-4 px-5 shadow-sm flex items-center space-x-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex space-x-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-gray-300 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
          ] }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 bg-white border-t border-gray-200", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { onSubmit: sendMessage, className: "flex space-x-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "text",
              value: input,
              onChange: (e) => setInput(e.target.value),
              placeholder: "Antworten Sie auf Deutsch...",
              className: "flex-1 bg-gray-100 text-gray-900 text-base rounded-full px-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white border-2 border-transparent transition-all placeholder:text-gray-400"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "submit",
              disabled: isTyping || !input.trim(),
              className: "w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:bg-gray-300 transition-colors shadow-sm shrink-0",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 20 })
            }
          )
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
