/* women-in-leadership */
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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
  var __iconData = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
    ]
  };
  __iconData.node;
  var ArrowRight = createLucideIcon(__iconData);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/briefcase.mjs
  var __iconData3 = {
    name: "briefcase",
    size: 24,
    node: [
      ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
      ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
    ]
  };
  __iconData3.node;
  var Briefcase = createLucideIcon(__iconData3);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/building.mjs
  var __iconData4 = {
    name: "building",
    size: 24,
    node: [
      ["path", { d: "M12 10h.01", key: "1nrarc" }],
      ["path", { d: "M12 14h.01", key: "1etili" }],
      ["path", { d: "M12 6h.01", key: "1vi96p" }],
      ["path", { d: "M16 10h.01", key: "1m94wz" }],
      ["path", { d: "M16 14h.01", key: "1gbofw" }],
      ["path", { d: "M16 6h.01", key: "1x0f13" }],
      ["path", { d: "M8 10h.01", key: "19clt8" }],
      ["path", { d: "M8 14h.01", key: "6423bh" }],
      ["path", { d: "M8 6h.01", key: "1dz90k" }],
      ["path", { d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3", key: "cabbwy" }],
      ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2", key: "1uxh74" }]
    ]
  };
  __iconData4.node;
  var Building = createLucideIcon(__iconData4);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
  var __iconData10 = {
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
  __iconData10.node;
  var GraduationCap = createLucideIcon(__iconData10);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
  var __iconData11 = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"]
  };
  __iconData11.node;
  var LoaderCircle = createLucideIcon(__iconData11);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
  var __iconData13 = {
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
  __iconData13.node;
  var Play = createLucideIcon(__iconData13);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/scale.mjs
  var __iconData14 = {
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
  __iconData14.node;
  var Scale = createLucideIcon(__iconData14);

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

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/target.mjs
  var __iconData17 = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
    ]
  };
  __iconData17.node;
  var Target = createLucideIcon(__iconData17);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trending-up.mjs
  var __iconData18 = {
    name: "trending-up",
    size: 24,
    node: [
      ["path", { d: "M16 7h6v6", key: "box55l" }],
      ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
    ]
  };
  __iconData18.node;
  var TrendingUp = createLucideIcon(__iconData18);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/user.mjs
  var __iconData19 = {
    name: "user",
    size: 24,
    node: [
      ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
      ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
    ]
  };
  __iconData19.node;
  var User = createLucideIcon(__iconData19);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/users.mjs
  var __iconData20 = {
    name: "users",
    size: 24,
    node: [
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
      ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
      ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
      ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
    ]
  };
  __iconData20.node;
  var Users = createLucideIcon(__iconData20);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/volume-2.mjs
  var __iconData21 = {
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
  __iconData21.node;
  var Volume2 = createLucideIcon(__iconData21);

  // node_modules/.pnpm/lucide-react@1.96.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/zap.mjs
  var __iconData22 = {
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
  __iconData22.node;
  var Zap = createLucideIcon(__iconData22);

  // a:app
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var API_KEY = "local";
  var pcmToWav = (pcmData, sampleRate = 24e3) => {
    const numChannels = 1;
    const byteRate = sampleRate * numChannels * 2;
    const blockAlign = numChannels * 2;
    const buffer = new ArrayBuffer(44 + pcmData.length);
    const view = new DataView(buffer);
    const writeString = (view2, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view2.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + pcmData.length, true);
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
    view.setUint32(40, pcmData.length, true);
    const pcmArray = new Uint8Array(pcmData);
    for (let i = 0; i < pcmArray.length; i++) {
      view.setUint8(44 + i, pcmArray[i]);
    }
    return new Blob([view], { type: "audio/wav" });
  };
  var base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };
  var fetchWithRetry = async (url, options, retries = 5) => {
    let attempt = 0;
    while (attempt < retries) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(`HTTP error! status: ${response.status}, details: ${JSON.stringify(errorData)}`);
        }
        return response;
      } catch (error) {
        attempt++;
        if (attempt >= retries) throw error;
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt) * 1e3));
      }
    }
  };
  var generateSpeech = async (text, voiceName = "Aoede") => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;
    const payload = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
      }
    };
    try {
      const response = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const arrayBuffer = base64ToArrayBuffer(base64Audio);
        const wavBlob = pcmToWav(arrayBuffer, 24e3);
        return URL.createObjectURL(wavBlob);
      }
    } catch (error) {
      console.error("TTS Error:", error);
    }
    return null;
  };
  var generateImage = async (prompt) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
    const payload = {
      instances: [{ prompt }],
      parameters: { sampleCount: 1 }
    };
    try {
      const response = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data.predictions?.[0]?.bytesBase64Encoded) {
        return `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`;
      }
    } catch (error) {
      console.error("Image Generation Error:", error);
    }
    return null;
  };
  var chatWithGemini = async (messages, systemPrompt) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
    const formattedContents = messages.map((msg) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));
    const payload = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: formattedContents
    };
    try {
      const response = await fetchWithRetry(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Error generating the reply.";
    } catch (error) {
      console.error("Chat Error:", error);
      return "Sorry, there was a network error.";
    }
  };
  var VOCABULARY = {
    words: [
      { de: "die gläserne Decke", tr: "[ˈɡlɛːzɐnə ˈdɛkə]", ru: "Glass ceiling", icon: Shield, exDe: "Viele Frauen stoßen im Laufe ihrer Karriere an die gläserne Decke.", exRu: "Many women hit the glass ceiling in the course of their careers." },
      { de: "die Führungsposition", tr: "[ˈfyːʁʊŋsˌpoziˈt͡si̯oːn]", ru: "Leadership position", icon: Briefcase, exDe: "Der Anteil von Frauen in Führungspositionen steigt nur langsam.", exRu: "The share of women in leadership positions is rising only slowly." },
      { de: "die Frauenquote", tr: "[ˈfʁaʊ̯ənˌkvoːtə]", ru: "Quota for women", icon: Target, exDe: "Die Einführung einer Frauenquote in Vorständen ist stark umstritten.", exRu: "Introducing a quota for women on executive boards is highly controversial." },
      { de: "die Gleichberechtigung", tr: "[ˈɡlaɪ̯çbəˌʁɛçtɪɡʊŋ]", ru: "Equal rights", icon: Scale, exDe: "Gleichberechtigung ist im Grundgesetz verankert, aber in der Praxis oft nicht erreicht.", exRu: "Equal rights are enshrined in Germany's Basic Law but often not achieved in practice." },
      { de: "die Chancengleichheit", tr: "[ˈʃãːsənˌɡlaɪ̯çhaɪ̯t]", ru: "Equal opportunity", icon: Users, exDe: "Das Unternehmen setzt sich aktiv für Chancengleichheit ein.", exRu: "The company actively promotes equal opportunity." },
      { de: "das Vorurteil", tr: "[ˈfoːɐ̯ˌʔʊʁtaɪ̯l]", ru: "Prejudice, bias", icon: Zap, exDe: "Frauen müssen oft gegen unbewusste Vorurteile ankämpfen.", exRu: "Women often have to fight against unconscious bias." },
      { de: "die Diskriminierung", tr: "[ˌdɪskʁimiˈniːʁʊŋ]", ru: "Discrimination", icon: Shield, exDe: "Strukturelle Diskriminierung verhindert oft den Aufstieg von Frauen.", exRu: "Structural discrimination often keeps women from moving up." },
      { de: "die Beförderung", tr: "[bəˈfœʁdəʁʊŋ]", ru: "Promotion (at work)", icon: TrendingUp, exDe: "Trotz hervorragender Leistungen wurde sie bei der Beförderung übergangen.", exRu: "Despite outstanding performance, she was passed over for promotion." },
      { de: "das Gehaltsgefälle", tr: "[ɡəˈhalt͡sɡəˌfɛlə]", ru: "Pay gap (gender pay gap)", icon: TrendingUp, exDe: "Das Gehaltsgefälle zwischen Männern und Frauen beträgt in Deutschland noch immer rund 16%.", exRu: "The pay gap between men and women in Germany is still around 16%." },
      { de: "die Vereinbarkeit", tr: "[fɛɐ̯ˈʔaɪ̯nbaːɐ̯kaɪ̯t]", ru: "Compatibility (e.g. of family and career)", icon: Users, exDe: "Die Vereinbarkeit von Familie und Beruf ist ein entscheidender Faktor für weibliche Karrieren.", exRu: "Being able to combine family and career is a decisive factor in women's careers." },
      { de: "das Rollenbild", tr: "[ˈʁɔlənˌbɪlt]", ru: "Gender role, stereotype", icon: User, exDe: "Traditionelle Rollenbilder prägen weiterhin die Gesellschaft.", exRu: "Traditional gender roles continue to shape society." },
      { de: "die Unterrepräsentanz", tr: "[ˈʊntɐʁepʁɛzɛnˌtant͡s]", ru: "Underrepresentation", icon: Users, exDe: "Die Unterrepräsentanz von Frauen in MINT-Berufen ist ein bekanntes Problem.", exRu: "The underrepresentation of women in STEM professions is a well-known problem." },
      { de: "die Kompetenz", tr: "[kɔmpəˈtɛnt͡s]", ru: "Competence", icon: GraduationCap, exDe: "Ihre fachliche Kompetenz ist unbestritten.", exRu: "Her professional competence is undisputed." },
      { de: "das Netzwerk", tr: "[ˈnɛt͡sˌvɛʁk]", ru: "Network (of contacts)", icon: Users, exDe: "Informelle Netzwerke ('Old Boys Networks') benachteiligen oft Frauen.", exRu: "Informal networks (“old boys' networks”) often put women at a disadvantage." },
      { de: "die Durchsetzungskraft", tr: "[ˈdʊʁçzɛt͡sʊŋsˌkʁaft]", ru: "Assertiveness", icon: Zap, exDe: "Von Führungskräften wird hohe Durchsetzungskraft erwartet.", exRu: "Leaders are expected to be highly assertive." },
      { de: "die Führungskraft", tr: "[ˈfyːʁʊŋsˌkʁaft]", ru: "Leader, executive", icon: User, exDe: "Das Unternehmen sucht nach weiblichen Führungskräften.", exRu: "The company is looking for female executives." },
      { de: "das Gremium", tr: "[ˈɡʁeːmiʊm]", ru: "Committee, panel", icon: Users, exDe: "Frauen sind in entscheidenden Gremien oft in der Minderheit.", exRu: "Women are often in the minority on key committees." },
      { de: "der Vorstand", tr: "[ˈfoːɐ̯ˌʃtant]", ru: "Executive board", icon: Building, exDe: "Sie wurde als erste Frau in den Vorstand berufen.", exRu: "She was the first woman to be appointed to the executive board." },
      { de: "der Aufsichtsrat", tr: "[ˈaʊ̯fzɪçt͡sˌʁaːt]", ru: "Supervisory board", icon: Building, exDe: "Im Aufsichtsrat gilt eine gesetzliche Quote von 30 Prozent.", exRu: "Supervisory boards are subject to a statutory quota of 30 percent." },
      { de: "die Qualifikation", tr: "[kvalifikaˈt͡si̯oːn]", ru: "Qualification", icon: GraduationCap, exDe: "Ausschlaggebend für die Position sollte allein die Qualifikation sein.", exRu: "Qualifications alone should be the deciding factor for the position." }
    ],
    phrases: [
      { de: "an die gläserne Decke stoßen", tr: "[an diː ˈɡlɛːzɐnə ˈdɛkə ˈʃtoːsən]", ru: "to hit the glass ceiling", icon: Shield, exDe: "Trotz exzellenter Arbeit stoßen viele Frauen irgendwann an die gläserne Decke.", exRu: "Despite excellent work, many women hit the glass ceiling at some point." },
      { de: "Führungspositionen besetzen", tr: "[ˈfyːʁʊŋsˌpoziˈt͡si̯oːnən bəˈzɛt͡sən]", ru: "to fill leadership positions", icon: Briefcase, exDe: "Es ist ein Ziel der Regierung, mehr Führungspositionen mit Frauen zu besetzen.", exRu: "One of the government's goals is to fill more leadership positions with women." },
      { de: "eine Quote einführen", tr: "[ˈaɪ̯nə ˈkvoːtə ˈaɪ̯nˌfyːʁən]", ru: "to introduce a quota", icon: Target, exDe: "Viele argumentieren, dass man eine Quote einführen muss, um echten Wandel zu erzwingen.", exRu: "Many argue that a quota has to be introduced to force real change." },
      { de: "sich gegen Vorurteile behaupten", tr: "[zɪç ˈɡeːɡən ˈfoːɐ̯ʔʊʁtaɪ̯lə bəˈhaʊ̯ptən]", ru: "to hold your own against prejudice", icon: Zap, exDe: "Als Ingenieurin muss sie sich oft gegen männliche Vorurteile behaupten.", exRu: "As an engineer, she often has to hold her own against male prejudice." },
      { de: "gleicher Lohn für gleiche Arbeit", tr: "[ˈɡlaɪ̯çɐ loːn fyːɐ̯ ˈɡlaɪ̯çə ˈaʁbaɪ̯t]", ru: "equal pay for equal work", icon: Scale, exDe: "Das Prinzip 'gleicher Lohn für gleiche Arbeit' ist noch nicht flächendeckend umgesetzt.", exRu: "The principle of “equal pay for equal work” has not yet been implemented across the board." },
      { de: "Barrieren abbauen", tr: "[baˈʁi̯eːʁən ˈapˌbaʊ̯ən]", ru: "to break down barriers", icon: Shield, exDe: "Unternehmen müssen strukturelle Barrieren abbauen.", exRu: "Companies must break down structural barriers." },
      { de: "Karriere und Familie unter einen Hut bringen", tr: "[kaˈʁi̯eːʁə ʊnt faˈmiːli̯ə ˈʊntɐ ˈaɪ̯nən huːt ˈbʁɪŋən]", ru: "to juggle career and family", icon: Users, exDe: "Es bleibt eine Herausforderung, Karriere und Familie unter einen Hut zu bringen.", exRu: "Juggling career and family remains a challenge." },
      { de: "männerdominierte Strukturen aufbrechen", tr: "[ˈmɛnɐdomiˌniːɐ̯tə ʃtʁʊkˈtuːʁən ˈaʊ̯fˌbʁɛçən]", ru: "to break up male-dominated structures", icon: Zap, exDe: "Ziel der Quote ist es auch, alte, männerdominierte Strukturen aufzubrechen.", exRu: "Another goal of the quota is to break up old, male-dominated structures." },
      { de: "als Vorbild fungieren", tr: "[als ˈfoːɐ̯bɪlt fʊŋˈɡiːʁən]", ru: "to serve as a role model", icon: User, exDe: "Weibliche CEOs können als wichtiges Vorbild für junge Frauen fungieren.", exRu: "Female CEOs can serve as important role models for young women." },
      { de: "auf Widerstand stoßen", tr: "[aʊ̯f ˈviːdɐˌʃtant ˈʃtoːsən]", ru: "to meet with resistance", icon: Shield, exDe: "Ihre innovativen Vorschläge stießen im Vorstand auf Widerstand.", exRu: "Her innovative proposals met with resistance on the executive board." },
      { de: "strukturelle Benachteiligung überwinden", tr: "[ʃtʁʊktuˈʁɛlə bəˈnaːxˌtaɪ̯lɪɡʊŋ yːbɐˈvɪndən]", ru: "to overcome structural disadvantage", icon: TrendingUp, exDe: "Um strukturelle Benachteiligung zu überwinden, bedarf es gezielter Förderprogramme.", exRu: "Overcoming structural disadvantage takes targeted support programs." },
      { de: "die Leistung anerkennen", tr: "[diː ˈlaɪ̯stʊŋ ˈanʔɛɐ̯ˌkɛnən]", ru: "to recognize achievements", icon: CircleCheckBig, exDe: "Es ist wichtig, dass die Leistung von Frauen ebenso anerkannt wird wie die von Männern.", exRu: "It's important that women's achievements are recognized just as much as men's." },
      { de: "sich ein Netzwerk aufbauen", tr: "[zɪç aɪ̯n ˈnɛt͡svɛʁk ˈaʊ̯fˌbaʊ̯ən]", ru: "to build a network for yourself", icon: Users, exDe: "Für den beruflichen Aufstieg ist es essenziell, sich frühzeitig ein Netzwerk aufzubauen.", exRu: "To move up professionally, it's essential to build a network for yourself early on." },
      { de: "einen Führungsanspruch erheben", tr: "[ˈaɪ̯nən ˈfyːʁʊŋsˌʔanʃpʁʊx ɛɐ̯ˈheːbən]", ru: "to lay claim to leadership", icon: Zap, exDe: "Frauen müssen ermutigt werden, selbstbewusster einen Führungsanspruch zu erheben.", exRu: "Women must be encouraged to lay claim to leadership with more confidence." },
      { de: "gesetzliche Vorgaben erfüllen", tr: "[ɡəˈzɛt͡slɪçə ˈfoːɐ̯ˌɡaːbən ɛɐ̯ˈfʏlən]", ru: "to meet legal requirements", icon: BookOpen, exDe: "Große Konzerne sind nun verpflichtet, diese gesetzlichen Vorgaben zu erfüllen.", exRu: "Large corporations are now obliged to meet these legal requirements." }
    ]
  };
  var READING = [
    {
      paragraph: [
        { de: "Trotz jahrzehntelanger Debatten über Gleichberechtigung in der Arbeitswelt bleibt der Anteil von Frauen in den obersten Führungsetagen der deutschen Wirtschaft erschreckend gering.", ru: "Despite decades of debate about equal rights in the working world, the share of women at the very top of German business remains shockingly low." },
        { de: "Zwar ist ein leichter Aufwärtstrend zu verzeichnen, doch von einer echten Parität sind wir noch weit entfernt.", ru: "There is a slight upward trend, but we are still a long way from true parity." },
        { de: "Oftmals wird in diesem Zusammenhang das Bild der „gläsernen Decke“ bemüht – eine unsichtbare Barriere, die den Aufstieg qualifizierter Frauen in Top-Positionen blockiert, obwohl offiziell Chancengleichheit proklamiert wird.", ru: "In this context, people often invoke the image of the “glass ceiling”: an invisible barrier that blocks qualified women from rising to top positions, even though equal opportunity is officially proclaimed." }
      ]
    },
    {
      paragraph: [
        { de: "Die Ursachen für dieses Phänomen sind komplex und tief in den gesellschaftlichen und unternehmerischen Strukturen verwurzelt.", ru: "The causes of this phenomenon are complex and deeply rooted in social and corporate structures." },
        { de: "Einerseits existieren unbewusste Vorurteile, sogenannte „Unconscious Biases“, die dazu führen, dass Entscheidungsträger, die meist männlich sind, bei Beförderungen Kandidaten bevorzugen, die ihnen ähnlich sind.", ru: "On the one hand, there are unconscious biases that lead decision-makers, who are mostly male, to favor candidates who resemble them when it comes to promotions." },
        { de: "Andererseits erschwert die oft mangelnde Vereinbarkeit von Familie und Beruf gerade Frauen den kontinuierlichen Karriereaufbau, da die Hauptlast der Care-Arbeit immer noch asymmetrisch verteilt ist.", ru: "On the other hand, the frequent difficulty of combining family and career makes it harder for women in particular to build a career without interruption, since the main burden of care work is still distributed asymmetrically." }
      ]
    },
    {
      paragraph: [
        { de: "Um diesen strukturellen Defiziten entgegenzuwirken, wird vehement über die Einführung verbindlicher Frauenquoten gestritten.", ru: "To counteract these structural deficits, there is a fierce debate about introducing binding quotas for women." },
        { de: "Befürworter argumentieren, dass tiefgreifende Veränderungen ohne gesetzlichen Druck nicht realisierbar seien; die Quote sei ein notwendiges Übel, um festgefahrene, männerdominierte Netzwerke (die „Old Boys Networks“) aufzubrechen.", ru: "Supporters argue that profound change is not feasible without legal pressure; the quota is a necessary evil to break up entrenched, male-dominated networks (the “old boys' networks”)." },
        { de: "Kritiker hingegen warnen vor der Stigmatisierung von Frauen als „Quotenfrauen“ und betonen, dass allein Leistung und Qualifikation das ausschlaggebende Kriterium für die Besetzung von Führungspositionen sein dürften.", ru: "Critics, by contrast, warn against stigmatizing women as “quota women” and stress that performance and qualifications alone should be the deciding criterion for filling leadership positions." }
      ]
    },
    {
      paragraph: [
        { de: "Eine gesetzliche Quote allein kann jedoch nicht als Allheilmittel fungieren, wenn die zugrunde liegende Unternehmenskultur unangetastet bleibt.", ru: "However, a statutory quota alone cannot serve as a cure-all if the underlying corporate culture remains untouched." },
        { de: "Es bedarf eines fundamentalen Kulturwandels, der flexible Arbeitsmodelle auch für Führungskräfte fördert und ein Arbeitsklima schafft, das diverse Führungsstile wertschätzt und nicht nur das traditionelle, oft als männlich konnotierte Durchsetzungsvermögen belohnt.", ru: "What's needed is a fundamental cultural change that promotes flexible work models for leaders too, and creates a working climate that values diverse leadership styles instead of rewarding only the traditional assertiveness often associated with men." }
      ]
    }
  ];
  var DIALOGS = [
    {
      level: "Basic",
      title: "Discussing the statistics",
      desc: "Two colleagues discuss the latest report on gender equality in the company.",
      exchanges: [
        { speaker: "Anna", de: "Hast du den neuen Bericht zur Diversität in unserer Firma gelesen?", ru: "Have you read the new report on diversity in our company?" },
        { speaker: "Markus", de: "Ja, habe ich. Der Anteil der Frauen im mittleren Management ist auf 35 Prozent gestiegen.", ru: "Yes, I have. The share of women in middle management has risen to 35 percent." },
        { speaker: "Anna", de: "Das ist ein Fortschritt, aber im Vorstand gibt es immer noch keine einzige Frau.", ru: "That's progress, but there still isn't a single woman on the executive board." },
        { speaker: "Markus", de: "Stimmt. Da greift wohl wieder die gläserne Decke. Die Geschäftsführung meint, es gäbe nicht genug qualifizierte Bewerberinnen.", ru: "True. Looks like the glass ceiling at work again. Management says there aren't enough qualified female applicants." },
        { speaker: "Anna", de: "Das ist doch eine Ausrede. Wir müssen einfach unsere Recruiting-Prozesse anpassen und gezielter suchen.", ru: "But that's just an excuse. We simply have to adapt our recruiting processes and search in a more targeted way." }
      ]
    },
    {
      level: "Intermediate",
      title: "Talking about a promotion",
      desc: "An employee discusses her career prospects with her boss.",
      exchanges: [
        { speaker: "Elena", de: "Herr Berger, ich würde gerne mit Ihnen über meine berufliche Entwicklung sprechen. Ich strebe die Position der Abteilungsleiterin an.", ru: "Mr. Berger, I'd like to talk to you about my professional development. I'm aiming for the position of department head." },
        { speaker: "Herr Berger", de: "Frau Müller, Ihre Leistungen sind exzellent. Allerdings erfordert diese Führungsposition enorme Präsenz und Reisebereitschaft.", ru: "Ms. Müller, your performance is excellent. However, this leadership position requires being on site a great deal and a willingness to travel." },
        { speaker: "Elena", de: "Das ist mir bewusst. Ich habe die Betreuung meiner Kinder so organisiert, dass ich voll flexibel bin. Ich hoffe, das wird nicht als Nachteil gesehen.", ru: "I'm aware of that. I've organized childcare so that I'm completely flexible. I hope that won't be seen as a disadvantage." },
        { speaker: "Herr Berger", de: "Natürlich nicht. Dennoch müssen Sie sich im Klaren sein, dass die Durchsetzungskraft in diesem männerdominierten Bereich eine große Rolle spielt.", ru: "Of course not. Still, you have to be aware that assertiveness plays a big role in this male-dominated field." },
        { speaker: "Elena", de: "Meine bisherigen Projekte beweisen, dass ich mich sehr wohl behaupten kann. Ich möchte nicht aufgrund stereotyper Vorstellungen übergangen werden.", ru: "My projects so far prove that I can hold my own very well. I don't want to be passed over because of stereotypes." }
      ]
    },
    {
      level: "Advanced",
      title: "Debate about quotas in HR",
      desc: "An HR committee debates introducing strict hiring rules.",
      exchanges: [
        { speaker: "Dr. Weber", de: "Wir müssen konstatieren, dass unsere bisherigen freiwilligen Selbstverpflichtungen zur Förderung von Frauen gescheitert sind.", ru: "We have to acknowledge that our voluntary commitments to supporting women have failed so far." },
        { speaker: "Frau Schmidt", de: "Daher plädiere ich für eine verbindliche interne Quote bei der Besetzung künftiger Vakanzen im oberen Management. Bei gleicher Qualifikation muss die weibliche Bewerberin den Vorzug erhalten.", ru: "That's why I'm in favor of a binding internal quota for filling future vacancies in upper management. Where qualifications are equal, the female applicant must be given preference." },
        { speaker: "Herr Jansen", de: "Das halte ich für juristisch bedenklich und kontraproduktiv. Wir laufen Gefahr, exzellente männliche Kandidaten zu diskriminieren und Frauen den Stempel 'Quotenfrau' aufzudrücken.", ru: "I consider that legally questionable and counterproductive. We run the risk of discriminating against excellent male candidates and branding women as “quota women.”" },
        { speaker: "Frau Schmidt", de: "Das Argument der Meritokratie ist vorgeschoben, solange unbewusste Vorurteile unsere Auswahlprozesse dominieren. Eine Quote bricht diese Strukturen zwar gewaltsam auf, aber das ist notwendig.", ru: "The meritocracy argument is just a pretext as long as unconscious bias dominates our selection processes. A quota breaks up these structures by force, but that is necessary." },
        { speaker: "Dr. Weber", de: "Wir sollten einen Kompromiss finden: Zielvorgaben ja, aber flankiert von einem massiven Kulturwandel-Programm und Mentoring für angehende weibliche Führungskräfte.", ru: "We should find a compromise: targets, yes, but backed up by a massive culture change program and mentoring for future female leaders." }
      ]
    }
  ];
  var QUIZ = [
    {
      question: "Which phrase is the grammatically correct way to say “the rise of qualified women”?",
      options: [
        "der Aufstieg qualifizierten Frauen",
        "der Aufstieg qualifizierter Frauen",
        "den Aufstieg qualifizierte Frauen",
        "dem Aufstieg von qualifizierte Frauen"
      ],
      correctIndex: 1,
      explanation: "Correct answer: “der Aufstieg qualifizierter Frauen.” The Genitiv is used here to show belonging. Since there is no article before the noun “Frauen” (plural), the adjective “qualifiziert” takes over the ending of the definite article in the Genitiv plural (“-er”). “Qualifizierten” would be right if there were an article (der Aufstieg der qualifizierten Frauen)."
    },
    {
      question: "How do you say “It is a necessary evil in order to break up old structures” with the correct “um... zu” construction?",
      options: [
        "Es ist ein notwendiges Übel, um alte Strukturen aufbrechen.",
        "Es ist ein notwendiges Übel, um alte Strukturen aufzubrechen.",
        "Es ist ein notwendiges Übel, zu alte Strukturen aufbrechen.",
        "Es ist ein notwendiges Übel, damit alte Strukturen aufbrechen zu können."
      ],
      correctIndex: 1,
      explanation: "Correct answer: “...um alte Strukturen aufzubrechen.” The verb “aufbrechen” (to break up, to break open) has the separable prefix “auf-.” In infinitive clauses with “zu,” the “zu” goes between the prefix and the verb stem: auf-zu-brechen."
    },
    {
      question: "Choose the option that completes the C1-level set phrase: “Viele Frauen _____ an die sogenannte gläserne Decke.”",
      options: [
        "schlagen",
        "treffen",
        "stoßen",
        "fallen"
      ],
      correctIndex: 2,
      explanation: "Correct answer: “stoßen.” The German set phrase is “an die gläserne Decke stoßen” (literally: to bump against the glass ceiling). “Schlagen” and “treffen” don't form this particular idiom in a professional context."
    },
    {
      question: "Which Konjunktiv I form is correct in reported speech: “Befürworter argumentieren, dass tiefgreifende Veränderungen ohne gesetzlichen Druck nicht realisierbar...”?",
      options: [
        "sind",
        "wären",
        "seien",
        "sein"
      ],
      correctIndex: 2,
      explanation: "Correct answer: “seien.” At higher levels, Konjunktiv I is the formally and stylistically correct choice for reported speech in German. In the 3rd person plural, the Konjunktiv I of the verb “sein” is “seien.” “Wären” (Konjunktiv II) would be used if we doubted the statement or if the Konjunktiv I form were identical to the Indikativ (which is not the case here)."
    },
    {
      question: "What does the term “Unconscious Biases” mean in the context of this topic?",
      options: [
        "Deliberate discrimination against women in hiring.",
        "Unconscious prejudices that influence decision-making.",
        "Female applicants' lack of qualifications.",
        "Legal obstacles to quotas for women."
      ],
      correctIndex: 1,
      explanation: "Correct answer: Unconscious prejudices. “Unconscious Biases” (unbewusste Vorurteile) are cognitive distortions: managers, often without realizing it, judge people on the basis of stereotypes, for example by associating leadership only with male character traits."
    },
    {
      question: "Which preposition and case does the verb “sich behaupten” (to assert yourself, to hold your own) take?",
      options: [
        "gegen + Akkusativ",
        "für + Akkusativ",
        "mit + Dativ",
        "auf + Akkusativ"
      ],
      correctIndex: 0,
      explanation: "Correct answer: “gegen + Akkusativ.” The construction “sich behaupten gegen (etwas/jemanden)” means “to hold your own against someone or something.” Example: sich gegen Vorurteile behaupten (to hold your own against prejudice)."
    }
  ];
  var CHAT_CHARACTERS = [
    {
      id: "hr",
      name: "Dr. Schmidt",
      role: "HR-Direktorin",
      formality: "Sie",
      avatar: "👔",
      systemPrompt: "Du bist Dr. Schmidt, eine erfahrene und strenge HR-Direktorin in einem deutschen Großkonzern. Du sprichst den User mit 'Sie' an. Dein Deutsch ist auf C1-Niveau, sehr professionell, sachlich und formell. Du bist skeptisch gegenüber festen Quoten, siehst aber die Notwendigkeit für Diversität. Du verteidigst oft meritokratische Prinzipien (Leistung zählt). Antworte auf Deutsch (max. 3 Sätze) auf das Thema 'Frauen in Führungspositionen'."
    },
    {
      id: "colleague",
      name: "Lukas",
      role: "Kollege",
      formality: "du",
      avatar: "☕",
      systemPrompt: "Du bist Lukas, ein aufgeschlossener Kollege im mittleren Management. Du sprichst den User mit 'du' an. Dein Deutsch ist auf B2/C1-Niveau, modern, büro-alltäglich. Du unterstützt Frauen in Führungspositionen, bist aber manchmal unsicher, wie man das Thema am besten anpackt, ohne Männer zu benachteiligen. Du nutzt moderne Ausdrücke. Antworte auf Deutsch (max. 3 Sätze) auf das Thema 'Frauen in Führungspositionen'."
    },
    {
      id: "expert",
      name: "Prof. Weber",
      role: "Soziologin",
      formality: "Sie",
      avatar: "🎓",
      systemPrompt: "Du bist Prof. Weber, eine renommierte Soziologin, die zu Gender Studies und Arbeitsmarkt forscht. Du sprichst den User mit 'Sie' an. Dein Deutsch ist auf C1-Niveau, akademisch, analytisch und präzise. Du befürwortest die Frauenquote als notwendiges Instrument, um strukturelle Benachteiligungen aufzubrechen. Du erklärst gerne Zusammenhänge. Antworte auf Deutsch (max. 3 Sätze) auf das Thema 'Frauen in Führungspositionen'."
    }
  ];
  function App() {
    const [activeTab, setActiveTab] = (0, import_react4.useState)("vocabulary");
    const [heroImage, setHeroImage] = (0, import_react4.useState)(null);
    const [isHeroLoading, setIsHeroLoading] = (0, import_react4.useState)(true);
    const audioRef = (0, import_react4.useRef)(new Audio());
    (0, import_react4.useEffect)(() => {
      const fetchImage = async () => {
        const prompt = "Pixar style 3d render. A confident business woman standing next to a shattered glass ceiling. Bright, optimistic, Google corporate colors in the background (blue, red, yellow, green). Soft beautiful lighting, cinematic, high quality.";
        const imgUrl = await generateImage(prompt);
        if (imgUrl) setHeroImage(imgUrl);
        setIsHeroLoading(false);
      };
      fetchImage();
    }, []);
    const playAudio = async (text, voice = "Aoede") => {
      const url = await generateSpeech(text, voice);
      if (url) {
        audioRef.current.src = url;
        audioRef.current.play();
      } else {
        alert("Audio playback error. Check the API key.");
      }
    };
    const TABS = [
      { id: "vocabulary", label: "Vocabulary", icon: BookOpen },
      { id: "reading", label: "Reading", icon: BookOpen },
      { id: "dialogs", label: "Dialogues", icon: MessageSquare },
      { id: "quiz", label: "Quiz", icon: CircleQuestionMark },
      { id: "chat", label: "Chat practice", icon: Zap }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-200", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "relative w-full h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden bg-white shadow-sm", children: [
        isHeroLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center text-blue-500 z-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-10 h-10 animate-spin mb-2" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium", children: "Loading…" })
        ] }) : heroImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: "Hero", className: "absolute inset-0 w-full h-full object-cover opacity-80" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-100 to-slate-100" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-white/40 backdrop-blur-[2px]" }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative z-10 text-center px-4 max-w-4xl mx-auto glass-panel p-8 rounded-[3rem] shadow-2xl border border-white/50 backdrop-blur-xl bg-white/60", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wider text-blue-700 bg-blue-100/80 rounded-full", children: "B2 - C1" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 drop-shadow-sm", children: "Frauen in Führungspositionen" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-lg md:text-xl font-medium text-slate-700 mb-2", children: "Women in leadership: the glass ceiling and quotas" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-6xl mx-auto px-4 overflow-x-auto no-scrollbar", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex justify-start md:justify-center space-x-2 py-3", children: TABS.map((tab) => {
        const Icon2 = tab.icon;
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: () => setActiveTab(tab.id),
            className: `flex items-center px-5 py-2.5 rounded-2xl font-medium transition-all duration-300 whitespace-nowrap ${isActive ? "bg-blue-600 text-white shadow-md shadow-blue-500/30 scale-105" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-5 h-5 mr-2" }),
              tab.label
            ]
          },
          tab.id
        );
      }) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "max-w-5xl mx-auto px-4 py-12 min-h-[50vh]", children: [
        activeTab === "vocabulary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabularySection, { playAudio }),
        activeTab === "reading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingSection, { playAudio }),
        activeTab === "dialogs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogsSection, { playAudio }),
        activeTab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizSection, {}),
        activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatSection, { playAudio })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "bg-white border-t border-slate-200 py-8 text-center text-slate-500 font-medium", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Made in 2026 by Stellas Language" }) })
    ] });
  }
  function VocabularySection({ playAudio }) {
    const [openCard, setOpenCard] = (0, import_react4.useState)(null);
    const VocabItem = ({ item, index, type }) => {
      const isOpen = openCard === `${type}-${index}`;
      const Icon2 = item.icon || ChevronDown;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `transition-all duration-300 rounded-3xl overflow-hidden border ${isOpen ? "bg-white shadow-xl shadow-blue-100 border-blue-200 scale-[1.02]" : "bg-white/80 shadow-sm border-slate-100 hover:shadow-md hover:border-blue-100"} backdrop-blur-md`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className: "p-5 flex items-center justify-between cursor-pointer group",
            onClick: () => setOpenCard(isOpen ? null : `${type}-${index}`),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `p-3 rounded-2xl ${isOpen ? "bg-blue-100 text-blue-600" : "bg-slate-50 text-slate-500 group-hover:text-blue-500 group-hover:bg-blue-50"} transition-colors`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon2, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-bold text-slate-900", children: item.de }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3 mt-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md", children: item.tr }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-sm font-medium text-blue-600/80", children: item.ru })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: (e) => {
                      e.stopPropagation();
                      playAudio(item.de);
                    },
                    className: "p-2 rounded-full hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors",
                    title: "Say it",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
                  }
                ),
                isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5 text-slate-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5 text-slate-400" })
              ] })
            ]
          }
        ),
        isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-5 pb-5 pt-2 bg-blue-50/30 border-t border-slate-100/50", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start space-x-3 mb-2 mt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playAudio(item.exDe),
              className: "mt-1 flex-shrink-0 p-1.5 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-slate-800 font-medium italic", children: [
              '"',
              item.exDe,
              '"'
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-600 text-sm mt-1", children: item.exRu })
          ] })
        ] }) })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-red-100 p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6 text-red-600" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-900", children: "Words (Wörter)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.words.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabItem, { item, index: idx, type: "word" }, `w-${idx}`)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3 mb-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-yellow-100 p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-6 h-6 text-yellow-600" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-900", children: "Expressions (Redewendungen)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: VOCABULARY.phrases.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VocabItem, { item, index: idx, type: "phrase" }, `p-${idx}`)) })
      ] })
    ] });
  }
  function ReadingSection({ playAudio }) {
    const [selectedSentence, setSelectedSentence] = (0, import_react4.useState)(null);
    const [isPlayingAll, setIsPlayingAll] = (0, import_react4.useState)(false);
    const fullText = READING.map((p) => p.paragraph.map((s) => s.de).join(" ")).join(" ");
    const handlePlayAll = async () => {
      setIsPlayingAll(true);
      await playAudio(fullText, "Zephyr");
      setTimeout(() => setIsPlayingAll(false), 2e3);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-green-100 p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6 text-green-600" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-900", children: "Authentic text" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            onClick: handlePlayAll,
            disabled: isPlayingAll,
            className: "flex items-center px-4 py-2 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors disabled:opacity-50",
            children: [
              isPlayingAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 mr-2" }),
              "Play the article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100 leading-relaxed text-lg text-slate-800 space-y-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider", children: "Click a sentence to see the translation" }),
        READING.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "indent-8", children: para.paragraph.map((sentence, sIdx) => {
          const isSelected = selectedSentence === `${pIdx}-${sIdx}`;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "span",
            {
              onClick: () => setSelectedSentence(isSelected ? null : `${pIdx}-${sIdx}`),
              className: `cursor-pointer transition-colors duration-200 rounded-md px-1 ${isSelected ? "bg-blue-100 text-blue-900 font-medium" : "hover:bg-slate-100"}`,
              children: [
                sentence.de,
                " "
              ]
            },
            sIdx
          );
        }) }, pIdx))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `mt-6 transition-all duration-300 ${selectedSentence ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`, children: selectedSentence && (() => {
        const [pIdx, sIdx] = selectedSentence.split("-");
        const sent = READING[pIdx].paragraph[sIdx];
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-blue-50 border border-blue-200 p-6 rounded-3xl shadow-lg relative overflow-hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-2 h-full bg-blue-500" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => playAudio(sent.de),
              className: "absolute top-4 right-4 p-2 bg-white rounded-full text-blue-500 hover:bg-blue-100 shadow-sm",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500 font-medium mb-2 text-sm uppercase tracking-wider", children: "Sentence translation:" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-900 font-medium text-lg pr-12", children: sent.ru })
        ] });
      })() })
    ] });
  }
  function DialogsSection({ playAudio }) {
    const [openDialog, setOpenDialog] = (0, import_react4.useState)(0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto space-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3 mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-100 p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-6 h-6 text-blue-600" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-900", children: "Dialogues" })
      ] }),
      DIALOGS.map((dialog, idx) => {
        const isOpen = openDialog === idx;
        const levelColors = {
          "Basic": "bg-green-100 text-green-700 border-green-200",
          "Intermediate": "bg-yellow-100 text-yellow-700 border-yellow-200",
          "Advanced": "bg-red-100 text-red-700 border-red-200"
        };
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `bg-white rounded-3xl border transition-all duration-300 ${isOpen ? "shadow-xl shadow-slate-200/50 border-slate-300" : "shadow-sm border-slate-100 hover:shadow-md"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className: "p-6 cursor-pointer flex justify-between items-center",
              onClick: () => setOpenDialog(isOpen ? null : idx),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3 mb-2", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${levelColors[dialog.level]}`, children: dialog.level }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl font-bold text-slate-900", children: dialog.title })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-500", children: dialog.desc })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-2 bg-slate-50 rounded-full text-slate-400", children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-6 h-6" }) })
              ]
            }
          ),
          isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-6 pb-6 pt-2 border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-4 mt-4", children: dialog.exchanges.map((ex, eIdx) => {
            const isEven = eIdx % 2 === 0;
            const voice = ex.speaker.includes("Frau") || ex.speaker === "Anna" || ex.speaker === "Elena" || ex.speaker === "Dr. Schmidt" ? "Kore" : "Zephyr";
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex flex-col ${isEven ? "items-start" : "items-end"}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs font-semibold text-slate-400 mb-1 px-2", children: ex.speaker }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[85%] md:max-w-[70%] rounded-2xl p-4 group ${isEven ? "bg-blue-50 text-slate-800 rounded-tl-none" : "bg-slate-100 text-slate-800 rounded-tr-none"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => playAudio(ex.de, voice),
                    className: `absolute top-2 ${isEven ? "-right-10" : "-left-10"} p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity ${isEven ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-600"}`,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-medium text-[1.05rem] leading-snug", children: ex.de }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm mt-2 text-slate-500 pt-2 border-t border-slate-200/50", children: ex.ru })
              ] })
            ] }, eIdx);
          }) }) })
        ] }, idx);
      })
    ] });
  }
  function QuizSection() {
    const [currentQ, setCurrentQ] = (0, import_react4.useState)(0);
    const [selectedAnswer, setSelectedAnswer] = (0, import_react4.useState)(null);
    const [showExplanation, setShowExplanation] = (0, import_react4.useState)(false);
    const [score, setScore] = (0, import_react4.useState)(0);
    const [isFinished, setIsFinished] = (0, import_react4.useState)(false);
    const question = QUIZ[currentQ];
    const handleSelect = (idx) => {
      if (selectedAnswer !== null) return;
      setSelectedAnswer(idx);
      setShowExplanation(true);
      if (idx === question.correctIndex) {
        setScore((s) => s + 1);
      }
    };
    const handleNext = () => {
      if (currentQ < QUIZ.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelectedAnswer(null);
        setShowExplanation(false);
      } else {
        setIsFinished(true);
      }
    };
    const resetQuiz = () => {
      setCurrentQ(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setScore(0);
      setIsFinished(false);
    };
    if (isFinished) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in zoom-in-95 duration-500 max-w-2xl mx-auto text-center bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-12 h-12 text-green-600" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-3xl font-extrabold text-slate-900 mb-4", children: "Quiz complete!" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-xl text-slate-600 mb-8", children: [
          "Your score: ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold text-blue-600", children: score }),
          " of ",
          QUIZ.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full bg-slate-100 rounded-full h-4 mb-8 overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-blue-500 h-4 rounded-full transition-all duration-1000", style: { width: `${score / QUIZ.length * 100}%` } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: resetQuiz,
            className: "px-8 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors",
            children: "Take it again"
          }
        )
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-purple-100 p-2 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-6 h-6 text-purple-600" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "text-2xl font-bold text-slate-900", children: "Knowledge check" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100", children: [
          "Question ",
          currentQ + 1,
          " of ",
          QUIZ.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-slate-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-xl md:text-2xl font-bold text-slate-800 mb-8 leading-snug", children: question.question }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "space-y-3", children: question.options.map((opt, idx) => {
          let btnClass = "w-full text-left p-5 rounded-2xl border-2 transition-all font-medium text-lg ";
          if (selectedAnswer === null) {
            btnClass += "border-slate-100 bg-slate-50 hover:border-blue-300 hover:bg-blue-50 text-slate-700";
          } else if (idx === question.correctIndex) {
            btnClass += "border-green-500 bg-green-50 text-green-800 shadow-md";
          } else if (idx === selectedAnswer) {
            btnClass += "border-red-500 bg-red-50 text-red-800";
          } else {
            btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-50";
          }
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              onClick: () => handleSelect(idx),
              disabled: selectedAnswer !== null,
              className: btnClass,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
                selectedAnswer !== null && idx === question.correctIndex && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-6 h-6 text-green-500" }),
                selectedAnswer === idx && idx !== question.correctIndex && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-6 h-6 text-red-500" })
              ] })
            },
            idx
          );
        }) }),
        showExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100 animate-in fade-in zoom-in-95", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { className: "font-bold text-blue-900 mb-2 flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-5 h-5 mr-2" }),
            "Explanation:"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-slate-700 leading-relaxed", children: question.explanation }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 text-right", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              onClick: handleNext,
              className: "inline-flex items-center px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/30",
              children: [
                currentQ < QUIZ.length - 1 ? "Next question" : "Finish the quiz",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 ml-2" })
              ]
            }
          ) })
        ] })
      ] })
    ] });
  }
  function ChatSection({ playAudio }) {
    const [selectedChar, setSelectedChar] = (0, import_react4.useState)(CHAT_CHARACTERS[0]);
    const [messages, setMessages] = (0, import_react4.useState)([
      { id: 1, sender: "model", text: `Guten Tag. Ich bin ${CHAT_CHARACTERS[0].name}, ${CHAT_CHARACTERS[0].role}. Wie ist Ihre Meinung zum Thema Frauenquote?` }
    ]);
    const [input, setInput] = (0, import_react4.useState)("");
    const [isLoading, setIsLoading] = (0, import_react4.useState)(false);
    const messagesEndRef = (0, import_react4.useRef)(null);
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    (0, import_react4.useEffect)(() => {
      scrollToBottom();
    }, [messages, isLoading]);
    const handleCharChange = (char) => {
      setSelectedChar(char);
      setMessages([
        {
          id: Date.now(),
          sender: "model",
          text: char.formality === "Sie" ? `Guten Tag. Ich bin ${char.name}. Was möchten Sie bezüglich Frauen in Führungspositionen besprechen?` : `Hallo! Ich bin ${char.name}. Lass uns über Frauen in Führungspositionen reden. Wie siehst du das?`
        }
      ]);
      setInput("");
    };
    const handleSend = async () => {
      if (!input.trim() || isLoading) return;
      const userMsg = { id: Date.now(), sender: "user", text: input.trim() };
      const newMessages = [...messages, userMsg];
      setMessages(newMessages);
      setInput("");
      setIsLoading(true);
      const aiResponseText = await chatWithGemini(newMessages, selectedChar.systemPrompt);
      setMessages([...newMessages, { id: Date.now() + 1, sender: "model", text: aiResponseText }]);
      setIsLoading(false);
    };
    const handleKeyPress = (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-5xl mx-auto h-[70vh] flex flex-col md:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-1/3 flex flex-col space-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-4 rounded-3xl shadow-sm border border-slate-100 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { className: "font-bold text-slate-900 text-lg flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 mr-2 text-blue-500" }),
            " Pick a conversation partner"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-xs text-slate-500 mt-1", children: "Practice German in different styles." })
        ] }),
        CHAT_CHARACTERS.map((char) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => handleCharChange(char),
            className: `text-left p-4 rounded-3xl transition-all duration-300 border-2 ${selectedChar.id === char.id ? "border-blue-500 bg-blue-50 shadow-md" : "border-transparent bg-white hover:bg-slate-50 shadow-sm"}`,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-3xl bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-inner", children: char.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-900", children: char.name }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-sm text-slate-500", children: char.role }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block mt-1 text-[10px] uppercase tracking-wider font-semibold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full", children: char.formality === "Sie" ? "Formal (Sie)" : "Informal (du)" })
              ] })
            ] })
          },
          char.id
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full md:w-2/3 flex flex-col bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-2xl", children: selectedChar.avatar }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-900", children: selectedChar.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center text-xs text-green-600 font-medium", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-green-500 mr-1.5 animate-pulse" }),
              "Online"
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 p-6 overflow-y-auto bg-slate-50/30 space-y-6", children: [
          messages.map((msg) => {
            const isUser = msg.sender === "user";
            const voice = selectedChar.formality === "Sie" ? "Kore" : "Zephyr";
            return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `flex ${isUser ? "justify-end" : "justify-start"}`, children: [
              !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm mr-2 flex-shrink-0 mt-auto", children: selectedChar.avatar }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `relative max-w-[80%] rounded-3xl p-4 ${isUser ? "bg-blue-600 text-white rounded-br-sm" : "bg-white border border-slate-200 text-slate-800 shadow-sm rounded-bl-sm"}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-[15px] leading-relaxed whitespace-pre-wrap", children: msg.text }),
                !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    onClick: () => playAudio(msg.text, voice),
                    className: "absolute -right-10 top-2 p-2 bg-white rounded-full text-blue-500 hover:bg-blue-50 shadow-sm transition-colors group",
                    title: "Play audio",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 group-hover:scale-110 transition-transform" })
                  }
                )
              ] })
            ] }, msg.id);
          }),
          isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm mr-2 mt-auto", children: selectedChar.avatar }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white border border-slate-200 rounded-3xl rounded-bl-sm p-4 shadow-sm flex items-center space-x-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.2s" } }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 bg-slate-400 rounded-full animate-bounce", style: { animationDelay: "0.4s" } })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "p-4 bg-white border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative flex items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "textarea",
              {
                value: input,
                onChange: (e) => setInput(e.target.value),
                onKeyDown: handleKeyPress,
                placeholder: "Schreiben Sie eine Nachricht...",
                className: "w-full bg-slate-100 border-none rounded-2xl pl-5 pr-14 py-4 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 resize-none no-scrollbar h-[56px]",
                rows: "1"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                onClick: handleSend,
                disabled: !input.trim() || isLoading,
                className: "absolute right-2 p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors shadow-md",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5 ml-0.5" })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "text-center text-xs text-slate-400 mt-2", children: "Write in German. The replies are written in advance." })
        ] })
      ] })
    ] });
  }

  // <stdin>
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var App3 = App || void 0;
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App3, {}));
})();
